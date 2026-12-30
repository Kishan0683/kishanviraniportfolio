import fs from "node:fs";
import path from "node:path";
import Nav from "@/components/Nav";
import ContactForm from "@/components/ContactForm";
import { CountUp, Effects, Greeting, Typewriter, Year } from "@/components/ClientBits";
import {
  about,
  education,
  experience,
  highlights,
  languages,
  profile,
  projects,
  skills,
  stats,
} from "@/data/resume";

// Show the Resume button only when the PDF exists in /public
const hasResume = fs.existsSync(path.join(process.cwd(), "public", profile.resume));

function SectionHead({ index, label, title, sub }: { index: string; label: string; title: string; sub?: string }) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow mono">
        {index} · {label}
      </p>
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}

const roles = ["Backend Developer", "Node.js Developer", "Laravel Developer", "API Engineer"];

const marquee = [
  "Node.js", "Express.js", "Laravel", "PHP", "CodeIgniter", "React.js", "Next.js", "MySQL", "PostgreSQL", "MongoDB", "Redis", "Socket.IO",
  "Agora", "AWS S3", "Firebase", "Stripe", "Razorpay", "Google Maps", "Twilio", "REST APIs",
];

const K = ({ k }: { k: string }) => <span className="c-key">&quot;{k}&quot;</span>;
const S = ({ v }: { v: string }) => <span className="c-str">&quot;{v}&quot;</span>;

