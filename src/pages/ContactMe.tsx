import Navbar from '../components/Navbar'; /* MY HEADER WITH THE PAGE LINKS, SHOWN AT THE TOP OF EVERY PAGE */
import Footer from '../components/Footer'; /* MY FOOTER WITH THE COPYRIGHT AND CONTACT ICONS, SHOWN AT THE BOTTOM OF EVERY PAGE */
/* REACT ICONS FOR LINKEDIN, EMAIL AND GITHUB */
import { FaLinkedin, FaEnvelope, FaGithub } from 'react-icons/fa'; /* THE LINKEDIN, EMAIL AND GITHUB ICONS FROM THE REACT-ICONS PACKAGE */

/* SETS UP THE CONTACT ME PAGE */
/* FIRST ESTABLISHES THE CONTACT ME HEADEER */
/* THE WE SET UP THE GET IN TOUCH BOX WHICH CONTAINS THE CONTACT LINKS AND LOGOS */

function ContactMe() {
  return (
    <div className="page">
      <Navbar />
      <main className="contact-page" id="main"> {/* HEADER */}
        <h1>Contact Me</h1>

        <div className="contact-card"> {/* CREATE GET IN TOUCH BOX  */}
          <h2>Get in Touch</h2>

          <p className="contact-message"> {/* CONTACT MESSAGE */}
            Reach me with any inquiries, questions, or opportunities!
          </p>

          <div className="contact-links"> {/* SETS UP THE LINKS */}

            {/* EMAIL: "mailto:" OPENS THE VISITOR'S EMAIL APP WITH MY ADDRESS FILLED IN */}
            <a
              href="mailto:26185032@studentmail.ul.ie" /* LINK TO EMAIL */
              className="contact-link"
            >
                
              <FaEnvelope aria-hidden="true" /> {/* EMAIL LOGO (HIDDEN FROM SCREEN READERS, THE TEXT SAYS IT ALL) */}
              <span>26185032@studentmail.ul.ie</span>
            </a>

            {/* LINKEDIN: OPENS IN A NEW TAB, AND THE HIDDEN TEXT TELLS SCREEN READER USERS THAT IT WILL */}
            <a
              href="https://www.linkedin.com/in/abby-elliott-425474254" /* LINK TO LINKEDIN */
              target="_blank"
              rel="noopener noreferrer" /* WEBSITE PROJECTIONS */
              className="contact-link"
            >
              <FaLinkedin aria-hidden="true" />  {/* LINKEDIN LOGO */}
              <span>LinkedIn<span className="sr-only"> (opens in new tab)</span></span>
            </a>

            {/* GITHUB: SAME SET-UP AS LINKEDIN */}
            <a
              href="https://github.com/ellio24a" /* LINK TO GITHUB */
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <FaGithub aria-hidden="true" /> {/* GIT LOGO */}
              <span>GitHub<span className="sr-only"> (opens in new tab)</span></span>
            </a>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ContactMe;
