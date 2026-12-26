import React from "react";
// import Peerlist from "../public/Peerlist.svg";
const github_username = "rohansx";
// const discord_usertag = ''
// const discord_userid = ''
const email = "hello@rohan.sh";

// Repos fetched from GitHub: the terminal's project list and the home page's live star counts
const projects = [
  "rohansx/workz",
  "rohansx/cloakpipe",
  "rohansx/ctxgraph",
  "rohansx/wardn",
  "rohansx/leadecho",
];

const links = [
  {
    name: "GitHub",
    icon: "fab fa-fw fa-github",
    link: "https://github.com/rohansx",
    description: "My profile on GitHub",
  },
  {
    name: "Linkedin",
    icon: "fab fa-fw fa-linkedin",
    link: "https://linkedin.com/in/rohansx",
    description: "My profile on Linkedin",
  },
  {
    name: "Website",
    icon: "fas fa-fw fa-coffee",
    link: "https://rohan.sh",
    description: "Personal website",
  },
  {
    name: "Twitter",
    icon: "fab fa-fw fa-twitter",
    link: "https://x.com/rohansxd",
    description: "My profile on Twitter",
  },
  {
    name: "Peerlist",
    icon: "fab fa-fw fa-user",
    link: "https://peerlist.io/rohansx",
    description: "My profile on Peerlist",
  },
  {
    name: "E-mail",
    icon: "fas fa-fw fa-envelope",
    link: `mailto:${email}`,
    description: "Lets get in touch!",
  },
];

const info = (
  <>
    <p>hi, i'm rohan. i build things to find out if they're worth building.</p>
    <p>
      right now: <span className="highlighted">ai builder II</span> at utkrusht
      ai, and chief figuring-out officer at{" "}
      <span className="highlighted">cloakpipe</span>.
    </p>
    <p>
      mostly <span className="highlighted">voice ai</span>,{" "}
      <span className="highlighted">agent infrastructure</span> and{" "}
      <span className="highlighted">open-source developer tools</span>.
    </p>
  </>
);

const resume = {
  // link: "https://rohan.sh/resume",
  link: "https://dub.sh/rohan-cv",
  description: "My resume",
};

export {
  github_username,
  //   discord_usertag,
  //   discord_userid,
  email,
  projects,
  links,
  resume,
  info,
};
