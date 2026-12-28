export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell site-footer__inner">
        <a className="wordmark" href="#home">Elias Marga<span aria-hidden="true">.</span></a>
        <p>© {new Date().getFullYear()} Elias Marga</p>
        <a className="back-to-top" href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}
