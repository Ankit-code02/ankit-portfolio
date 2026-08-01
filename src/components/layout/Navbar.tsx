import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { NAV_LINKS } from "@/constants/navigation";

export default function Navbar() {
    const [showNavbar, setShowNavbar] = useState(true);
    const lastScrollY = useRef(0);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        if (window.scrollY > lastScrollY.current && window.scrollY > 120) {
          setShowNavbar(false);
        } else {
          setShowNavbar(true);
        }

        lastScrollY.current = window.scrollY;
      };

      window.addEventListener("scroll", handleScroll);

      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  return (
    <header
      className={`fixed top-5 left-0 right-0 z-[9999] transition-all duration-500 ${
        showNavbar
          ? "translate-y-0 opacity-100"
          : "-translate-y-20 opacity-0"
      }`}
    >
      <nav className="navbar-shell">
          {/* LEFT */}
          <div className="navbar-left">
            <a href="/" className="logo-circle">
              AM
            </a>
          </div>

          {/* CENTER */}
          <ul className="navbar-links">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>

          {/* RIGHT */}
          <div className="navbar-right">
            <a href="/Ankit_Maurya_Resume.pdf" className="resume-button">
              Resume
              <ArrowUpRight size={17} />
            </a>

            <button
                className="mobile-menu"
                onClick={() => setMobileOpen(!mobileOpen)}
            >
                <Menu size={20} />
            </button>
          </div>
        </nav>
        <div className={`mobile-nav ${mobileOpen ? "open" : ""}`}>
            {NAV_LINKS.map((link) => (
                <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                >
                    {link.label}
                </a>
            ))}

            <a
                href="/Ankit_Maurya_Resume.pdf"
                className="mobile-resume"
                onClick={() => setMobileOpen(false)}
            >
                Resume
                <ArrowUpRight size={17} />
            </a>
        </div>
    </header>
  );
}