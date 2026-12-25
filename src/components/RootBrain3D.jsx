import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ROOT_HUBS,
  analyzeWordMorphology,
  buildInitialBrainGraph,
  expandCustomWordFamily,
} from '../utils/rootBrainGraph.js';
import { speakText } from '../utils/speech.js';

/**
 * Renders a rounded text sprite in Three.js for root hubs and active/neighbor words.
 */
function makeLabelSprite(text, subText, color = '#38bdf8', isHub = false) {
  const canvas = document.createElement('canvas');
  canvas.width = isHub ? 512 : 384;
  canvas.height = isHub ? 140 : 112;
  const ctx = canvas.getContext('2d');

  // Pill background
  ctx.fillStyle = isHub ? 'rgba(9, 13, 22, 0.92)' : 'rgba(15, 23, 42, 0.88)';
  ctx.strokeStyle = color;
  ctx.lineWidth = isHub ? 4 : 3;
  const r = 24;
  ctx.beginPath();
  ctx.roundRect(6, 6, canvas.width - 12, canvas.height - 12, r);
  ctx.fill();
  ctx.stroke();

  // Main word
  ctx.fillStyle = '#ffffff';
  ctx.font = isHub
    ? '800 34px "Segoe UI", "Noto Sans Thai", sans-serif'
    : '700 30px "Segoe UI", "Noto Sans Thai", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, subText ? canvas.height * 0.38 : canvas.height * 0.5);

  if (subText) {
    ctx.fillStyle = '#fde047';
    ctx.font = '600 21px "Segoe UI", "Noto Sans Thai", sans-serif';
    const clipped = subText.length > 26 ? `${subText.slice(0, 25)}…` : subText;
    ctx.fillText(clipped, canvas.width / 2, canvas.height * 0.72);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(isHub ? 17 : 12.5, isHub ? 4.6 : 3.6, 1);
  return sprite;
}

function RootBrain3D({ onSelectWord, inspectedWord }) {
  const mountRef = useRef(null);
  const [graph, setGraph] = useState(() => buildInitialBrainGraph());
  const [selectedHubId, setSelectedHubId] = useState('ALL');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [activeNodeId, setActiveNodeId] = useState('root:act');
  const [autoRotate, setAutoRotate] = useState(true);
  const [searchFeedback, setSearchFeedback] = useState(null);
  const [hubMenuOpen, setHubMenuOpen] = useState(false);
  const hubPickerRef = useRef(null);

  useEffect(() => {
    if (!hubMenuOpen) return undefined;
    const onPointerDown = (e) => {
      if (hubPickerRef.current && !hubPickerRef.current.contains(e.target)) {
        setHubMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [hubMenuOpen]);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  // Camera spherical coordinates for smooth 3D orbit + fly-to target
  const camStateRef = useRef({
    theta: 0.45,
    phi: 1.25,
    radius: 145,
    target: new THREE.Vector3(0, 0, 0),
    desiredTarget: new THREE.Vector3(0, 0, 0),
    desiredRadius: 145,
    dragging: false,
    prevX: 0,
    prevY: 0,
    pointerMoved: false,
  });

  // Lookup maps for current graph
  const nodeById = useMemo(() => new Map(graph.nodes.map((n) => [n.id, n])), [graph]);

  // Adjacency map: nodeId -> Set of connected nodeIds & links
  const adjacency = useMemo(() => {
    const map = new Map();
    const ensure = (id) => {
      if (!map.has(id)) map.set(id, { neighbors: new Set(), links: [] });
      return map.get(id);
    };
    graph.links.forEach((l) => {
      ensure(l.source).neighbors.add(l.target);
      ensure(l.source).links.push(l);
      ensure(l.target).neighbors.add(l.source);
      ensure(l.target).links.push(l);
    });
    return map;
  }, [graph]);

  // Filtered visible node set when user filters by Root Hub or CEFR Level
  const visibleNodeIds = useMemo(() => {
    const set = new Set();
    graph.nodes.forEach((n) => {
      if (n.kind === 'hub') {
        if (selectedHubId === 'ALL' || n.id === selectedHubId) set.add(n.id);
        return;
      }
      const matchHub = selectedHubId === 'ALL' || n.hubId === selectedHubId;
      const matchLevel = levelFilter === 'ALL' || n.level === levelFilter;
      if (matchHub && matchLevel) set.add(n.id);
    });
    // Always keep active node and its immediate neighbors visible
    if (activeNodeId && nodeById.has(activeNodeId)) {
      set.add(activeNodeId);
      adjacency.get(activeNodeId)?.neighbors.forEach((nb) => set.add(nb));
    }
    return set;
  }, [graph, selectedHubId, levelFilter, activeNodeId, nodeById, adjacency]);

  const activeNode = nodeById.get(activeNodeId) || graph.nodes[0];

  const connectedNodes = useMemo(() => {
    if (!activeNode) return [];
    const nbs = Array.from(adjacency.get(activeNode.id)?.neighbors || []);
    return nbs
      .map((id) => nodeById.get(id))
      .filter(Boolean)
      .sort((a, b) => {
        if (a.kind === 'hub' && b.kind !== 'hub') return -1;
        if (a.kind !== 'hub' && b.kind === 'hub') return 1;
        if (a.kind === 'curated' && b.kind !== 'curated') return -1;
        return a.word.localeCompare(b.word);
      });
  }, [activeNode, adjacency, nodeById]);

  const focusNode = useCallback(
    (node, zoomIn = true) => {
      if (!node) return;
      setActiveNodeId(node.id);
      camStateRef.current.desiredTarget.set(node.x, node.y, node.z);
      camStateRef.current.desiredRadius = zoomIn ? (node.kind === 'hub' ? 75 : 55) : 135;
      if (node.kind !== 'hub') {
        onSelectWord?.(node.word, null);
      } else {
        speakText(node.word.split('/')[0].trim(), 0.85);
      }
    },
    [onSelectWord]
  );

  // Sync when user clicks a word elsewhere (e.g., from Word Inspector saved list)
  useEffect(() => {
    if (!inspectedWord?.word) return;
    const id = `word:${inspectedWord.word.toLowerCase()}`;
    const found = nodeById.get(id);
    if (found && found.id !== activeNodeId) {
      setActiveNodeId(found.id);
      camStateRef.current.desiredTarget.set(found.x, found.y, found.z);
    }
  }, [inspectedWord, nodeById, activeNodeId]);

  // Search ANY word: if in graph, fly to it; if outside dictionary, dynamically expand & link into 3D brain!
  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    const raw = searchQuery.trim().toLowerCase().replace(/[^a-z]/g, '');
    if (!raw) return;

    const existingId = `word:${raw}`;
    const existingHub = ROOT_HUBS.find(
      (h) => h.root.toLowerCase().split('/')[0].trim() === raw || h.id === `root:${raw}`
    );

    if (existingHub && nodeById.has(existingHub.id)) {
      const hubNode = nodeById.get(existingHub.id);
      setSelectedHubId(existingHub.id);
      focusNode(hubNode, true);
      setSearchFeedback({
        type: 'ok',
        msg: `พบแกนรากศัพท์ "${existingHub.root}" (${existingHub.meaningTh}) — โยงคำศัพท์ในตระกูลนี้ทั้งหมดแล้ว`,
      });
      return;
    }

    // Even if the word exists in the dictionary, we also expand its live word-family derivatives so the user sees rich connections
    setSearching(true);
    setSearchFeedback({
      type: 'info',
      msg: `กำลังวิเคราะห์รากศัพท์ของ "${raw}" และดึงคำในตระกูลเดียวกันมาเชื่อมในสมอง 3D...`,
    });

    try {
      const result = await expandCustomWordFamily(raw, graph);
      if (result && result.targetNode) {
        setGraph(result.graph);
        setSelectedHubId('ALL');
        setLevelFilter('ALL');
        setActiveNodeId(result.targetNode.id);
        camStateRef.current.desiredTarget.set(
          result.targetNode.x,
          result.targetNode.y,
          result.targetNode.z
        );
        camStateRef.current.desiredRadius = 56;
        onSelectWord?.(raw, null);
        const morph = analyzeWordMorphology(raw);
        setSearchFeedback({
          type: 'ok',
          msg: `เชื่อม "${raw}" (${morph.breakdown}) เข้ากับแกนรากศัพท์และคำใกล้เคียง (${result.relatedWords.join(', ') || 'ในคลัง'}) เรียบร้อย!`,
        });
      } else if (nodeById.has(existingId)) {
        focusNode(nodeById.get(existingId), true);
      }
    } finally {
      setSearching(false);
    }
  };

  // ==================== THREE.JS 3D BRAIN SCENE ====================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060a14, 0.0032);

    const camera = new THREE.PerspectiveCamera(52, width / height, 1, 900);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Subtle ambient + dual hemisphere point lights
    scene.add(new THREE.AmbientLight(0x94a3b8, 1.2));
    const leftLight = new THREE.PointLight(0x38bdf8, 2.4, 260);
    leftLight.position.set(-70, 50, 60);
    scene.add(leftLight);
    const rightLight = new THREE.PointLight(0xa78bfa, 2.4, 260);
    rightLight.position.set(70, -40, -60);
    scene.add(rightLight);

    // Translucent 3D Left & Right Cerebral Hemisphere Wireframe Shells
    const hemiGeo = new THREE.SphereGeometry(52, 24, 18);
    hemiGeo.scale(0.82, 0.9, 1.22);
    const hemiMatLeft = new THREE.MeshBasicMaterial({
      color: 0x1e3a8a,
      wireframe: true,
      transparent: true,
      opacity: 0.09,
    });
    const hemiMatRight = new THREE.MeshBasicMaterial({
      color: 0x4c1d95,
      wireframe: true,
      transparent: true,
      opacity: 0.09,
    });
    const leftHemi = new THREE.Mesh(hemiGeo, hemiMatLeft);
    leftHemi.position.set(-34, 0, 0);
    const rightHemi = new THREE.Mesh(hemiGeo, hemiMatRight);
    rightHemi.position.set(34, 0, 0);
    scene.add(leftHemi);
    scene.add(rightHemi);

    // Groups for nodes, edges, labels, and travelling neural pulses
    const edgesGroup = new THREE.Group();
    const nodesGroup = new THREE.Group();
    const labelsGroup = new THREE.Group();
    const pulsesGroup = new THREE.Group();
    scene.add(edgesGroup);
    scene.add(nodesGroup);
    scene.add(labelsGroup);
    scene.add(pulsesGroup);

    // Shared sphere geometries
    const hubGeo = new THREE.SphereGeometry(3.4, 20, 20);
    const curatedGeo = new THREE.SphereGeometry(1.75, 14, 14);
    const wordGeo = new THREE.SphereGeometry(1.15, 10, 10);
    const activeHaloGeo = new THREE.SphereGeometry(4.6, 20, 20);

    const activeNeighbors = adjacency.get(activeNodeId)?.neighbors || new Set();
    const pickableMeshes = [];

    // 1. Build 3D Neuron Spheres for all visible nodes
    graph.nodes.forEach((node) => {
      if (!visibleNodeIds.has(node.id)) return;
      const isHub = node.kind === 'hub';
      const isSelected = node.id === activeNodeId;
      const isNeighbor = activeNeighbors.has(node.id);

      const baseColor = new THREE.Color(node.color || '#38bdf8');
      let opacity = 0.82;
      if (activeNodeId && !isSelected && !isNeighbor && !isHub) {
        opacity = selectedHubId === 'ALL' ? 0.28 : 0.65;
      }

      const mat = new THREE.MeshStandardMaterial({
        color: isSelected ? new THREE.Color('#fde047') : baseColor,
        emissive: isSelected
          ? new THREE.Color('#fde047')
          : isNeighbor || isHub
          ? baseColor
          : new THREE.Color(0x000000),
        emissiveIntensity: isSelected ? 0.95 : isNeighbor ? 0.6 : isHub ? 0.45 : 0.1,
        roughness: 0.25,
        metalness: 0.2,
        transparent: opacity < 1,
        opacity,
      });

      const geo = isHub ? hubGeo : node.kind === 'curated' || node.kind === 'custom' ? curatedGeo : wordGeo;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(node.x, node.y, node.z);
      if (isSelected) mesh.scale.setScalar(isHub ? 1.35 : 1.9);
      else if (isNeighbor && !isHub) mesh.scale.setScalar(1.35);

      mesh.userData = { nodeId: node.id };
      nodesGroup.add(mesh);
      pickableMeshes.push(mesh);

      // Glowing outer halo around the active node
      if (isSelected) {
        const haloMat = new THREE.MeshBasicMaterial({
          color: 0xfde047,
          transparent: true,
          opacity: 0.22,
        });
        const halo = new THREE.Mesh(activeHaloGeo, haloMat);
        halo.position.set(node.x, node.y, node.z);
        nodesGroup.add(halo);
      }

      // Floating 3D Text Labels for: all Root Hubs, the selected node, and up to 18 direct neighbors
      if (isHub || isSelected || (isNeighbor && labelsGroup.children.length < 44)) {
        const sub = isHub
          ? node.meaning.split(',')[0]
          : isSelected || isNeighbor
          ? `${node.phonetic || ''} • ${(node.meaning || '').split(',')[0]}`
          : '';
        const sprite = makeLabelSprite(
          node.word,
          sub,
          isSelected ? '#fde047' : node.color || '#38bdf8',
          isHub || isSelected
        );
        sprite.position.set(node.x, node.y + (isHub ? 5.2 : 3.4), node.z);
        labelsGroup.add(sprite);
      }
    });

    // 2. Build 3D Synapse Lines (brighter for active node's pathways, subtle background neural web)
    const activePositions = [];
    const activeColors = [];
    const bgPositions = [];
    const bgColors = [];
    const pulsePaths = [];

    graph.links.forEach((link) => {
      if (!visibleNodeIds.has(link.source) || !visibleNodeIds.has(link.target)) return;
      const a = nodeById.get(link.source);
      const b = nodeById.get(link.target);
      if (!a || !b) return;

      const touchesActive = link.source === activeNodeId || link.target === activeNodeId;
      const cA = new THREE.Color(touchesActive ? '#fde047' : a.color || '#38bdf8');
      const cB = new THREE.Color(touchesActive ? '#38bdf8' : b.color || '#a78bfa');

      if (touchesActive) {
        activePositions.push(a.x, a.y, a.z, b.x, b.y, b.z);
        activeColors.push(cA.r, cA.g, cA.b, cB.r, cB.g, cB.b);
        pulsePaths.push({
          from: new THREE.Vector3(a.x, a.y, a.z),
          to: new THREE.Vector3(b.x, b.y, b.z),
          offset: Math.random(),
        });
      } else {
        bgPositions.push(a.x, a.y, a.z, b.x, b.y, b.z);
        bgColors.push(cA.r, cA.g, cA.b, cB.r, cB.g, cB.b);
      }
    });

    if (bgPositions.length > 0) {
      const bgGeo = new THREE.BufferGeometry();
      bgGeo.setAttribute('position', new THREE.Float32BufferAttribute(bgPositions, 3));
      bgGeo.setAttribute('color', new THREE.Float32BufferAttribute(bgColors, 3));
      const bgMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: selectedHubId === 'ALL' ? 0.16 : 0.35,
      });
      edgesGroup.add(new THREE.LineSegments(bgGeo, bgMat));
    }

    if (activePositions.length > 0) {
      const actGeo = new THREE.BufferGeometry();
      actGeo.setAttribute('position', new THREE.Float32BufferAttribute(activePositions, 3));
      actGeo.setAttribute('color', new THREE.Float32BufferAttribute(activeColors, 3));
      const actMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.92,
      });
      edgesGroup.add(new THREE.LineSegments(actGeo, actMat));
    }

    // 3. Travelling Synaptic Action-Potential Pulses along active connections
    const pulseGeo = new THREE.SphereGeometry(0.95, 10, 10);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
    const pulseMeshes = pulsePaths.slice(0, 28).map((p) => {
      const m = new THREE.Mesh(pulseGeo, pulseMat);
      pulsesGroup.add(m);
      return { mesh: m, ...p };
    });

    // Pointer interaction: orbit drag, wheel zoom, click raycast
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const dom = renderer.domElement;

    const onPointerDown = (e) => {
      camStateRef.current.dragging = true;
      camStateRef.current.pointerMoved = false;
      camStateRef.current.prevX = e.clientX;
      camStateRef.current.prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      if (!camStateRef.current.dragging) return;
      const dx = e.clientX - camStateRef.current.prevX;
      const dy = e.clientY - camStateRef.current.prevY;
      if (Math.abs(dx) + Math.abs(dy) > 3) camStateRef.current.pointerMoved = true;
      camStateRef.current.prevX = e.clientX;
      camStateRef.current.prevY = e.clientY;
      camStateRef.current.theta -= dx * 0.0065;
      camStateRef.current.phi = Math.max(0.2, Math.min(Math.PI - 0.2, camStateRef.current.phi - dy * 0.0065));
    };

    const onPointerUp = (e) => {
      const wasClick = camStateRef.current.dragging && !camStateRef.current.pointerMoved;
      camStateRef.current.dragging = false;
      if (!wasClick) return;

      const rect = dom.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData?.nodeId;
        const hitNode = nodeById.get(hitId);
        if (hitNode) focusNode(hitNode, true);
      }
    };

    const onWheel = (e) => {
      e.preventDefault();
      camStateRef.current.desiredRadius = Math.max(
        28,
        Math.min(240, camStateRef.current.desiredRadius + e.deltaY * 0.09)
      );
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    // Resize observer
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (!container) return;
            const w = container.clientWidth || 800;
            const h = container.clientHeight || 540;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
          })
        : null;
    ro?.observe(container);

    // Animation loop
    let rafId = 0;
    let clock = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      clock += 0.014;
      const st = camStateRef.current;

      if (autoRotateRef.current && !st.dragging) {
        st.theta += 0.0022;
      }

      st.target.lerp(st.desiredTarget, 0.08);
      st.radius += (st.desiredRadius - st.radius) * 0.08;

      const x = st.target.x + st.radius * Math.sin(st.phi) * Math.sin(st.theta);
      const y = st.target.y + st.radius * Math.cos(st.phi);
      const z = st.target.z + st.radius * Math.sin(st.phi) * Math.cos(st.theta);
      camera.position.set(x, y, z);
      camera.lookAt(st.target);

      // Animate synaptic pulses along active connections
      pulseMeshes.forEach((p) => {
        const t = (clock + p.offset) % 1;
        p.mesh.position.lerpVectors(p.from, p.to, t);
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      renderer.dispose();
    };
  }, [graph, visibleNodeIds, activeNodeId, selectedHubId, adjacency, nodeById, focusNode]);

  const resetView = () => {
    setSelectedHubId('ALL');
    setLevelFilter('ALL');
    camStateRef.current.desiredTarget.set(0, 0, 0);
    camStateRef.current.desiredRadius = 145;
  };

  const totalWordsCount = useMemo(
    () => graph.nodes.filter((n) => n.kind !== 'hub').length,
    [graph]
  );

  return (
    <section className="page brain-page">
      <header className="page-hero page-hero--row">
        <div>
          <span className="chip chip--level">Three.js WebGL • 3D Neural Lexical Network</span>
          <h2>🧠 สมองรากศัพท์ 3 มิติ (3D Root-Word & Word-Family Brain)</h2>
          <p>
            บรรจุคำศัพท์ครบทั้งคลัง <strong>{totalWordsCount} คำ</strong> + แกนรากศัพท์{' '}
            <strong>{ROOT_HUBS.length} ตระกูล</strong> เชื่อมเป็นโครงข่ายประสาท 3D • ลากเมาส์หมุน 360° •
            คลิกโหนดเพื่อดูเส้นใยคำศัพท์ หรือค้นหาคำศัพท์ใดก็ได้เพื่อแตกแขนงเข้าสมองทันที
          </p>
        </div>
        <div className="brain-stats">
          <div className="score-badge">
            <small>โหนดในสมอง 3D</small>
            <strong>{graph.nodes.length}</strong>
          </div>
          <div className="score-badge">
            <small>เส้นใยเชื่อมโยง</small>
            <strong>{graph.links.length}</strong>
          </div>
        </div>
      </header>

      {/* Search ANY word + Filter by Root Hub & CEFR Level */}
      <div className="brain-controls">
        <form className="brain-search" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="พิมพ์ค้นหาคำศัพท์หรือรากศัพท์ใดก็ได้ (เช่น act, transport, happy, educate, biology)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="btn btn--primary" disabled={searching}>
            {searching ? '⏳ กำลังโยงใย 3D...' : '🔍 ค้นหา & โยงใยรากศัพท์'}
          </button>
        </form>

        <div className="brain-filters">
          <div className="story-picker" ref={hubPickerRef} style={{ width: '360px' }}>
            <span className="story-picker__label">🧬 เลือกตระกูลรากศัพท์ในสมอง 3D</span>
            <button
              type="button"
              className={`story-picker__trigger${hubMenuOpen ? ' is-open' : ''}`}
              onClick={() => setHubMenuOpen((o) => !o)}
            >
              <span className="story-picker__badge">
                {selectedHubId === 'ALL'
                  ? 'ALL'
                  : ROOT_HUBS.find((h) => h.id === selectedHubId)?.root.split('/')[0].trim()}
              </span>
              <span className="story-picker__text">
                <strong>
                  {selectedHubId === 'ALL'
                    ? `แสดงสมองทั้งหมด (${ROOT_HUBS.length} แกน • ${totalWordsCount} คำ)`
                    : ROOT_HUBS.find((h) => h.id === selectedHubId)?.root}
                </strong>
                <small>
                  {selectedHubId === 'ALL'
                    ? 'คลิกเพื่อเลือกเจาะเฉพาะตระกูลรากศัพท์'
                    : ROOT_HUBS.find((h) => h.id === selectedHubId)?.meaningTh}
                </small>
              </span>
              <span className="story-picker__chev" aria-hidden="true">
                ▾
              </span>
            </button>
            {hubMenuOpen && (
              <ul className="story-picker__menu" role="listbox">
                <li>
                  <button
                    type="button"
                    className={`story-picker__option${selectedHubId === 'ALL' ? ' is-selected' : ''}`}
                    onClick={() => {
                      setSelectedHubId('ALL');
                      setHubMenuOpen(false);
                      camStateRef.current.desiredTarget.set(0, 0, 0);
                      camStateRef.current.desiredRadius = 145;
                    }}
                  >
                    <span className="story-picker__badge">ALL</span>
                    <span className="story-picker__opt-body">
                      <strong>🌐 แสดงสมองทั้งหมด ({totalWordsCount} คำ)</strong>
                      <small>ดูโครงข่ายทั้งซีกซ้ายและซีกขวาครบ {ROOT_HUBS.length} ตระกูล</small>
                    </span>
                    {selectedHubId === 'ALL' && <span className="story-picker__check">✓</span>}
                  </button>
                </li>
                {ROOT_HUBS.map((h) => {
                  const isSel = selectedHubId === h.id;
                  return (
                    <li key={h.id}>
                      <button
                        type="button"
                        className={`story-picker__option${isSel ? ' is-selected' : ''}`}
                        onClick={() => {
                          setSelectedHubId(h.id);
                          setHubMenuOpen(false);
                          const n = nodeById.get(h.id);
                          if (n) focusNode(n, true);
                        }}
                      >
                        <span className="story-picker__badge">{h.root.split('/')[0].trim()}</span>
                        <span className="story-picker__opt-body">
                          <strong>{h.root}</strong>
                          <small>
                            {h.meaningTh} • <em>{h.lobe}</em>
                          </small>
                        </span>
                        {isSel && <span className="story-picker__check">✓</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="brain-level-pills">
            {['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={`toggle-chip${levelFilter === lvl ? ' is-on' : ''}`}
                onClick={() => setLevelFilter(lvl)}
              >
                {lvl === 'ALL' ? 'ทุกระดับ' : lvl}
              </button>
            ))}
          </div>

          <div className="brain-actions">
            <button
              type="button"
              className={`toggle-chip${autoRotate ? ' is-on' : ''}`}
              onClick={() => setAutoRotate((r) => !r)}
            >
              {autoRotate ? '🔄 หมุนอัตโนมัติ: เปิด' : '⏸ หมุนอัตโนมัติ: ปิด'}
            </button>
            <button type="button" className="ghost-btn" onClick={resetView}>
              🎯 รีเซ็ตมุมกล้อง 3D
            </button>
          </div>
        </div>

        {searchFeedback && (
          <div className={`feedback ${searchFeedback.type === 'ok' ? 'is-ok' : ''}`}>
            🧠 {searchFeedback.msg}
          </div>
        )}
      </div>

      {/* Main 3D Brain Canvas + Active Synapse Inspector */}
      <div className="brain-stage-grid">
        <div className="brain-canvas-wrap">
          <div className="brain-canvas-hud">
            <span className="chip chip--ghost">🖱️ ลากเพื่อหมุน 3D • เลื่อนลูกกลิ้งซูม • คลิกโหนดเพื่อแตกแขนง</span>
            <span className="chip chip--tense">
              กำลังแสดง {visibleNodeIds.size} โหนด
            </span>
          </div>
          <div className="brain-canvas" ref={mountRef} />
        </div>

        {/* Right-hand Neural Pathway Breakdown Panel */}
        <div className="panel-card brain-detail">
          {activeNode && (
            <>
              <div className="panel-card__top">
                <span className="chip chip--level">
                  {activeNode.kind === 'hub' ? '🧠 แกนรากศัพท์ (Root Nucleus)' : `Oxford ${activeNode.level}`}
                </span>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => speakText(activeNode.word.split('/')[0].trim(), 0.85)}
                >
                  🔊 ฟังเสียง
                </button>
              </div>

              <h3 className="brain-detail__title">{activeNode.word}</h3>
              {activeNode.phonetic && (
                <div className="brain-detail__ph">
                  🗣️ อ่านว่า: <strong>{activeNode.phonetic}</strong> {activeNode.ipa ? `(${activeNode.ipa})` : ''}
                </div>
              )}
              <div className="brain-detail__meaning">🇹🇭 {activeNode.meaning}</div>

              <div className="formula">
                🧬 แยกรากศัพท์: <code>{activeNode.breakdown}</code>
              </div>

              {activeNode.lobe && (
                <div className="brain-detail__lobe">
                  📍 ตำแหน่งสมอง: <strong>{activeNode.lobe}</strong> ({activeNode.origin})
                </div>
              )}

              <h4 className="brain-detail__subhead">
                🔗 เส้นใยประสาทที่เชื่อมกับ “{activeNode.word}” ({connectedNodes.length} โหนด)
              </h4>
              <div className="brain-conn-list">
                {connectedNodes.map((nb) => (
                  <button
                    key={nb.id}
                    type="button"
                    className={`brain-conn-item${nb.kind === 'hub' ? ' is-hub' : ''}`}
                    onClick={() => focusNode(nb, true)}
                  >
                    <div className="brain-conn-item__top">
                      <strong>{nb.word}</strong>
                      <span className="chip chip--ghost">
                        {nb.kind === 'hub' ? 'ROOT' : nb.level}
                      </span>
                    </div>
                    <small>{nb.breakdown}</small>
                    <span className="brain-conn-item__th">
                      {nb.phonetic ? `(${nb.phonetic}) = ` : ''}
                      {nb.meaning}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Quick Root Family Hub Chips for 1-click exploration */}
      <article className="panel-card">
        <h3 className="panel-card__title">
          🧬 เลือกเจาะดูตระกูลรากศัพท์หลัก ({ROOT_HUBS.length} แกนสมอง — คลิกเพื่อให้กล้อง 3D บินไปที่กลุ่มนั้น)
        </h3>
        <div className="root-hub-grid">
          {ROOT_HUBS.map((h) => {
            const isAct = selectedHubId === h.id || activeNodeId === h.id;
            return (
              <button
                key={h.id}
                type="button"
                className={`root-hub-card${isAct ? ' is-active' : ''}`}
                style={{ '--hub-color': h.color }}
                onClick={() => {
                  setSelectedHubId(h.id);
                  const n = nodeById.get(h.id);
                  if (n) focusNode(n, true);
                }}
              >
                <div className="root-hub-card__top">
                  <span className="root-hub-card__dot" />
                  <strong>{h.root}</strong>
                </div>
                <span className="root-hub-card__th">{h.meaningTh}</span>
                <small>
                  เช่น {h.curatedFamily.slice(0, 4).map((c) => c.word).join(', ')}
                </small>
              </button>
            );
          })}
        </div>
      </article>
    </section>
  );
}

export default memo(RootBrain3D);
