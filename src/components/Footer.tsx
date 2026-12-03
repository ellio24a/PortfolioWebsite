/* THE FOOTER AT THE BOTTOM OF EVERY PAGE: COPYRIGHT LINE AND MY CONTACT ICONS */

import { FaLinkedin, FaEnvelope, FaGithub } from 'react-icons/fa'; /* LOGO ICONS FROM THE REACT ICONS PACKAGE */

function Footer() {
  return (
    <footer className="site-footer">
      {/* COPYRIGHT LINE. new Date().getFullYear() ALWAYS SHOWS THE CURRENT YEAR SO I NEVER HAVE TO UPDATE IT */}
      <p>
        &copy; {new Date().getFullYear()} Abigail Elliott. All Rights Reserved. 
      </p>

      {/* ROW OF CONTACT ICONS. THE ICONS ARE HIDDEN FROM SCREEN READERS BECAUSE EACH LINK HAS ITS OWN aria-label */}
      <div className="footer-icons">
        <a
          href="https://www.linkedin.com/in/abby-elliott-425474254" /* LINKS THE LOGO TO MY LINKEDIN PAGE */
          target="_blank" /* OPENS LINK IN NEW TAB  */
          rel="noopener noreferrer" /* NEW PAGE OPENED DOES NOT HAVE ACCESS TO MY PORTFOLIO PAGE, ESSENTIALLY JUST A BASIC SECURITY PROJECTION */
          aria-label="LinkedIn (opens in new tab)" /* ACCESSIBILITY FEATURE, ALLOWS A SCREEN READER TO READ THE LINKEDIN LOGO */
        >
          <FaLinkedin aria-hidden="true" />
        </a>

        {/* "mailto:" OPENS THE VISITOR'S EMAIL APP WITH MY ADDRESS FILLED IN */}
        <a
          href="mailto:26185032@studentmail.ul.ie"
          aria-label="Email Abigail"
        >
          <FaEnvelope aria-hidden="true" />
        </a>

        {/* MY GITHUB PROFILE, WHERE THE CODE FOR THIS WEBSITE LIVES */}
        <a
          href="https://github.com/ellio24a"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub (opens in new tab)"
        >
          <FaGithub aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