const codeLines: React.ReactNode[] = [
  <span className="c-gray" key="c">{"// 200 OK · 12ms · cached via Redis"}</span>,
  "{",
  <>{"  "}<K k="name" />: <S v={profile.name} />,</>,
  <>{"  "}<K k="role" />: <S v={profile.role} />,</>,
  <>{"  "}<K k="location" />: <S v="Ahmedabad, India" />,</>,
  <>{"  "}<K k="experience" />: <span className="c-num">5</span>,</>,
  <>{"  "}<K k="stack" />: [</>,
  <>{"    "}<S v="Node.js" />, <S v="Express.js" />,</>,
  <>{"    "}<S v="Laravel" />, <S v="PHP" />,</>,
  <>{"    "}<S v="React.js" />, <S v="Next.js" />,</>,
  <>{"    "}<S v="MySQL" />, <S v="PostgreSQL" />,</>,
  <>{"    "}<S v="MongoDB" />, <S v="Redis" /></>,
  "  ],",
  <>{"  "}<K k="realtime" />: [<S v="Socket.IO" />, <S v="Agora" />],</>,
  <>{"  "}<K k="payments" />: [<S v="Stripe" />, <S v="Razorpay" />],</>,
  <>{"  "}<K k="available" />: <span className="c-bool">true</span></>,
  <>{"}"}<span className="cursor">▋</span></>,
];

export default function Home() {
  return (
    <>
      <Nav />
      <Effects />

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="grid-bg" />
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="container hero-inner">
            <div className="hero-text">
              <p className="greeting mono">
                <span className="dot" />
                <span>
                  <Greeting />
                </span>{" "}
                <span className="wave">👋</span> I&apos;m
              </p>
              <h1>{profile.name}</h1>
              <h2 className="role">
                Senior <Typewriter words={roles} />
              </h2>
              <p className="lead">
                I build scalable backend systems and RESTful APIs with <strong>Node.js</strong>,{" "}
                <strong>Express.js</strong>, <strong>Laravel</strong> and <strong>MySQL</strong>, covering real-time
                features, payments and live streaming, plus front-end work in <strong>React.js</strong> and{" "}
                <strong>Next.js</strong>.
              </p>
              <div className="hero-cta">
                <a href="#projects" className="btn btn-primary">View Projects</a>
                <a href="#contact" className="btn btn-ghost">Get in Touch</a>
                {hasResume && (
                  <a href={profile.resume} className="btn btn-ghost" download>Resume ↓</a>
                )}
              </div>
              <div className="stats">
                {stats.map((s) => (
                  <div className="stat" key={s.label}>
                    <CountUp to={s.value} />
                    <span className="plus">+</span>
                    <p>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-code">
              <div className="code-float">
                <div className="window">
                  <div className="window-bar">
                    <span /><span /><span />
                    <p className="mono">GET /api/v1/developer</p>
                  </div>
                  <pre className="mono">
                    <code>
                      {codeLines.map((line, i) => (
                        <span className="line" key={i} style={{ animationDelay: `${0.9 + i * 0.07}s` }}>
                          {line}
                        </span>
                      ))}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
          <a href="#about" className="scroll-hint" aria-label="Scroll down" />
        </section>

        {/* TECH MARQUEE */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="container">
            <SectionHead index="01" label="about" title="About Me" />
            <div className="about-grid">
              <div className="about-text reveal from-left">
                {about.map((p, i) => (
                  <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
              </div>
              <div className="about-cards reveal from-right">
                {highlights.map((h) => (
                  <div className="mini-card card spot" key={h.title}>
                    <div className="icon">{h.icon}</div>
                    <h4>{h.title}</h4>
                    <p>{h.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section alt" id="skills">
          <div className="container">
            <SectionHead index="02" label="skills" title="Technical Skills" />
            <div className="skills-grid">
              {skills.map((s) => (
                <div className={`skill-card card spot reveal${s.wide ? " wide" : ""}`} key={s.title}>
                  <h3>
                    <span className="mono accent">{s.icon}</span> {s.title}
                  </h3>
                  <div className="tags">
                    {s.items.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section" id="experience">
          <div className="container">
            <SectionHead index="03" label="experience" title="Work Experience" />
            <div className="timeline reveal">
              {experience.map((job) => (
                <div className="tl-item reveal" key={job.title}>
                  <div className={`tl-dot${job.current ? " active" : ""}`} />
                  <div className="tl-card card spot">
                    <div className="tl-top">
                      <div>
                        <h3>{job.title}</h3>
                        <p className="company">{job.company}</p>
                      </div>
                      <span className={`badge${job.current ? "" : " muted"}`}>{job.period}</span>
                    </div>
                    <ul>
                      {job.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section alt" id="projects">
          <div className="container">
            <SectionHead
              index="04"
              label="projects"
              title="Featured Projects"
              sub="Platforms I've built and contributed to across delivery, parking, healthcare, live auctions and e-commerce."
            />
            <div className="projects-grid">
              {projects.map((p) => (
                <article className="project card spot tilt reveal" key={p.name}>
                  <div className="project-head">
                    <div className="p-icon">{p.icon}</div>
                    <span className="p-tag mono">{p.tag}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p className="p-sub">{p.subtitle}</p>
                  <ul>
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="stack">
                    {p.stack.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section" id="education">
          <div className="container">
            <SectionHead index="05" label="education" title="Education & Languages" />
            <div className="edu-grid">
              {education.map((e) => (
                <div className="edu-card card spot reveal" key={e.title}>
                  <div className="edu-icon">{e.icon}</div>
                  <div>
                    <h3>{e.title}</h3>
                    <p>{e.place}</p>
                    <span className="badge muted">{e.date}</span>
                  </div>
                </div>
              ))}
              <div className="edu-card card spot reveal">
                <div className="edu-icon">🗣️</div>
                <div>
                  <h3>Languages</h3>
                  <div className="tags small">
                    {languages.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section alt" id="contact">
          <div className="container">
            <SectionHead
              index="06"
              label="contact"
              title="Let's Work Together"
              sub="Have a backend to build, an API to scale or an integration to ship? Drop me a message."
            />
            <div className="contact-grid">
              <div className="contact-info reveal from-left">
                <a className="contact-item card spot" href={`mailto:${profile.email}`}>
                  <div className="ci-icon">✉️</div>
                  <div>
                    <p className="ci-label">Email</p>
                    <p className="ci-value">{profile.email}</p>
                  </div>
                </a>
                <a className="contact-item card spot" href={`tel:${profile.phoneRaw}`}>
                  <div className="ci-icon">📞</div>
                  <div>
                    <p className="ci-label">Phone</p>
                    <p className="ci-value">{profile.phone}</p>
                  </div>
                </a>
                <a className="contact-item card spot" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <div className="ci-icon">in</div>
                  <div>
                    <p className="ci-label">LinkedIn</p>
                    <p className="ci-value">{profile.linkedinHandle}</p>
                  </div>
                </a>
                <div className="contact-item card static">
                  <div className="ci-icon">📍</div>
                  <div>
                    <p className="ci-label">Location</p>
                    <p className="ci-value">{profile.location}</p>
                  </div>
                </div>
              </div>
              <ContactForm email={profile.email} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            © <Year /> {profile.name}. Built with Next.js.
          </p>
          <div className="footer-links">
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
