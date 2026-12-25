import React, { memo, useMemo, useState } from 'react';
import { PLAN_META, STUDY_LESSONS, WEEK_THEMES } from '../data/studyPlanData.js';
import { thaiWeekday } from '../utils/date.js';

const TAB_LABELS = {
  teleprompter: 'เปิดสคริปต์ 3D',
  summary: 'เปิดแปลไทย',
  grammar: 'เปิด Grammar Lab',
  brain: 'เปิดสมอง 3D',
  quiz: 'เปิด Quiz',
  review: 'เปิดทบทวน SRS',
  stories: 'เปิดเรื่องสั้นวิเคราะห์ประโยค',
  practice: 'เปิดห้องฝึกพูดและแต่งประโยค',
};

const TH_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

function formatThaiDate(dateKey) {
  if (!dateKey) return '—';
  const [y, m, d] = dateKey.split('-').map(Number);
  return `${thaiWeekday(dateKey)} ${d} ${TH_MONTHS[m - 1]} ${y + 543 - 2500}`;
}

function formatHours(minutes) {
  if (!minutes) return '0 ชม.';
  const hrs = minutes / 60;
  return Number.isInteger(hrs) ? `${hrs} ชม.` : `${hrs.toFixed(1)} ชม.`;
}

function StudyPlanDashboard({ plan, stories, onStartTask }) {
  const [selectedWeek, setSelectedWeek] = useState(0); // 0 = all weeks, 1..5 = specific week
  const [detailView, setDetailView] = useState('none'); // 'none' | 'calendar' | 'curriculum' (Progressive Disclosure)
  const [inspectLessonId, setInspectLessonId] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const storyMap = useMemo(() => {
    const map = {};
    for (const s of stories || []) map[s.id] = s;
    return map;
  }, [stories]);

  // Active lesson shown in the Today / Focus card
  const activeEntry = plan.todayEntry;
  const activeLesson =
    (inspectLessonId && STUDY_LESSONS.find((l) => l.id === inspectLessonId)) ||
    activeEntry?.lesson ||
    plan.nextPendingLesson ||
    STUDY_LESSONS[STUDY_LESSONS.length - 1];

  const isInspectingOther = Boolean(inspectLessonId && inspectLessonId !== activeEntry?.lesson?.id);
  const isLessonDone = Boolean(plan.state.completedLessons?.[activeLesson.id]);
  const isTodaySkipped = activeEntry?.status === 'missed' && !isInspectingOther;
  const isNotStartedYet = plan.state.startDate > plan.today && !isInspectingOther;
  const checks = plan.state.taskChecks?.[activeLesson.id] || {};
  const checkedCount = activeLesson.tasks.filter((t) => checks[t.id]).length;
  const nextTaskIdx = Math.max(
    0,
    activeLesson.tasks.findIndex((t) => !checks[t.id])
  );
  const nextTask = activeLesson.tasks[nextTaskIdx] || activeLesson.tasks[0];
  const recommendedStory = storyMap[activeLesson.storyId];

  // Map lessonId -> scheduled calendar entry (date, status, rolledFromDate)
  // Includes multi-lesson completions on the same day via doneLessonIds & completedLessons fallback.
  const scheduleByLesson = useMemo(() => {
    const map = {};
    for (const entry of plan.calendarDays) {
      if (entry.status === 'done' && entry.doneLessonIds?.length) {
        for (const id of entry.doneLessonIds) map[id] = entry;
      } else if (entry.lesson && entry.status !== 'missed' && entry.status !== 'rest') {
        map[entry.lesson.id] = entry;
      }
    }
    for (const [lessonId, info] of Object.entries(plan.state.completedLessons || {})) {
      if (!map[lessonId] && info?.completedAt) {
        map[lessonId] = { date: info.completedAt, status: 'done', rolledFromDate: null };
      }
    }
    return map;
  }, [plan.calendarDays, plan.state.completedLessons]);

  const visibleWeeks = selectedWeek === 0 ? WEEK_THEMES : WEEK_THEMES.filter((w) => w.week === selectedWeek);

  return (
    <section className="panel panel--scroll plan-page">
      {/* Header */}
      <div className="plan-hero">
        <div>
          <span className="plan-pill">🎯 {PLAN_META.baseline} → {PLAN_META.target}</span>
          <h2>{PLAN_META.title}</h2>
          <p className="plan-hero__sub">{PLAN_META.subtitle}</p>
        </div>
        <div className="plan-hero__controls">
          <label className="plan-date-field">
            <span>เริ่มเรียนวันที่</span>
            <input
              type="date"
              value={plan.state.startDate}
              onChange={(e) => plan.setStartDate(e.target.value)}
            />
          </label>
          <div className="plan-end-note">
            <small>คาดว่าจบคอร์ส B1</small>
            <strong>
              {formatThaiDate(plan.projectedEndDate)}
              {plan.shiftDays > 0 && <em className="plan-shift-tag"> (+{plan.shiftDays} วันยกยอด)</em>}
            </strong>
          </div>
        </div>
      </div>

      {/* Discipline KPIs */}
      <div className="plan-kpis">
        <div className="plan-kpi">
          <small>ความคืบหน้า</small>
          <strong>
            {plan.completedCount}/{plan.totalCount} <span>บท ({plan.progressPct}%)</span>
          </strong>
          <div className="plan-bar">
            <div className="plan-bar__fill" style={{ width: `${plan.progressPct}%` }} />
          </div>
        </div>
        <div className="plan-kpi">
          <small>คะแนนวินัย (Discipline)</small>
          <strong className={plan.disciplineRate >= 80 ? 'is-good' : 'is-warn'}>
            {plan.disciplineRate}%
          </strong>
          <span className="plan-kpi__meta">
            {plan.missedCount === 0 ? 'ยังไม่เคยขาดเรียน' : `ขาดและยกยอด ${plan.missedCount} วัน`}
          </span>
        </div>
        <div className="plan-kpi">
          <small>ต่อเนื่อง (Streak)</small>
          <strong>🔥 {plan.currentStreak} วัน</strong>
          <span className="plan-kpi__meta">เรียนติดกันไม่ขาดตอน</span>
        </div>
        <div className="plan-kpi">
          <small>เวลาฝึกสะสม</small>
          <strong>⏱️ {formatHours(plan.studiedMinutes)}</strong>
          <span className="plan-kpi__meta">จ.–ศ. 1 ชม. • ส.–อา. 5 ชม.</span>
        </div>
      </div>

      {/* Today's Mission / Inspected Lesson Card */}
      <div className={`plan-focus${isLessonDone ? ' is-done' : ''}${isTodaySkipped ? ' is-skipped' : ''}`}>
        <div className="plan-focus__head">
          <div>
            <div className="plan-focus__badges">
              <span className="plan-badge plan-badge--day">
                สัปดาห์ {activeLesson.week} • วันที่ {activeLesson.dayNum}/{plan.totalCount}
              </span>
              <span className={`plan-badge ${activeLesson.isWeekend ? 'plan-badge--weekend' : 'plan-badge--weekday'}`}>
                {activeLesson.isWeekend ? '🔥 เสาร์–อาทิตย์ • 5+ ชม.' : '⏱️ วันธรรมดา • 1 ชม.'}
              </span>
              {!isInspectingOther && activeEntry?.rolledFromDate && (
                <span className="plan-badge plan-badge--rollover">
                  ↪ ยกยอดมาจาก {formatThaiDate(activeEntry.rolledFromDate)}
                </span>
              )}
              {isLessonDone && <span className="plan-badge plan-badge--done">✅ เรียนจบแล้ว</span>}
              {isNotStartedYet && (
                <span className="plan-badge plan-badge--day">
                  ⏳ เริ่มเรียน {formatThaiDate(plan.state.startDate)}
                </span>
              )}
              {isTodaySkipped && (
                <span className="plan-badge plan-badge--rollover">⏭️ ยกยอดวันนี้ไปพรุ่งนี้แล้ว</span>
              )}
            </div>
            <h3>{activeLesson.titleTh}</h3>
            <p className="plan-focus__desc">{activeLesson.focusTh}</p>
            {recommendedStory && (
              <p className="plan-focus__story">
                📰 บทข่าวประจำวัน: <strong>[{recommendedStory.level}] {recommendedStory.titleEn}</strong>
              </p>
            )}
          </div>
          <div className="plan-focus__cta-col">
            {!isLessonDone && nextTask && (
              <button
                type="button"
                className="btn btn--primary plan-cta"
                onClick={() =>
                  onStartTask(activeLesson.storyId, nextTask.targetTab, {
                    lessonId: activeLesson.id,
                    taskIdx: nextTaskIdx,
                  })
                }
              >
                ▶ {checkedCount === 0 ? 'เริ่มภารกิจวันนี้' : `ฝึกต่อขั้นที่ ${nextTaskIdx + 1}/${activeLesson.tasks.length}`}
              </button>
            )}
            {isInspectingOther && (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setInspectLessonId(null)}
              >
                ← กลับไปภารกิจวันนี้
              </button>
            )}
          </div>
        </div>

        {/* Checklist */}
        <ul className="plan-tasks">
          {activeLesson.tasks.map((task, idx) => {
            const checked = Boolean(checks[task.id]);
            return (
              <li key={task.id} className={`plan-task${checked ? ' is-checked' : ''}`}>
                <label className="plan-task__check">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => plan.toggleTask(activeLesson.id, task.id)}
                  />
                  <span>
                    <strong>
                      ขั้นที่ {idx + 1}: {task.text}
                    </strong>
                    <small>{task.minutes} นาที</small>
                  </span>
                </label>
                <button
                  type="button"
                  className="plan-task__go"
                  onClick={() =>
                    onStartTask(activeLesson.storyId, task.targetTab, {
                      lessonId: activeLesson.id,
                      taskIdx: idx,
                    })
                  }
                >
                  {TAB_LABELS[task.targetTab] || 'ไปฝึก'} →
                </button>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="plan-focus__actions">
          <span className="plan-focus__progress">
            ติ๊กงานย่อยแล้ว {checkedCount}/{activeLesson.tasks.length} รายการ
          </span>
          <div className="plan-focus__btns">
            {isLessonDone ? (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => plan.uncompleteLesson(activeLesson.id)}
              >
                ↩ ยกเลิกสถานะเรียนจบ
              </button>
            ) : (
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => plan.completeLesson(activeLesson)}
              >
                ✅ บันทึกว่าเรียนจบบทนี้
              </button>
            )}

            {!isInspectingOther && !isLessonDone && activeEntry?.status === 'today' && (
              <button
                type="button"
                className="btn btn--warn"
                onClick={plan.skipToday}
                title="ติดธุระวันนี้ ยกเนื้อหาบทนี้ไปเริ่มวันถัดไปอัตโนมัติ (วันธรรมดา→วันธรรมดา, ส.–อา.→ส.–อา.)"
              >
                ⏭️ วันนี้ขาด (ยกยอดไปวันถัดไป)
              </button>
            )}

            {isTodaySkipped && (
              <button type="button" className="btn btn--ghost" onClick={plan.undoSkipToday}>
                ↩ ดึงกลับมาเรียนวันนี้
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Progressive Disclosure Switcher for Secondary Macro Views */}
      <div className="plan-disclosure">
        <button
          type="button"
          className={`plan-disclosure__btn${detailView === 'calendar' ? ' is-active' : ''}`}
          onClick={() => setDetailView((v) => (v === 'calendar' ? 'none' : 'calendar'))}
        >
          📊 {detailView === 'calendar' ? 'ซ่อน' : 'ดู'}ปฏิทินวินัย & ประวัติยกยอด
        </button>
        <button
          type="button"
          className={`plan-disclosure__btn${detailView === 'curriculum' ? ' is-active' : ''}`}
          onClick={() => setDetailView((v) => (v === 'curriculum' ? 'none' : 'curriculum'))}
        >
          🗓️ {detailView === 'curriculum' ? 'ซ่อน' : 'ดู'}ตารางเรียนทั้งหมด 10 สัปดาห์ ({plan.totalCount} บท • A1→B1)
        </button>
      </div>

      {/* Discipline Calendar (Real History + Auto Rollover) */}
      {detailView === 'calendar' && (
      <div className="plan-section">
        <div className="plan-section__head">
          <div>
            <h3>📊 ปฏิทินวินัย & ประวัติการยกยอด</h3>
            <p>
              ระบบเช็กวันอัตโนมัติ: ถ้าวันไหนที่ผ่านมาไม่ได้บันทึกว่าเรียน ระบบจะทำเครื่องหมาย{' '}
              <strong>ขาดเรียน</strong> และ <strong>ยกเนื้อหาไปวันถัดไปทันที</strong>
            </p>
          </div>
          <div className="plan-legend">
            <span><i className="dot dot--done" /> เรียนครบ</span>
            <span><i className="dot dot--today" /> วันนี้</span>
            <span><i className="dot dot--missed" /> ขาด (ยกยอด)</span>
            <span><i className="dot dot--upcoming" /> ล่วงหน้า</span>
          </div>
        </div>

        <div className="plan-cal-grid">
          {plan.calendarDays.slice(0, 120).map((entry) => {
            const isSelected = entry.lesson?.id === activeLesson.id;
            return (
              <button
                key={`${entry.date}-${entry.status}`}
                type="button"
                className={`plan-cal-cell is-${entry.status}${isSelected ? ' is-selected' : ''}`}
                onClick={() => entry.lesson && setInspectLessonId(entry.lesson.id)}
                title={
                  entry.status === 'missed'
                    ? `${formatThaiDate(entry.date)} — ขาดเรียน (ยกยอดบทที่ ${entry.lesson?.dayNum || ''} ไปวันถัดไป)`
                    : `${formatThaiDate(entry.date)} — บทที่ ${entry.lesson?.dayNum}: ${entry.lesson?.titleTh}`
                }
              >
                <span className="plan-cal-cell__date">{formatThaiDate(entry.date)}</span>
                <strong className="plan-cal-cell__tag">
                  {entry.status === 'done' && `✓ บท ${entry.lesson?.dayNum}`}
                  {entry.status === 'today' && `📍 บท ${entry.lesson?.dayNum}`}
                  {entry.status === 'missed' && '↪ ยกยอด'}
                  {entry.status === 'rest' && 'พักวันธรรมดา'}
                  {entry.status === 'upcoming' && `บท ${entry.lesson?.dayNum}`}
                </strong>
                <small className="plan-cal-cell__hrs">
                  {entry.status === 'missed'
                    ? 'ขาดเรียน'
                    : entry.status === 'rest'
                      ? 'ครบวันธรรมดาแล้ว'
                      : entry.lesson?.isWeekend
                        ? '5+ ชม.'
                        : '1 ชม.'}
                </small>
              </button>
            );
          })}
        </div>
      </div>
      )}

      {/* Full 5-Week Curriculum */}
      {detailView === 'curriculum' && (
      <div className="plan-section">
        <div className="plan-section__head">
          <div>
            <h3>🗓️ ตารางเรียนทั้งหมด 10 สัปดาห์ ({plan.totalCount} บท • A1 → A2 → B1)</h3>
            <p>เฟส 1 (W1–W5: A1→A2) • เฟส 2 (W6–W10: A2→B1) • คลิกเลือกวันใดก็ได้เพื่อดูรายละเอียด</p>
          </div>
          <div className="plan-week-tabs">
            <button
              type="button"
              className={selectedWeek === 0 ? 'is-active' : ''}
              onClick={() => setSelectedWeek(0)}
            >
              ทั้งหมด
            </button>
            {WEEK_THEMES.map((w) => (
              <button
                key={w.week}
                type="button"
                className={selectedWeek === w.week ? 'is-active' : ''}
                onClick={() => setSelectedWeek(w.week)}
              >
                W{w.week}
              </button>
            ))}
          </div>
        </div>

        <div className="plan-weeks">
          {visibleWeeks.map((weekTheme) => {
            const lessons = STUDY_LESSONS.filter((l) => l.week === weekTheme.week);
            const doneInWeek = lessons.filter((l) => plan.state.completedLessons?.[l.id]).length;
            return (
              <div key={weekTheme.week} className="plan-week-card">
                <div className="plan-week-card__head">
                  <div>
                    <h4 style={{ color: weekTheme.color }}>{weekTheme.title}</h4>
                    <p>{weekTheme.goal}</p>
                  </div>
                  <span className="plan-week-card__count">
                    {doneInWeek}/{lessons.length} บท
                  </span>
                </div>
                <div className="plan-lesson-list">
                  {lessons.map((lesson) => {
                    const done = Boolean(plan.state.completedLessons?.[lesson.id]);
                    const sched = scheduleByLesson[lesson.id];
                    const isToday = sched?.status === 'today';
                    const isSelected = lesson.id === activeLesson.id;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        className={`plan-lesson-row${done ? ' is-done' : ''}${isToday ? ' is-today' : ''}${isSelected ? ' is-selected' : ''}`}
                        onClick={() => setInspectLessonId(lesson.id)}
                      >
                        <span className="plan-lesson-row__num">
                          {done ? '✓' : `D${lesson.dayNum}`}
                        </span>
                        <span className="plan-lesson-row__body">
                          <strong>{lesson.titleTh}</strong>
                          <small>
                            {sched ? formatThaiDate(sched.date) : '—'}
                            {sched?.rolledFromDate ? ` • ↪ ยกยอดมาจาก ${formatThaiDate(sched.rolledFromDate)}` : ''}
                          </small>
                        </span>
                        <span className={`plan-lesson-row__dur${lesson.isWeekend ? ' is-weekend' : ''}`}>
                          {lesson.isWeekend ? '5+ ชม.' : '1 ชม.'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      )}

      {/* Footer / Reset */}
      <div className="plan-footer">
        <p>💾 ข้อมูลตารางเรียนและสถิติวินัยถูกบันทึกอัตโนมัติในเบราว์เซอร์ของคุณ</p>
        {!confirmReset ? (
          <button type="button" className="btn btn--ghost" onClick={() => setConfirmReset(true)}>
            รีเซ็ตตารางเรียน
          </button>
        ) : (
          <div className="plan-footer__confirm">
            <span>ยืนยันล้างประวัติการเรียนทั้งหมด?</span>
            <button
              type="button"
              className="btn btn--warn"
              onClick={() => {
                plan.resetPlan();
                setInspectLessonId(null);
                setConfirmReset(false);
              }}
            >
              ยืนยันรีเซ็ต
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => setConfirmReset(false)}>
              ยกเลิก
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default memo(StudyPlanDashboard);
