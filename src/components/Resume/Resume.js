"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { motion } from "motion/react";
import getTransitions from "@/utils/transitions";
import routingPaths from "@/utils/constants/routingConstants";
import { RESUME } from "@/utils/constants/siteConstants";
import Routing from "../Routing/Routing";
import Footer from "../Footer/Footer";
import "./Resume.css";

function Resume() {
  // Access theme from store
  const theme = useSelector((state) => state.themeSlice.theme);

  return (
    <div className="d-flex flex-column justify-content-start align-items-start resume-div pt-2">
      <motion.h1 className="resume-h1 mb-4" {...getTransitions(1)}>
        Resumé.
      </motion.h1>

      <motion.p className={`resume-p ${theme ? "" : "dark"} mb-4`} {...getTransitions(1.3)}>
        Reach out to me via my&nbsp;
        {/* Navigates to Contact Page */}
        <Link href={routingPaths.contact}>Contact Page</Link>
        &nbsp;and&nbsp;
        {/* Opens the Resume in a new tab */}
        <a href={RESUME.viewUrl} target="_blank" rel="noopener noreferrer">
          view
        </a>
        &nbsp;or&nbsp;
        {/* Downloads the Resume */}
        <a href={RESUME.pdf} download={RESUME.downloadName}>
          download
        </a>
        &nbsp;my resume.
      </motion.p>

      {/* Renders Resume Preview (links to the full PDF) */}
      <a href={RESUME.pdf} target="_blank" rel="noopener noreferrer" className="resume-img-link w-100" aria-label="Open resume PDF">
        <motion.img
          alt="Syed Jiavuddin's resume"
          className={`resume-img ${theme ? "" : "dark"} mb-4`}
          src={RESUME.preview}
          {...getTransitions(1.6)}
        />
      </a>

      {/* Renders Routing Element */}
      <Routing />

      {/* Renders Footer */}
      <Footer cond={true} />

      {/* Maintains Spacing below the screen (tablet and desktop) */}
      <div className="resume-space-div d-none d-md-block"></div>
    </div>
  );
}

export default Resume;
