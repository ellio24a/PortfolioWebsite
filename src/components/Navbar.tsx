/* THE HEADER AT THE TOP OF EVERY PAGE: MY NAME ON THE LEFT AND THE PAGE LINKS ON THE RIGHT */

import { NavLink } from 'react-router-dom'; /* ALLOWS ME TO LINK MY DIFFERENT PAGES TO THE HEADER */
import type { MouseEvent } from 'react'; /* THE TYPE FOR A CLICK EVENT, USED BY THE SKIP LINK BELOW */

/* SKIP LINK: LETS KEYBOARD AND SCREEN-READER USERS JUMP PAST THE NAV BAR STRAIGHT TO THE PAGE CONTENT */
const skipToMain = (e: MouseEvent) => {
  e.preventDefault(); /* STOPS THE BROWSER FROM JUMPING TO "#main" IN THE ADDRESS BAR */
  const main = document.querySelector<HTMLElement>('main'); /* FINDS THE MAIN CONTENT OF WHICHEVER PAGE IS OPEN */
  if (main) {
    main.setAttribute('tabindex', '-1'); /* LETS THE MAIN AREA RECEIVE FOCUS EVEN THOUGH IT ISN'T A LINK OR BUTTON */
    main.focus();
  }
};

function Navbar() {
  /* SETS UP MY NAME ON THE LEFT HAND SIDE OF MY NAV BAR */
  /* EVERYTHING UNDER NAV LINKS EACH SECTION IN THE NAV BAR TO ITS CORRESPONDING PAGE USING THE REACT ROUTING FEAUTRES */
  return (
    <> {/* EMPTY TAGS (A "FRAGMENT") LET ME RETURN THE SKIP LINK AND THE HEADER TOGETHER */}
    {/* HIDDEN UNTIL SOMEONE PRESSES TAB, THEN IT APPEARS IN THE TOP CORNER */}
    <a href="#main" className="skip-link" onClick={skipToMain}>Skip to main content</a>
    <header className="home-header">
      <div className="brand">
        <p className="brand-name">Abigail Elliott</p> {/* NOT AN h1 SO EACH PAGE HAS ONLY ONE MAIN HEADING */}
        <p>UX Designer & Developer</p>
      </div>
 
      <nav className="home-nav" aria-label="Main"> {/* NavLink TELLS SCREEN READERS WHICH PAGE YOU ARE ON */}
        <NavLink to="/" end>Home</NavLink> {/* "end" MEANS HOME IS ONLY MARKED AS THE CURRENT PAGE ON THE HOME PAGE ITSELF */}
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/about">About Me</NavLink>
        <NavLink to="/contactme">Contact Me</NavLink>
      </nav>
    </header>
    </>
  );
}

export default Navbar;
