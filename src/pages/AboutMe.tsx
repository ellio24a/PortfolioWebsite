import { Link } from 'react-router-dom'; /* LINKS TO MY PROJECT PAGES WITHOUT RELOADING THE SITE */
import Navbar from '../components/Navbar'; /* MY HEADER WITH THE PAGE LINKS, SHOWN AT THE TOP OF EVERY PAGE */
import Footer from '../components/Footer'; /* MY FOOTER WITH THE COPYRIGHT AND CONTACT ICONS, SHOWN AT THE BOTTOM OF EVERY PAGE */
import headshot from '../assets/about/headshot.jpg'; /* MY PHOTO. IMPORTING IT LETS VITE FIND THE FILE AND GIVE IT THE RIGHT ADDRESS ON GITHUB PAGES */
import resumePdf from '../assets/about/abigail-elliott-resume.pdf'; /* MY RESUME, FOR THE DOWNLOAD BUTTON AT THE BOTTOM OF THE PAGE */

/* SETS UP MY ABOUT ME PAGE: A SHORT INTRODUCTION WITH MY HEADSHOT, MY SKILLS, AND THEN MY EDUCATION AND EXPERIENCE */
/* EACH ROLE, DEGREE AND PROJECT GETS ITS OWN CARD SO THE VIEWER CAN SCAN THE PAGE EASILY */

/* SKILL GROUPS (EACH ONE BECOMES A CARD OF LITTLE TAGS) */
/* KEEPING THE CONTENT IN LISTS UP HERE MEANS I CAN UPDATE IT WITHOUT TOUCHING THE PAGE LAYOUT BELOW */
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
/* "type" AND "date" SHOW UNDER THE TITLE, AND EACH "points" ENTRY BECOMES A BULLET POINT */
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

/* MY JOURNEY TIMELINE. "projects" ARE OPTIONAL LINKS TO PROJECT PAGES (ids FROM projects.ts) */
const journey: {
  date: string;
  title: string;
  summary: string;   // ONE LINE SHOWN ON THE TIMELINE
  text: string[];    // FULL STORY, SHOWN WHEN "READ MORE" IS OPENED
  projects?: { id: string; title: string }[];
}[] = [
  {
    date: '2021',
    title: 'Starting out in Computer Science',
    summary: "Began a computer science degree at Mount Holyoke because technology was something I'd always been good at.",
    text: [
      'I began my undergraduate degree in computer science at Mount Holyoke College because I knew I wanted to work with technology. It was something I had always been good at.',
    ],
  },
  {
    date: '2023',
    title: 'Finding what I love',
    summary: "Realized that coding wasn't my passion. Physically building technology was.",
    text: [
      "Around my junior year, I began to realize that while I was good at coding, it wasn't necessarily what I felt passionate about. What really excited me was physically handling and building technology.",
    ],
  },
  {
    date: '2024–2025',
    title: 'iDesign: coding meets building',
    summary: 'My first physical computing class, and the first time I combined coding with building.',
    text: [
      'In my senior year I took iDesign, my first physical computing class. It was where I made my Simon Says game, my mahogany milking stool and my end-grain cutting board. The stool and cutting board were more than woodworking: I built a Circuit Playground Express into each of them to give them a technical side.',
      'iDesign was the first time I combined my coding skills with my passion for physically building things.',
    ],
    projects: [
      { id: 'simon-says', title: 'Simon Says Memory Game' },
      { id: 'mahogany-milking-stool', title: 'Mahogany Milking Stool' },
      { id: 'endgrain-cutting-board', title: 'End-Grain Cutting Board' },
    ],
  },
  {
    date: '2025–2026',
    title: 'Bringing AI into the workplace',
    summary: 'Worked on integrating AI into the workplace, but knew I needed more hands-on work.',
    text: [
      'After graduating, I worked as a technical assistant at an insurance company. As well as supporting the brokers by writing up their quotes and processing their forms, I helped work out how to bring AI into the office to make our jobs run more smoothly, from automating inboxes to sorting files.',
      'The AI integration work was the part I found most engaging, but I knew it was not what I wanted to do for the rest of my life. I needed more hands-on work.',
    ],
  },
  {
    date: '2026–Today',
    title: 'UX/UI design at UL',
    summary: "Studying UX/UI design, which brings together everything I'm passionate about.",
    text: [
      "That led me to research graduate programs, and I landed on UX/UI design because it combines everything I'm passionate about: technology, design and building things people can hold and use. Today I'm studying for my Master's in User Interaction and Experience Design at the University of Limerick.",
    ],
  },
];

