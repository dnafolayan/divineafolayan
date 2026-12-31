import { useState } from "react";
import ArrowIcon from "./ArrowIcon";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="site-header">
            <div className="nav-shell">
                <a href="#hero" className="brand" onClick={closeMenu}>
                    <span className="brand-mark" aria-hidden="true">DA</span>
                    <span className="brand-name">Divine Afolayan</span>
                    <span className="brand-path">/portfolio</span>
                </a>
                <button
                    className="nav-toggle"
                    type="button"
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
                        {isMenuOpen
                            ? <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                            : <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />}
                    </svg>
                </button>
                <nav aria-label="Main navigation">
                    <ul id="primary-navigation" className="nav-links" data-open={isMenuOpen}>
                        <li><a href="#about" onClick={closeMenu}>Profile</a></li>
                        <li><a href="#skills" onClick={closeMenu}>Toolkit</a></li>
                        <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
                        <li className="mobile-nav-contact"><a href="#contact" onClick={closeMenu}>Contact</a></li>
                    </ul>
                </nav>
                <a className="nav-cta" href="#contact" onClick={closeMenu}>
                    Contact <ArrowIcon />
                </a>
            </div>
        </header>
    );
}

export default Navbar;
