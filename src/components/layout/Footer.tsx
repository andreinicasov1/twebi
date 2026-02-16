export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerInner">
        <span>© {new Date().getFullYear()} CodeArena</span>
        <span className="muted">React + TypeScript • Mock only</span>
      </div>
    </footer>
  );
}
