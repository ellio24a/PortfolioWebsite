/* SETS UP THE PROJECT PAGE STRUCTURE AND CONTENT */
/* SETS UP THE ROUTING FOR THE PROJECT TILES */

import { Link } from 'react-router-dom'; /* LINKS TO EACH PROJECT PAGE WITHOUT RELOADING THE SITE */
import Navbar from '../components/Navbar'; /* MY HEADER WITH THE PAGE LINKS, SHOWN AT THE TOP OF EVERY PAGE */
import Footer from '../components/Footer'; /* MY FOOTER WITH THE COPYRIGHT AND CONTACT ICONS, SHOWN AT THE BOTTOM OF EVERY PAGE */
import { projects } from '../data/projects'; /* THE LIST OF ALL MY PROJECTS AND THEIR CONTENT */

//PHYSICALLY SETS UP THE PROJECT PAGE STRUCTURE

function Projects() {
  return (
    <div className="page">
      <Navbar />

      <main className="projects-page" id="main">
        <h1>Projects</h1> {/* THE PAGE'S ONE MAIN HEADING (ALSO USED FOR THE BROWSER TAB TITLE) */}

        {/* SHORT LINE UNDER THE HEADING */}
        <p className="projects-intro">  
          Explore some of my projects.
        </p>

        {/* GRID OF TILES: 3 ACROSS ON A COMPUTER, 1 ACROSS ON A PHONE (SET IN APP.CSS) */}
        <div className="projects-grid">
          {projects.map((project) => (  //USES .MAP TO GO THROUGH ALL THE PROJECT DATA IN PROJECT.TS, IT PROCESS EACH PROJECT INDIVIDUALLY AND CREATES A TILES FOR IT
            <Link
              to={`/projects/${project.id}`} //ROUTING FROM PROJECT DETAIL, EACH PROJECT TILE IS ACTUALLY A LINK SO THIS CONSTRUCTS A URL USING THE PROJECT ID
                                             //THIS URL WILL NOW MATCH THE PROJECT DETAIL ROUTE WHICH WILL ALLOW US TO DISPLAY WHAT WAS SET UP IN PROJECT.TS
              className="project-tile"
              key={project.id} 
            >
              {/* TILE PICTURE. alt="" BECAUSE THE TITLE IS ALREADY READ OUT BELOW, SO SCREEN READERS DON'T HEAR IT TWICE */}
              {/* imagePosition (OPTIONAL) CHOOSES WHICH PART OF THE PHOTO STAYS IN VIEW WHEN IT'S CROPPED */}
              <img src={project.image} alt="" className="project-image" style={{ objectPosition: project.imagePosition }} />

              {/* GREEN DESCRIPTION LAYER THAT FADES IN ON HOVER (OR WHEN THE TILE IS REACHED WITH THE KEYBOARD) */}
              <div className="project-overlay">
                <h2>{project.title}</h2>

                <p>
                  {project.shortDescription}
                </p>

                <span>View Project <span aria-hidden="true">→</span></span> {/* THE ARROW IS HIDDEN FROM SCREEN READERS */}
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Projects;
