import React from 'react';

const CHUNK_ERROR = /dynamically imported module|importing a module script|loading chunk|module script failed/i;

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary', error, info?.componentStack);
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) this.setState({ error: null });
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const isChunkError = CHUNK_ERROR.test(String(error?.message));
    return (
      <div className="panel-card empty-state" role="alert">
        <div className="empty-state__icon">⚠️</div>
        <h3>{isChunkError ? 'โหลดหน้านี้ไม่สำเร็จ' : 'หน้านี้มีปัญหา'}</h3>
        <p>
          {isChunkError
            ? 'อินเทอร์เน็ตอาจหลุด หรือเว็บเพิ่งอัปเดต โหลดหน้าใหม่แล้วลองอีกครั้ง'
            : 'ข้อมูลที่เรียนไว้ยังอยู่ครบ โหลดหน้าใหม่ หรือเปลี่ยนไปเมนูอื่นก่อนได้'}
        </p>
        <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>
          โหลดหน้าใหม่
        </button>
      </div>
    );
  }
}
