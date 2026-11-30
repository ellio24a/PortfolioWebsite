/* RUNS EVERY TIME THE PAGE CHANGES:
   1. SETS THE BROWSER TAB TITLE FROM THE PAGE'S MAIN HEADING (SCREEN READERS READ THIS FIRST)
   2. SCROLLS TO THE TOP AND MOVES FOCUS TO THE MAIN HEADING, SO SCREEN READERS ANNOUNCE THE NEW PAGE */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

function RouteFocus() {
  const { pathname } = useLocation();
  const firstLoad = useRef(true);

  useEffect(() => {
    // WAIT ONE FRAME SO THE NEW PAGE HAS RENDERED
    const frame = requestAnimationFrame(() => {
      const heading = document.querySelector<HTMLElement>('main h1');
      const name = heading?.textContent?.trim();

      if (!name) {
        document.title = 'Abigail Elliott | Portfolio';
      } else if (name.startsWith('Abigail Elliott')) {
        document.title = name;
      } else {
        document.title = `${name} | Abigail Elliott`;
      }

      // DON'T STEAL FOCUS ON THE VERY FIRST PAGE LOAD
      if (firstLoad.current) {
        firstLoad.current = false;
        return;
      }

      window.scrollTo(0, 0);
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus();
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}

export default RouteFocus;
