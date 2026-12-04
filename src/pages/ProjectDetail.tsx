/* SHOWS ONE PROJECT'S PAGE, USING THE ID IN THE URL TO FIND IT IN PROJECTS.TS */

import { Fragment } from 'react'; /* LETS ME GROUP ELEMENTS TOGETHER WITHOUT ADDING AN EXTRA BOX TO THE PAGE */
import type { MouseEvent } from 'react'; /* THE TYPE FOR A CLICK, SO TYPESCRIPT KNOWS WHAT "e" IS IN scrollTo BELOW */
import { Link, useParams } from 'react-router-dom'; /* useParams READS THE PROJECT ID OUT OF THE WEB ADDRESS */
import Navbar from '../components/Navbar'; /* MY HEADER WITH THE PAGE LINKS, SHOWN AT THE TOP OF EVERY PAGE */
import Footer from '../components/Footer'; /* MY FOOTER WITH THE COPYRIGHT AND CONTACT ICONS, SHOWN AT THE BOTTOM OF EVERY PAGE */
import { projects } from '../data/projects'; /* ALL MY PROJECT CONTENT */
import type { ProjectSection } from '../data/projects'; /* THE SHAPE OF ONE SECTION, SO TYPESCRIPT CAN CHECK I'M USING IT CORRECTLY */

// SMOOTH-SCROLLS TO A SECTION WHEN A "CONTENTS" LINK IS CLICKED
/* A FUNCTION THAT MAKES A FUNCTION: scrollTo('dora-problem') GIVES BACK THE CLICK HANDLER FOR THAT SECTION'S LINK */
const scrollTo = (id: string) => (e: MouseEvent) => {
  e.preventDefault(); /* STOPS THE BROWSER'S NORMAL INSTANT JUMP SO I CAN SCROLL SMOOTHLY INSTEAD */
  const target = document.getElementById(id); /* FINDS THE SECTION WITH THAT ID ON THE PAGE */
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' }); /* GLIDES DOWN SO THE SECTION SITS AT THE TOP OF THE SCREEN */
    target.focus({ preventScroll: true }); // SO SCREEN READERS CONTINUE READING FROM THE SECTION
  }
};

