/* SETS UP THE ROUTING PATHS FOR EACH PAGE IN THE WEBSITE */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'; /* REACT ROUTER TOOLS FOR SWITCHING PAGES WITHOUT RELOADING THE WHOLE SITE */

/* EACH PAGE OF MY WEBSITE */
import Home from './pages/Home'; /* THE LANDING PAGE WITH THE TWO PICTURE PANELS */
import Projects from './pages/Projects'; /* THE GRID OF ALL MY PROJECT TILES */
import ProjectDetail from './pages/ProjectDetail'; /* ONE PAGE THAT SHOWS ANY PROJECT, DEPENDING ON THE ADDRESS */
import AboutMe from './pages/AboutMe'; /* MY INTRODUCTION, TIMELINE, SKILLS AND EXPERIENCE */
import ContactMe from './pages/ContactMe'; /* MY EMAIL, LINKEDIN AND GITHUB */

import RouteFocus from './components/RouteFocus'; /* ACCESSIBILITY HELPER THAT RUNS EVERY TIME THE PAGE CHANGES */

import './App.css'; /* ALL THE STYLES FOR MY INDIVIDUAL PAGES AND COMPONENTS */

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}> {/* SO LINKS WORK UNDER /PortfolioWebsite/ ON GITHUB PAGES */}
      <RouteFocus /> {/* SETS THE TAB TITLE AND MOVES SCREEN-READER FOCUS WHEN THE PAGE CHANGES */}

      {/* EACH ROUTE PAIRS A WEB ADDRESS (path) WITH THE PAGE THAT SHOULD SHOW FOR IT (element) */}
      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* PROJECTS PAGE WITH ALL THE PROJECT TILES */}
        <Route
          path="/projects"
          element={<Projects />}
        />

        {/* ONE PAGE PER PROJECT. ":projectId" IS A PLACEHOLDER, e.g. /projects/simon-says, AND PROJECTDETAIL USES IT TO FIND THE RIGHT PROJECT */}
        <Route
          path="/projects/:projectId"
          element={<ProjectDetail />}
        />

        {/* ABOUT ME PAGE */}
        <Route
          path="/about"
          element={<AboutMe />}
        />

        {/* THE OLD /experience LINK NOW GOES TO THE ABOUT ME PAGE */}
        <Route
          path="/experience"
          element={<Navigate to="/about" replace />}
        />

        {/* CONTACT ME PAGE */}
        <Route
          path="/contactme"
          element={<ContactMe />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
