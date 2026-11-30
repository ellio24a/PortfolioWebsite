import { NavLink } from 'react-router-dom';
import type { MouseEvent } from 'react';

/* SKIP LINK: LETS KEYBOARD AND SCREEN-READER USERS JUMP PAST THE NAV BAR STRAIGHT TO THE PAGE CONTENT */
const skipToMain = (e: MouseEvent) => {
  e.preventDefault();
  const main = document.querySelector<HTMLElement>('main');
  if (main) {
    main.setAttribute('tabindex', '-1');
    main.focus();
  }
}; /* ALLOWS ME TO LINK MY DIFFERENT PAGES TO THE HEADER */

function Navbar() {
  /* SETS UP MY NAME ON THE LEFT HAND SIDE OF MY NAV BAR */
  /* EVERYTHING UNDER NAV LINKS EACH SECTION IN THE NAV BAR TO ITS CORRESPONDING PAGE USING THE REACT ROUTING FEAUTRES */
  return (
    <>
    <a href="#main" className="skip-link" onClick={skipToMain}>Skip to main content</a>
    <header className="home-header">
      <div className="brand">
        <p className="brand-name">Abigail Elliott</p> {/* NOT AN h1 SO EACH PAGE HAS ONLY ONE MAIN HEADING */}
        <p>UX Designer & Developer</p>
      </div>
 
      <nav className="home-nav" aria-label="Main"> {/* NavLink TELLS SCREEN READERS WHICH PAGE YOU ARE ON */}
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/about">About Me</NavLink>
        <NavLink to="/contactme">Contact Me</NavLink>
      </nav>
    </header>
    </>
  );
}

export default Navbar;