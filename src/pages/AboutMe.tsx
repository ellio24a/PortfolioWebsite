import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import headshot from '../assets/about/headshot.jpg';
import resumePdf from '../assets/about/abigail-elliott-resume.pdf';

/* SETS UP MY ABOUT ME PAGE: A SHORT INTRODUCTION WITH MY HEADSHOT, MY SKILLS, AND THEN MY EDUCATION AND EXPERIENCE */
/* EACH ROLE, DEGREE AND PROJECT GETS ITS OWN CARD SO THE VIEWER CAN SCAN THE PAGE EASILY */

/* SKILL GROUPS (EACH ONE BECOMES A CARD OF LITTLE TAGS) */
const skillGroups = [
  {
    title: 'Design',
    skills: [
      'UX/UI design',
      'Interaction design',
      'Low-fidelity prototyping',
      'User surveys',
      'Wizard of Oz testing',
      'Heuristic evaluation',
    ],
  },
  {
    title: 'Development',
    skills: ['Python', 'Java', 'JavaFX', 'C++', 'C', 'SQL', 'HTML', 'React', 'TypeScript', 'GitHub', 'Unity'],
  },
  {
    title: 'Physical Technology',
    skills: [
      'Woodworking',
      'Lathe turning',
      'Arduino',
      'Circuit Playground Express',
      'Soldering and wiring',
      '3D printing and laser cutting',
      'CAD (Fusion)',
      'PC building',
      'Power tools',
    ],
  },
  {
    title: 'Working With Others',
    skills: ['Communication', 'Collaboration', 'Flexibility', 'Conflict resolution', 'Reporting', 'Analytics'],
  },
];

/* TECHNICAL PROJECTS (THE SAME ONES AS ON MY RESUME). "id" MUST MATCH THE PROJECT'S id IN projects.ts */
const technicalProjects = [
  {
    id: 'project-two',
    title: 'DORA: Interactive Dish Dryer',
    type: 'Group Project',
    date: 'November 2026',
    points: [
      'Designed an interactive dish dryer for shared student kitchens after surveying 11 students about drying space.',
      'Built a low-fidelity foam board prototype with a Wizard of Oz screen that guides users through choosing a cycle.',
      "Reviewed the design against Nielsen's ten usability heuristics and planned a cognitive walkthrough.",
    ],
  },
  {
    id: 'project-one',
    title: 'Click Into the Moment: Easypix Advertisement',
    type: 'Group Project',
    date: 'November 2026',
    points: [
      'Filmed a two-minute, story-led advert for the Easypix 35mm film camera as videographer and actor in a team of five.',
      'Planned the advert with a screenplay and storyboard, shot it on iPhone 17 and edited it in CapCut, featuring real 35mm photos.',
    ],
  },
  {
    id: 'unity-fps-game',
    title: 'Unity First-Person Shooter Game',
    type: 'Course Project',
    date: 'November 2026',
    points: [
      'Built a 3D first-person shooter in Unity 2020.3, redesigning three levels from the FPS Microgame template.',
      'Created and linked new game scenes for level progression, working with prefabs, textures and C# components.',
    ],
  },
  {
    id: 'simon-says',
    title: 'Simon Says Memory Game',
    type: 'Group Project',
    date: 'May 2025',
    points: [
      'Built a Simon Says game on the Circuit Playground Express with three large external buttons, LEDs and sound.',
      'Led the physical build and wiring, including cable management and a custom-built, painted enclosure.',
    ],
  },
];

