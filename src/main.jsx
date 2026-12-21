import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Smartphone,
  Code2,
  Database,
  Layers3,
  Workflow,
  ExternalLink,
  Menu,
  X,
  Sparkles,
  BriefcaseBusiness,
  GraduationCap,
  ChevronRight,
} from "lucide-react";
import "./styles.css";

const linkedin = "https://www.linkedin.com/in/harish-archunan-98084a303/";
const email = "harisharchunan@gmail.com";

const skills = [
  { title: "Frontend", items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap"] },
  { title: "Mobile", items: ["React Native", "Android app development", "Responsive UI", "Device integration"] },
  { title: "State & Forms", items: ["Redux", "Context API", "Formik", "Yup"] },
  { title: "Backend integration", items: ["REST APIs", "Frappe ERP API", "MySQL", "Stored procedures"] },
  { title: "Tools & Testing", items: ["Git", "Android Studio", "Playwright", "Postman"] },
];

const projects = [
  {
    number: "01",
    name: "College ERP Platform",
    type: "Web application · Education",
    description:
      "Worked on ERP workflows and interfaces that support day-to-day academic and administrative operations, connecting React screens with backend APIs.",
    tags: ["React.js", "REST APIs", "Frappe", "MySQL"],
    icon: Layers3,
  },
  {
    number: "02",
    name: "Academic Analytics Dashboard",
    type: "Dashboard · Data visualization",
    description:
      "Built and enhanced dashboard experiences for academic performance, including filters for school, department, semester, section and test, with navigation to student details.",
    tags: ["React.js", "Redux", "API integration", "Bootstrap"],
    icon: Workflow,
  },
  {
    number: "03",
    name: "Inventory & Product Management",
    type: "ERP module · Operations",
    description:
      "Worked on product image gallery and inventory form workflows, including image upload handling, validation and purchase-order related screens.",
    tags: ["React.js", "Formik", "Yup", "File upload"],
    icon: Database,
  },
  {
    number: "04",
    name: "Faculty Mobile Application",
    type: "Mobile application · Education",
    description:
      "Worked on a React Native faculty app, integrating app screens with APIs and troubleshooting Android build and native dependency issues.",
    tags: ["React Native", "Android", "REST APIs", "Native modules"],
    icon: Smartphone,
  },
  {
    number: "05",
    name: "Attendance & Grievance Workflows",
    type: "ERP module · Administration",
    description:
      "Contributed to attendance and grievance-related screens, covering status-based workflows, filters, attachments and file previews.",
    tags: ["React.js", "Forms", "API integration", "UI workflows"],
    icon: BriefcaseBusiness,
  },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">H</span>
          <span>
            HARISH<span className="brand-dot">.</span>
          </span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["About", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a className="nav-cta" href={linkedin} target="_blank" rel="noreferrer" onClick={closeMenu}>
            Let's connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> AVAILABLE FOR THE NEXT OPPORTUNITY
            </div>
            <h1>
              Building digital
              <br />
              <span className="gradient-text">experiences</span> that
              <br />
              make an impact.
            </h1>
            <p className="hero-lead">
              Hey, I'm <strong>Harish Archunan</strong> — a React.js &amp; React Native Developer with{" "}
              <strong>2 years of experience</strong> creating web and mobile experiences for real-world business
              workflows.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button button-ghost" href={linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <Code2 size={15} /> Web development
              </span>
              <span>
                <Smartphone size={15} /> Mobile development
              </span>
              <span>
                <Sparkles size={15} /> Problem solving
              </span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Developer profile graphic">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="visual-glow" />
            <div className="code-card">
              <div className="code-card-top">
                <span />
                <span />
                <span />
                <small>developer.js</small>
              </div>
              <div className="code-lines">
                <p>
                  <i>01</i> <b>const</b> developer = {"{"}
                </p>
                <p>
                  <i>02</i> &nbsp; name: <em>'Harish'</em>,
                </p>
                <p>
                  <i>03</i> &nbsp; focus: <em>'React'</em>,
                </p>
                <p>
                  <i>04</i> &nbsp; platform: [
                </p>
                <p>
                  <i>05</i> &nbsp;&nbsp; <em>'Web'</em>, <em>'Mobile'</em>
                </p>
                <p>
                  <i>06</i> &nbsp; ],
                </p>
                <p>
                  <i>07</i> &nbsp; experience: <strong>2</strong>
                </p>
                <p>
                  <i>08</i> {"}"}
                </p>
                <p>
                  <i>09</i> <b className="code-purple">build</b>(<em>something great</em>);
                  <span className="cursor">▍</span>
                </p>
              </div>
            </div>
            <div className="float-chip chip-react">
              <span className="react-symbol">⚛</span> React.js
            </div>
            <div className="float-chip chip-native">
              <Smartphone size={16} /> React Native
            </div>
            <div className="visual-caption">
              <span className="caption-line" /> FROM IDEA TO INTERFACE
            </div>
          </div>
          <a className="scroll-hint" href="#about">
            <span /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="about-grid">
            <div>
              <h2>
                Curious mind.
                <br />
                <span className="muted-heading">Practical builder.</span>
              </h2>
            </div>
            <div className="about-copy">
              <p className="large-copy">I turn requirements into useful, intuitive and maintainable applications.</p>
              <p>
                Over the past two years, I've worked with React.js and React Native on education ERP workflows and
                mobile application experiences. My work includes building interfaces, integrating APIs, handling forms
                and validation, working with application state, and investigating issues across web and Android
                environments.
              </p>
              <p>
                I enjoy understanding how a feature works end to end — from the user scenario and interface to the API
                response and data behind it.
              </p>
              <div className="about-facts">
                <div>
                  <strong>
                    02<span>+</span>
                  </strong>
                  <small>Years of experience</small>
                </div>
                <div>
                  <strong>
                    Web<span>+</span>
                  </strong>
                  <small>Mobile development</small>
                </div>
                <div>
                  <strong>ERP</strong>
                  <small>Real-world workflows</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / TOOLKIT</div>
              <h2>
                Skills I work with<span className="accent">.</span>
              </h2>
            </div>
            <p>A practical toolkit for building, connecting and improving applications.</p>
          </div>
          <div className="skill-grid">
            {skills.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-head">
                  <span className="skill-index">0{index + 1}</span>
                  <span className="skill-line" />
                </div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <div className="section-heading">
            <div>
              <div className="section-kicker">03 / SELECTED EXPERIENCE</div>
              <h2>
                Work &amp; projects<span className="accent">.</span>
              </h2>
            </div>
            <p>Examples of the product areas and workflows I've contributed to.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article className="project-row" key={project.number}>
                  <span className="project-number">{project.number}</span>
                  <div className="project-icon">
                    <Icon size={23} />
                  </div>
                  <div className="project-main">
                    <div className="project-type">{project.type}</div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                  <span className="project-arrow">
                    <ChevronRight size={20} />
                  </span>
                </article>
              );
            })}
          </div>
          <p className="project-note">
            Project descriptions summarize areas of contribution. Specific client names, metrics and confidential
            details are intentionally not included.
          </p>
        </section>

        <section className="approach section-wrap section-block">
          <div className="section-kicker">04 / HOW I WORK</div>
          <h2>
            Good software is built
            <br />
            <span className="muted-heading">one thoughtful step at a time.</span>
          </h2>
          <div className="approach-grid">
            <div>
              <span>01</span>
              <h3>Understand</h3>
              <p>Clarify the user scenario, requirements and expected behaviour before jumping into code.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Build</h3>
              <p>Create reusable UI, connect APIs and handle loading, validation and edge cases.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Improve</h3>
              <p>Test the workflow, debug issues and refine the experience for reliability and usability.</p>
            </div>
          </div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <div className="contact-panel">
            <div className="section-kicker">05 / GET IN TOUCH</div>
            <h2>
              Have a project
              <br />
              in <span className="gradient-text">mind?</span>
            </h2>
            <p>
              I'm interested in connecting with teams building thoughtful web and mobile products. Let's talk about how
              I can contribute.
            </p>
            <a className="button button-primary" href={linkedin} target="_blank" rel="noreferrer">
              Connect on LinkedIn <ArrowUpRight size={17} />
            </a>
            <div className="contact-links">
              <a href={linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn <ExternalLink size={13} />
              </a>
              <a href={`mailto:${email}`}>
                <Mail size={17} /> <span>{email}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">H</span>
          <span>
            HARISH<span className="brand-dot">.</span>
          </span>
        </a>
        <span>Designed &amp; built with care.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
