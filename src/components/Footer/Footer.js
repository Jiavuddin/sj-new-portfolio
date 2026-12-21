'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import getTransitions from '@/utils/transitions';
import routingPaths from '@/utils/constants/routingConstants';
import { SOCIAL_LINKS } from '@/utils/constants/siteConstants';
import './Footer.css';

// LeetCode brand icon (CoreUI Icons "cib-leetcode", CC BY 4.0)
function LeetcodeIcon({ className }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="m21.469 23.907-3.595 3.473c-.624.625-1.484.885-2.432.885s-1.807-.26-2.432-.885l-5.776-5.812c-.62-.625-.937-1.537-.937-2.485 0-.952.317-1.812.937-2.432l5.76-5.844c.62-.619 1.5-.859 2.448-.859s1.808.26 2.432.885l3.595 3.473c.687.688 1.823.663 2.536-.052.708-.713.735-1.848.047-2.536l-3.473-3.511a6.8 6.8 0 0 0-3.261-1.787l3.287-3.333c.688-.687.667-1.823-.047-2.536s-1.849-.735-2.536-.052L4.553 13.968c-1.307 1.312-1.989 3.113-1.989 5.113 0 1.996.683 3.86 1.989 5.168l5.797 5.812c1.307 1.307 3.115 1.937 5.115 1.937 1.995 0 3.801-.683 5.109-1.989l3.479-3.521c.688-.683.661-1.817-.052-2.531s-1.849-.74-2.531-.052zm6.28-6.558H14.218c-.932 0-1.692.801-1.692 1.791 0 .991.76 1.797 1.692 1.797h13.531c.933 0 1.693-.807 1.693-1.797s-.76-1.791-1.693-1.791" />
    </svg>
  );
}

// External profile link (opens in a new tab without exposing this page)
function ExternalLink({ href, label, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {children}
    </a>
  );
}

function Footer({ cond }) {
  return (
    <footer className={cond ? "footer-medium-div" : "footer-div"}>
      {/* Renders Linkedin Icon */}
      <ExternalLink href={SOCIAL_LINKS.linkedin} label="LinkedIn">
        <motion.i className="fa-brands fa-linkedin-in" aria-hidden="true" {...getTransitions(2.2)}></motion.i>
      </ExternalLink>

      {/* Renders Github Icon */}
      <ExternalLink href={SOCIAL_LINKS.github} label="GitHub">
        <motion.i className="fa-brands fa-github" aria-hidden="true" {...getTransitions(2.2)}></motion.i>
      </ExternalLink>

      {/* Renders Leetcode Icon */}
      <ExternalLink href={SOCIAL_LINKS.leetcode} label="LeetCode">
        <motion.span {...getTransitions(2.2)}>
          <LeetcodeIcon className={cond ? "footer-medium-svg" : "footer-svg"} />
        </motion.span>
      </ExternalLink>

      {/* Renders Gitlab Icon */}
      <ExternalLink href={SOCIAL_LINKS.gitlab} label="GitLab">
        <motion.i className="fa-brands fa-gitlab" aria-hidden="true" {...getTransitions(2.2)}></motion.i>
      </ExternalLink>

      {/* Renders Youtube Icon */}
      <ExternalLink href={SOCIAL_LINKS.youtube} label="YouTube">
        <motion.i className="fa-brands fa-youtube" aria-hidden="true" {...getTransitions(2.2)}></motion.i>
      </ExternalLink>

      {/* Renders Resume Icon */}
      <Link href={routingPaths.resume} aria-label="Resume">
        <motion.i className="fa-regular fa-file" aria-hidden="true" {...getTransitions(2.2)}></motion.i>
      </Link>
    </footer>
  );
}

export default Footer;