/* THE PAGE LAYOUT, FROM TOP TO BOTTOM: INTRO, JOURNEY TIMELINE, SKILLS, EDUCATION, WORK, TECHNICAL PROJECTS, LEADERSHIP, RESUME BUTTON */
function AboutMe() {
  return (
    <div className="page">
      <Navbar />

      <main className="experience-page" id="main"> {/* INITIALIZES THE PAGE */}

        <h1 className="experience-title">About Me</h1> {/* THE PAGE'S ONE MAIN HEADING (ALSO USED FOR THE BROWSER TAB TITLE) */}

        {/* INTRODUCTION: HEADSHOT ON THE LEFT, DESCRIPTION ON THE RIGHT */}
        <section className="about-intro">
          {/* alt DESCRIBES THE PHOTO FOR SCREEN READERS */}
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
              can hold to be incredibly rewarding, and I love combining design thinking with hands-on skills
              such as wiring, soldering, 3D printing and power tools.
            </p>

            <p>
              I'm also very experienced in coding. I've worked in Python, Java, C++, C, SQL and
              HTML. On top of that I've built games, robots and interactive hardware, as well as this website.
              I enjoy the place where software meets the physical world, and I bring that technical
              understanding to my design work.
            </p>

            <p>
              When I'm not studying, you'll usually find me woodworking, reading, baking or hanging out with my cats.
            </p>
          </div>
        </section>

        {/* MY JOURNEY: A TIMELINE OF HOW I GOT TO GRAD SCHOOL */}
        <section className="experience-section">
          <h2>My Journey to UX & UI</h2>

          {/* AN ORDERED LIST, SO SCREEN READERS ANNOUNCE IT AS STEPS IN ORDER. HORIZONTAL ON A COMPUTER, VERTICAL ON A PHONE (SET IN APP.CSS) */}
          <ol className="timeline">
            {/* ONE TIMELINE STEP PER ENTRY IN THE "journey" LIST AT THE TOP OF THIS FILE */}
            {journey.map((step) => (
              <li className="timeline-item" key={step.title}>
                <p className="timeline-date">{step.date}</p>
                <h3>{step.title}</h3>
                <p className="timeline-summary">{step.summary}</p>

                {/* FULL STORY, HIDDEN UNTIL "READ MORE" IS CLICKED */}
                <details className="timeline-more"> {/* <details> IS A BUILT-IN HTML TOGGLE THAT WORKS WITH THE KEYBOARD AND SCREEN READERS */}
                  <summary>Read more<span className="sr-only"> about {step.title}</span></summary>
                  {step.text.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  {/* LINKS TO RELATED PROJECT PAGES (ONLY FOR STEPS THAT HAVE THEM) */}
                  {step.projects && (
                    <ul className="timeline-links">
                      {step.projects.map((project) => (
                        <li key={project.id}>
                          <Link to={`/projects/${project.id}`}>
                            {project.title} <span aria-hidden="true">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </details>
              </li>
            ))}
          </ol>
        </section>

        {/* SKILLS */}
        <section className="experience-section">
          <h2>Skills</h2>

          <div className="about-skills">
            {/* ONE CARD PER SKILL GROUP, EACH SKILL SHOWN AS A LITTLE TAG */}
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
          {/* WORK EXPERIENCE: ONE CARD PER JOB */}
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

          {/* ONE CARD PER PROJECT IN THE "technicalProjects" LIST AT THE TOP OF THIS FILE */}
          {technicalProjects.map((project) => (
            <div className="experience-card" key={project.id}>
              <h3>{project.title}</h3>

              <p className="experience-date">
                {/* SHOWS e.g. "Group Project · November 2026" (THE DATE IS SKIPPED IF IT'S EMPTY) */}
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
          {/* LEADERSHIP & INVOLVEMENT */}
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

        {/* RESUME DOWNLOAD BUTTON. "download" SAVES THE FILE WITH A CLEAN NAME INSTEAD OF OPENING IT */}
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
