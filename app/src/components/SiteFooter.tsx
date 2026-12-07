import instagram from '../assets/logowo.png';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <a href="https://www.instagram.com/">
        <img src={instagram} alt="Instagram" className="instagram" />
      </a>
      <ul className="footer-links">
        <li><a href="../about.html">Company info</a></li>
        <li><a href="#">Terms</a></li>
        <li><a href="../contact.html">Contact</a></li>
        <li><a href="#">Privacy</a></li>
      </ul>
    </footer>
  );
}
