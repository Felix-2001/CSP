// The same navigation as on the plain pages. The links leave the React app,
// so they are plain <a>, not the router's <Link>.

import logo from '../assets/logo-icon.svg';

export default function SiteHeader() {
  return (
    <header>
      <nav className="navbar">
        <ul className="nav-list">
          <li className="nav-item"><a href="../index.html">Homepage</a></li>
          <li className="nav-item"><a href="./" aria-current="page">Listings</a></li>
          <li className="nav-logo">
            <a href="../index.html">
              <img src={logo} alt="Kuivasjärven Rantasaunat, to the homepage" />
            </a>
          </li>
          <li className="nav-item"><a href="../about.html">About</a></li>
          <li className="nav-item"><a href="../contact.html">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