function AboutMe() {
  return (
    <div className="page">
      <Navbar />

      <main className="experience-page" id="main"> {/* INITIALIZES THE PAGE */}

        <h1 className="experience-title">About Me</h1>

        {/* INTRODUCTION: HEADSHOT ON THE LEFT, DESCRIPTION ON THE RIGHT */}
        <section className="about-intro">
          <img className="about-photo" src={headshot} alt="Abigail Elliott smiling, with autumn trees behind her" />

          <div className="about-text">
            <h2>Hi, I'm Abby</h2>

            <p>
              I'm a Master's student at the University of Limerick studying User Interaction and
              Experience Design (UX/UI), with a background in computer science from Mount Holyoke
              College. I'm interested in how people interact with the things we build, and in
              designing experiences that are clear and enjoyable to use.
            </p>

            <p>
              I am most passionate about woodworking and physical technology. I find building something I
              can hold to be incredibly rewarding, whether it's a lathe-turned stool, an end-grain cutting board or an
              interactive game with its own hand-built box. Projects like these let me combine
              design thinking with hands-on skills such as wiring, soldering, 3D printing and
              power tools.
            </p>

            <p>
              I'm also very experienced in coding. I've worked in Python, Java, C++, C, SQL and
              HTML. On top of that I've built games, robots and interactive hardware, as well as this website.
              I enjoy the place where software meets the physical world, and I bring that technical
              understanding to my design work.
            </p>

            <p>
              Outside my studies, I captained the Mount Holyoke varsity track team and mentored
              first-year computer science students, which taught me a lot about leadership,
              communication and working with others.
            </p>
          </div>
        </section>

        {/* SKILLS */}
        <section className="experience-section">
          <h2>Skills</h2>

          <div className="about-skills">
            {skillGroups.map((group) => (
              <div className="experience-card" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="skill-tags">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="experience-section"> {/* HEADER */}
          <h2>Education</h2>

          <div className="experience-card">  {/* CREATES THE EXPERIENCE CARD */}
            <h3>University of Limerick</h3>

            <p className="experience-subtitle"> {/* EXPERIENCE DESCRIPTION */}
              Masters Degree in User Interaction and Experience Design
            </p>

            <p>
              Expected Graduation: 2027
            </p>

            <p>
              <strong>Relevant Coursework:</strong> Virtual and Augmented Reality Design,
              Physical Computing, Interactive Media, Foundations of Interaction and Experience Design
            </p>

          </div>

          <div className="experience-card">
            <h3>Mount Holyoke College</h3>

            <p className="experience-subtitle">
              Bachelor of Arts – Computer Science, Minor in Philosophy
            </p>

            <p>
              Graduation: 2025
            </p>

            <p>
              <strong>Relevant Coursework:</strong> Discrete Mathematics,
              Robotic Planning Algorithms, Operating Systems, Data Structures, Algorithms,
              Software Design and Development, Ethics in Artificial Intelligence,
              Technology for the Visually Impaired and Blind
            </p>
          </div>

        </section>

        <section className="experience-section">
          <h2>Work Experience</h2>

          <div className="experience-card">
            <h3>Brown & Brown – Technical Assistant</h3>

            <p className="experience-date">
              September 2025 – July 2026
            </p>

            <ul>
              <li>
                Worked with insurance brokers to review and send out quotations.
              </li>

              <li>
                Worked with the cancellations team to make sure company quotas were met at month end.
              </li>

              <li>
                Assisted in transferring major operating systems into AI assisted systems in order to increase workflow.
              </li>
            </ul>
          </div>

          <div className="experience-card">
            <h3>DataAnnotation – Data Annotator </h3>

            <p className="experience-date">
              May 2024 – August 2026
            </p>

            <ul>
              <li>
                Trained machine learning algorithms utilized by large language models through more than 20 distinct projects.
              </li>

              <li>
                Analyzed conversations between users and the chatbot to improve and optimize chatbot performance.
              </li>

              <li>
                Maintained high-quality data analysis while ensuring efficiency in completing tasks.
              </li>

              <li>
                Adapted to the differing descriptions of each project, paying particular attention to key guidelines.
              </li>
            </ul>
          </div>
        </section>

        {/* TECHNICAL PROJECTS: THE SAME PROJECTS AS ON MY PROJECTS PAGE, EACH LINKING TO ITS FULL PAGE */}
        <section className="experience-section">
          <h2>Technical Projects</h2>

          {technicalProjects.map((project) => (
            <div className="experience-card" key={project.id}>
              <h3>{project.title}</h3>

              <p className="experience-date">
                {project.type}{project.date ? ` · ${project.date}` : ''}
              </p>

              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <Link to={`/projects/${project.id}`} className="project-card-link">
                View project<span className="sr-only">: {project.title}</span> <span aria-hidden="true">→</span>
              </Link>
            </div>
          ))}
        </section>

        <section className="experience-section">
          <h2>Leadership & Involvement</h2>

          <div className="experience-card">
            <h3>Mount Holyoke College – Varsity Track Team Captain</h3>

            <p className="experience-date">
              September 2024 – May 2025
            </p>

            <ul>
              <li>
                Led team of 30+ athletes for 2 years, coordinating meets and mentoring new members.
              </li>

              <li>
                Represented team on NCAA Student Athletic Advisory Committee.
              </li>
            </ul>
          </div>

          <div className="experience-card">
            <h3>Mount Holyoke College CS Department – CS Big Mentor</h3>

            <p className="experience-date">
              January 2024 – May 2024
            </p>

            <ul>
              <li>
                Mentored two first-year students exploring the CS major.
              </li>

              <li>
                Shared resources, offered advice, and guided course selection.
              </li>
            </ul>
          </div>
        </section>

        <div className="resume-download">
          <a
            href={resumePdf}
            download="Abigail-Elliott-Resume.pdf"
            className="resume-button"
          >
            Download Full Resume (PDF)
          </a>
        </div>

      </main>

      <Footer />
    </div>
  );
}

export default AboutMe;