// DRAWS ONE SECTION CARD (USED FOR BOTH THE GROUP REPORT AND THE REFLECTION)
/* "index" IS THE SECTION'S POSITION ON THE PAGE, USED TO SWAP THE PICTURE BETWEEN THE RIGHT AND LEFT SIDE */
function Section({ section, index }: { section: ProjectSection; index: number }) {
  return (
    <section
      id={section.id}
      tabIndex={-1} /* LETS THE CONTENTS LINKS MOVE FOCUS HERE */
      /* BUILDS THE CLASS LIST: has-image GIVES THE TEXT + PICTURE LAYOUT, AND image-left PUTS THE PICTURE ON THE LEFT FOR EVERY SECOND SECTION */
      className={[
        'project-detail-section',
        section.image ? 'has-image' : '',
        section.image && index % 2 === 1 ? 'image-left' : '',
        section.thumbnail ? 'has-thumb' : '',                        /* PHOTO THUMBNAIL THAT STAYS IN VIEW WHILE YOU SCROLL */
        section.thumbnail && index % 2 === 1 ? 'thumb-left' : '',    /* ALTERNATES SIDES, LIKE THE SECTION PICTURES */
      ].join(' ')}
    >
      {/* SECTION PICTURE (OPTIONAL) */}
      {section.image && (
        <img className="section-image" src={section.image.src} alt={section.image.alt} />
      )}

      {/* SMALL PHOTO BESIDE THE TEXT THAT STAYS IN VIEW AS YOU SCROLL. CLICKING IT OPENS THE FULL-SIZED VERSION IN A NEW TAB */}
      {section.thumbnail && (
        <a className="section-thumb" href={section.thumbnail.full} target="_blank" rel="noreferrer">
          <img src={section.thumbnail.thumb} alt={section.thumbnail.alt} />
          <span className="sr-only"> (opens full size in a new tab)</span>
        </a>
      )}

      <div className="section-text">
        {/* EVERYTHING BELOW IS OPTIONAL: EACH PART ONLY SHOWS UP IF THAT SECTION IN PROJECTS.TS INCLUDES IT */}
        <h2>{section.heading}</h2>

        {/* BIG HIGHLIGHTED QUOTE, e.g. THE "CLICK INTO THE MOMENT" SLOGAN */}
        {section.quote && <blockquote className="project-quote">{section.quote}</blockquote>}

        {/* ONE <p> PER PARAGRAPH. "?." MEANS SKIP THIS IF THE SECTION HAS NO PARAGRAPHS */}
        {section.paragraphs?.map((text, i) => (
          <p key={i}>{text}</p>
        ))}

        {/* BIG NUMBERS */}
        {section.stats && (
          <div className="section-stats">
            {section.stats.map((stat) => (
              <div className="section-stat" key={stat.label}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* SIMPLE BULLET LIST */}
        {section.bullets && (
          <ul className="section-bullets">
            {section.bullets.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}

        {/* NUMBERED STEP-BY-STEP PICTURES */}
        {section.steps && (
          <ol className="section-steps">
            {section.steps.map((step) => (
              <li key={step.src}>
                <img src={step.src} alt={step.caption} />
                <span>{step.caption}</span>
              </li>
            ))}
          </ol>
        )}

        {/* CARDS WITH A TITLE AND BULLET POINTS */}
        {section.items && (
          <div className="section-items">
            {section.items.map((item) => (
              <div className={item.images ? 'section-item has-pics' : 'section-item'} key={item.title}>
                {/* PICTURES ON THE LEFT OF THE CARD (OPTIONAL) */}
                {item.images && (
                  <div className="section-item-pics">
                    {item.images.map((img) => (
                      <img key={img.src} src={img.src} alt={img.alt} />
                    ))}
                  </div>
                )}
                <div>
                  <h3>{item.title}</h3>
                  <ul>
                    {item.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ROW OF THUMBNAILS, EACH ONE OPENS ITS FULL-SIZED PHOTO IN A NEW TAB */}
        {section.thumbnails && (
          <div className="section-thumbs">
            {section.thumbnails.map((photo) => (
              <figure key={photo.full}>
                <a href={photo.full} target="_blank" rel="noreferrer">
                  <img src={photo.thumb} alt={photo.alt} />
                  <span className="sr-only"> (opens full size in a new tab)</span>
                </a>
                {photo.caption && <figcaption>{photo.caption}</figcaption>} {/* CAPTION UNDER THE THUMBNAIL (OPTIONAL) */}
              </figure>
            ))}
          </div>
        )}

        {/* PHOTOS WITH CAPTIONS */}
        {section.gallery && (
          <div className="section-gallery">
            {section.gallery.map((photo) => (
              <figure key={photo.src}>
                <img src={photo.src} alt={photo.caption} />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}

        {/* NUMBERED LIST OF SOURCES, EACH WITH A LINK THAT OPENS IN A NEW TAB */}
        {section.references && (
          <ol className="project-references">
            {section.references.map((ref) => (
              <li key={ref.url}>
                {ref.text}{' '}
                <a href={ref.url} target="_blank" rel="noreferrer">
                  Link<span className="sr-only"> (opens in new tab)</span>
                </a>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

/* THE MAIN COMPONENT FOR A PROJECT PAGE */
function ProjectDetail() {
  const { projectId } = useParams(); // e.g. "project-one" FROM /projects/project-one
  const project = projects.find((p) => p.id === projectId); /* LOOKS THROUGH ALL MY PROJECTS FOR THE ONE WITH A MATCHING ID */

  /* IF THE ADDRESS DOESN'T MATCH ANY PROJECT (e.g. A TYPO), SHOW A SIMPLE "NOT FOUND" PAGE INSTEAD OF CRASHING */
  if (!project) {
    return (
      <div className="page">
        <Navbar />
        <main className="project-detail-page" id="main">
          {/* BACK LINK. THE ARROW IS HIDDEN SO SCREEN READERS JUST HEAR "BACK TO PROJECTS" */}
          <Link to="/projects" className="back-to-projects"><span aria-hidden="true">←</span> Back to Projects</Link>
          <h1>Project not found</h1> {/* THE MAIN HEADING, SO SCREEN READERS STILL KNOW WHERE THEY ARE */}
        </main>
        <Footer />
      </div>
    );
  }

  const technologies = project.technologies.filter(Boolean); /* REMOVES ANY EMPTY ENTRIES SO NO BLANK TAGS SHOW UP */

  // PERSONAL REFLECTION (BANNER + ITS OWN SECTIONS)
  const reflection = project.reflection;
  const reflectionAfter = reflection?.placeAfter; /* ID OF THE SECTION THE REFLECTION COMES AFTER (OPTIONAL) */
  /* BUILT ONCE HERE SO IT CAN BE DROPPED IN WHEREVER "placeAfter" SAYS */
  const reflectionBlock = reflection && (
    <div className="reflection">
      <div className="reflection-banner" id="reflection" tabIndex={-1}>
        <h2>{reflection.title}</h2>
        {reflection.subtitle && <p>{reflection.subtitle}</p>}
      </div>

      {/* EACH REFLECTION SECTION USES THE SAME SECTION CARD AS THE GROUP REPORT */}
      {reflection.sections.map((section, index) => (
        <Section section={section} index={index} key={section.id} />
      ))}

      {/* SMALL LABEL SO READERS KNOW WHERE MY PERSONAL PART STOPS */}
      <div className="reflection-end">End of my reflection</div>
    </div>
  );

  return (
    <div className="page">
      <Navbar />

      <main className="project-detail-page" id="main">
        {/* BACK LINK. THE ARROW IS HIDDEN SO SCREEN READERS JUST HEAR "BACK TO PROJECTS" */}
        <Link to="/projects" className="back-to-projects"><span aria-hidden="true">←</span> Back to Projects</Link>

        {/* TITLE + TAGLINE */}
        <header className="project-hero">
          <h1>{project.title}</h1>
          {project.tagline && <p className="project-detail-intro">{project.tagline}</p>}
        </header>

        {/* VIDEO IF THERE IS ONE, OTHERWISE THE PROJECT IMAGE */}
        {project.video ? (
          <video
            className={project.videoSquare ? 'project-media is-square' : 'project-media'}
            src={project.video}
            poster={project.videoPoster} /* PICTURE SHOWN BEFORE THE VIDEO STARTS */
            controls
            playsInline /* STOPS PHONES FROM FORCING THE VIDEO INTO FULL SCREEN */
            preload="metadata" /* ONLY LOADS THE VIDEO'S LENGTH AND FIRST FRAME UNTIL PLAY IS PRESSED, SO THE PAGE LOADS FASTER */
            aria-label={`${project.title} video`}
            aria-describedby={project.videoDescription ? 'video-description' : undefined} /* POINTS SCREEN READERS TO THE HIDDEN VIDEO DESCRIPTION BELOW */
          />
        ) : (
          project.image && !project.hideImageOnPage && ( /* SOME PROJECTS ONLY USE THEIR IMAGE FOR THE TILE */
            <img
              className={project.imagePortrait ? 'project-media is-portrait' : 'project-media'} /* TALL PHOTOS GET THEIR OWN STYLE SO THEY AREN'T CROPPED */
              src={project.image}
              alt={project.title}
            />
          )
        )}

        {/* DESCRIPTION OF THE VIDEO: HIDDEN ON SCREEN, BUT READ OUT BY SCREEN READERS */}
        {project.video && project.videoDescription && (
          <p className="sr-only" id="video-description">
            Video description: {project.videoDescription}
          </p>
        )}

        {/* QUICK FACTS STRIP. <dl> IS A LIST OF LABELS (dt) AND VALUES (dd) THAT SCREEN READERS READ AS PAIRS */}
        {project.facts && (
          <dl className="project-facts">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* CONTENTS LINKS (ONLY WHEN THERE ARE SEVERAL SECTIONS) */}
        {project.sections.length > 2 && (
          <nav className="project-contents" aria-label="Contents">
            <span>Contents</span> {/* ONE LINK PER SECTION, PLUS THE "MY REFLECTION" LINK IN THE RIGHT PLACE */}
            {project.sections.map((section) => (
              <Fragment key={section.id}>
                <a href={`#${section.id}`} onClick={scrollTo(section.id)}>
                  {section.heading}
                </a>
                {reflection && reflectionAfter === section.id && (
                  <a className="contents-reflection" href="#reflection" onClick={scrollTo('reflection')}>
                    {reflection.title}
                  </a>
                )}
              </Fragment>
            ))}
            {/* IF THE REFLECTION HAS NO "placeAfter", ITS LINK GOES AT THE END OF THE ROW */}
            {reflection && !reflectionAfter && (
              <a className="contents-reflection" href="#reflection" onClick={scrollTo('reflection')}>
                {reflection.title}
              </a>
            )}
          </nav>
        )}

        {/* GROUP REPORT — PICTURES ALTERNATE LEFT AND RIGHT.
            THE REFLECTION IS SLOTTED IN AFTER THE SECTION NAMED IN "placeAfter" */}
        {project.sections.map((section, index) => (
          <Fragment key={section.id}>
            <Section section={section} index={index} />
            {reflectionAfter === section.id && reflectionBlock}
          </Fragment>
        ))}

        {/* NO "placeAfter"? THEN THE REFLECTION GOES AT THE END */}
        {!reflectionAfter && reflectionBlock}

        {/* TECHNOLOGIES (HIDDEN IF THE LIST IS EMPTY) */}
        {technologies.length > 0 && (
          <section className="project-detail-section">
            <h2>Tools &amp; Skills</h2> {/* &amp; IS HOW YOU WRITE "&" IN JSX */}
            <div className="technology-list">
              {technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </section>
        )}
        {/* REPORT LINK AGAIN AT THE END */}
        {project.report && (
          <a className="report-button" href={project.report.url} target="_blank" rel="noreferrer">
            {project.report.label} <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default ProjectDetail;
