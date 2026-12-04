/* SETS UP THE HOME PAGE: TWO BIG PICTURE PANELS THAT LINK TO MY PROJECTS AND MY ABOUT ME PAGE */

import { Link } from 'react-router-dom'; {/* REACT ROUTING */}
import Navbar from '../components/Navbar'; /* MY HEADER WITH THE PAGE LINKS, SHOWN AT THE TOP OF EVERY PAGE */
import Footer from '../components/Footer'; /* MY FOOTER WITH THE COPYRIGHT AND CONTACT ICONS, SHOWN AT THE BOTTOM OF EVERY PAGE */

function Home() {
  return (
    <div className="home-page">

      <Navbar />

      <main className="home-panels" id="main">
        <h1 className="sr-only">Abigail Elliott – UX Designer &amp; Developer</h1> {/* HIDDEN HEADING FOR SCREEN READERS */} {/* ESTBLISHES THE SPLIT HOMEPAGE */}

        {/* LEFT PANEL. THE BACKGROUND PICTURE IS SET IN APP.CSS (.projects-panel) */}
        <section className="home-panel projects-panel"> {/* ESTABLISHES AND NAMES THE PROJECT AND EXPERIENCE SECTIONS */}
          <div className="panel-content">
            <h2>Projects</h2>

            <Link to="/projects" className="learn-more"> {/* LINKS TO PROJECT PAGE */}
              {/* SCREEN READERS HEAR "Learn More about my projects" SO THE TWO BUTTONS DON'T SOUND THE SAME */}
              Learn More<span className="sr-only"> about my projects</span>
            </Link>
          </div>
        </section>

        {/* RIGHT PANEL. THE BACKGROUND PICTURE IS SET IN APP.CSS (.experience-panel) */}
        <section className="home-panel experience-panel"> {/* ESTABLISHES AND NAMES THE EXPERIENCE SECTION */}
          <div className="panel-content">
            <h2>About Me</h2>

            <Link to="/about" className="learn-more"> {/* LINKS TO ABOUT ME PAGE */}
              Learn More<span className="sr-only"> about me</span>
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

export default Home;
