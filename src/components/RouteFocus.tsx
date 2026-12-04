/* RUNS EVERY TIME THE PAGE CHANGES:
   1. SETS THE BROWSER TAB TITLE FROM THE PAGE'S MAIN HEADING (SCREEN READERS READ THIS FIRST)
   2. SCROLLS TO THE TOP AND MOVES FOCUS TO THE MAIN HEADING, SO SCREEN READERS ANNOUNCE THE NEW PAGE */

import { useEffect, useRef } from 'react'; /* useEffect RUNS CODE AFTER THE PAGE DRAWS, AND useRef REMEMBERS A VALUE BETWEEN PAGE CHANGES */
import { useLocation } from 'react-router-dom'; /* GIVES ME THE CURRENT WEB ADDRESS SO I KNOW WHEN THE PAGE CHANGES */

function RouteFocus() {
  const { pathname } = useLocation(); /* THE PART OF THE ADDRESS AFTER THE SITE NAME, e.g. "/projects" */
  const firstLoad = useRef(true); /* REMEMBERS WHETHER THIS IS THE FIRST PAGE THE VISITOR HAS LOADED */

  /* THE CODE INSIDE useEffect RUNS AFTER THE PAGE DRAWS, AND AGAIN EVERY TIME "pathname" CHANGES */
  useEffect(() => {
    // WAIT ONE FRAME SO THE NEW PAGE HAS RENDERED
    const frame = requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>('main h1'); /* THE MAIN HEADING OF THE NEW PAGE */
      const name = heading?.textContent?.trim(); /* ITS TEXT, e.g. "Projects" ("?." MEANS DON'T CRASH IF THERE IS NO HEADING) */

      /* PICKS THE BROWSER TAB TITLE */
      if (!name) {
        document.title = 'Abigail Elliott | Portfolio';
      } else if (name.startsWith('Abigail Elliott')) {
        document.title = name; /* THE HOME PAGE HEADING ALREADY STARTS WITH MY NAME */
      } else {
        document.title = `${name} | Abigail Elliott`;
      }

      // DON'T STEAL FOCUS ON THE VERY FIRST PAGE LOAD
      if (firstLoad.current) {
        firstLoad.current = false;
        return;
      }

      window.scrollTo(0, 0); /* START THE NEW PAGE AT THE TOP */
      if (heading) {
        heading.setAttribute('tabindex', '-1'); /* LETS THE HEADING RECEIVE FOCUS */
        heading.focus(); /* SCREEN READERS NOW READ THE NEW PAGE'S HEADING OUT LOUD */
      }
    });

    return () => cancelAnimationFrame(frame); /* CLEAN-UP: CANCELS THE WAITING FRAME IF THE PAGE CHANGES AGAIN QUICKLY */
  }, [pathname]);

  return null; /* THIS COMPONENT DOESN'T SHOW ANYTHING ON SCREEN, IT ONLY RUNS THE CODE ABOVE */
}

export default RouteFocus;
