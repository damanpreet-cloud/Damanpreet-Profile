import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Check,
  Cloud, Code2, Fingerprint, Github, Home, LifeBuoy, Linkedin, Mail, Network, ShieldCheck,
  Terminal, Workflow, Zap, ChevronDown
} from "lucide-react";
import SimulationLab from "./components/SimulationLab.jsx";
import { expertise, experience, projects, repos, recommendations, education, certifications, learningCredentials, architectureTraining, languages, highlights } from "./data.js";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

function SectionTitle({ eyebrow, title, accent, description }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title} <span className="gradient-text">{accent}</span></h2>{description && <p className="section-intro">{description}</p>}</div></div>;
}


function Ticker() {
  const items = [...highlights, ...highlights];
  return (
    <div className="ticker" role="region" aria-label="Highlights for recruiters">
      <div className="ticker-label"><span className="ticker-pulse" />HIGHLIGHTS</div>
      <div className="ticker-window">
        <div className="ticker-track">
          {items.map((h, i) => (
            <a className="ticker-item" key={i} href={h.href} aria-hidden={i >= highlights.length ? "true" : undefined} tabIndex={i >= highlights.length ? -1 : undefined}>
              <b>{h.tag}</b><span>{h.text}</span><i aria-hidden="true">◆</i>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecommendationCard({ r, hidden, onToggle }) {
  const [open, setOpen] = useState(false);
  const toggle = () => { setOpen((v) => !v); onToggle(!open); };
  return (
    <figure className={open ? "quote-card open" : "quote-card"} aria-hidden={hidden ? "true" : undefined}>
      <blockquote>{r.text}</blockquote>
      <button type="button" className="quote-more" onClick={toggle} tabIndex={hidden ? -1 : 0}>{open ? "Show less" : "Read full recommendation"}<ChevronDown size={13} /></button>
      <figcaption><strong>{r.name}</strong><span>{r.role}</span></figcaption>
    </figure>
  );
}

function RecommendationsCarousel() {
  const ref = useRef(null);
  const paused = useRef(false);
  const expanded = useRef(0);
  const resumeTimer = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf; let last = performance.now(); let pos = el.scrollLeft;
    const speed = 38; // pixels per second
    const tick = (now) => {
      const dt = Math.min(now - last, 64) / 1000; last = now;
      const half = el.scrollWidth / 2;
      if (!paused.current && expanded.current === 0 && half > el.clientWidth) {
        pos += speed * dt;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const hold = () => { paused.current = true; clearTimeout(resumeTimer.current); };
  const release = (delay = 1800) => { clearTimeout(resumeTimer.current); resumeTimer.current = setTimeout(() => { paused.current = false; }, delay); };
  const onScroll = () => {
    const el = ref.current; if (!el) return;
    const half = el.scrollWidth / 2;
    if (el.scrollLeft >= half) el.scrollLeft -= half;
    else if (el.scrollLeft <= 0 && paused.current) el.scrollLeft += half;
  };
  const onToggle = (isOpen) => { expanded.current += isOpen ? 1 : -1; };
  const list = [...recommendations, ...recommendations];

  return (
    <div className="quote-carousel" ref={ref} onMouseEnter={hold} onMouseLeave={() => release(400)} onTouchStart={hold} onTouchEnd={() => release(2200)} onFocus={hold} onBlur={() => release(400)} onScroll={onScroll} tabIndex={0} aria-label="Colleague recommendations, scrolling automatically. Hover, touch or focus to pause.">
      {list.map((r, i) => <RecommendationCard key={i} r={r} hidden={i >= recommendations.length} onToggle={onToggle} />)}
    </div>
  );
}

const tabs = [
  { id: "home", label: "Home", Icon: Home },
  { id: "experience", label: "Experience", Icon: BriefcaseBusiness },
  { id: "projects", label: "Projects", Icon: Code2 },
  { id: "simulator", label: "Lab", Icon: Terminal },
  { id: "contact", label: "Contact", Icon: Mail }
];

function TabBar() {
  const [active, setActive] = useState("home");
  const [seenLab, setSeenLab] = useState(false);
  useEffect(() => { if (active === "simulator") setSeenLab(true); }, [active]);
  useEffect(() => {
    const ids = ["home", "about", "expertise", "experience", "projects", "repos", "simulator", "references", "education", "contact"];
    const map = { about: "home", expertise: "experience", repos: "projects", references: "contact", education: "contact" };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { const id = e.target.id; setActive(map[id] || id); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const n = document.getElementById(id); if (n) obs.observe(n); });
    return () => obs.disconnect();
  }, []);
  return (
    <nav className="tab-bar" aria-label="Primary">
      {tabs.map(({ id, label, Icon }) => (
        <a key={id} href={`#${id}`} className={active === id ? "tab active" : "tab"} aria-current={active === id ? "true" : undefined}>
          <Icon size={20} strokeWidth={active === id ? 2.4 : 1.9} /><span>{label}</span>{id === "simulator" && !seenLab && <i className="tab-ping" aria-hidden="true" />}
        </a>
      ))}
    </nav>
  );
}

function CaseStudy({ items }) {
  return (
    <dl className="case-grid">
      {items.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.text}</dd></div>)}
    </dl>
  );
}

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={open ? "project-card open" : "project-card"}>
      <div className="project-top"><span>{project.number} / WORK EXPERIENCE</span><ArrowUpRight size={17} /></div>
      <span className="project-category">{project.category}</span>
      <h3>{project.title}</h3><p>{project.summary}</p>
      <div className="project-outcome"><Check size={15} /><span>{project.outcome}</span></div>
      {project.caseStudy && (
        <>
          <button type="button" className="case-toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>{open ? "Hide case study" : "Read the case study"}<ChevronDown size={14} /></button>
          {open && <CaseStudy items={project.caseStudy} />}
        </>
      )}
      {project.repo && <a className="repo-link" href={`https://github.com/damanpreet-cloud/${project.repo}`} target="_blank" rel="noreferrer"><Github size={14} /> Reference implementation: {project.repo} <ArrowUpRight size={13} /></a>}
      <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
    </article>
  );
}

function CredentialGroup({ title, note, items }) {
  if (!items.length) return null;
  return (
    <div className="cred-group">
      <h3>{title}</h3>
      {note && <p className="cred-note">{note}</p>}
      <ul className="edu-list">
        {items.map((e) => <li key={e.title}><div><strong>{e.title}</strong><span>{e.detail}</span>{e.url && <a className="cred-verify" href={e.url} target="_blank" rel="noreferrer">Verify on Credly <ArrowUpRight size={12} /></a>}</div><small>{e.year}</small></li>)}
      </ul>
    </div>
  );
}

function openSim(id) {
  window.dispatchEvent(new CustomEvent("open-sim", { detail: id }));
  document.getElementById("simulator")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function App() {
  const nav = ["About", "Expertise", "Experience", "Projects", "Repos", "Simulator", "Contact"];

  return (
    <div className="app-shell">
      <Ticker />
      <header className="site-header">
        <a href="#home" className="brand"><span className="brand-mark">DS</span><span>DAMANPREET<span className="brand-dot">.</span></span></a>
        <a className="header-connect" href="#contact">Connect <ArrowUpRight size={13} /></a>
        <nav className="nav-links">
          {nav.map((item) => item === "Simulator"
            ? <a key={item} className="nav-sim" href="#simulator"><span className="nav-sim-dot" />Simulations<em>NEW</em></a>
            : <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
          <a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-grid">
            <motion.div className="hero-copy" initial="hidden" animate="visible" variants={fadeUp}>
              <div className="availability"><span className="availability-dot" /> OPEN TO CLOUD ENGINEERING, PLATFORM ENGINEERING, DEVOPS & SOLUTIONS ARCHITECTURE ROLES</div>
              <p className="hero-kicker">HELLO, I'M</p>
              <h1>Damanpreet<br /><span className="gradient-text">Singh Chadha.</span></h1>
              <h2> AWS Solutions Architect <span className="hero-separator">|</span> Senior Cloud & Platform Engineer </h2>
              <p className="hero-description">I design, engineer and operate secure, reliable and cost-conscious cloud platforms across AWS, Azure and hybrid infrastructure. My background combines hands-on platform engineering, DevOps, SRE practices, cloud security, enterprise networking and solution architecture.</p>
              <div className="hero-actions">
                <a className="button button-primary button-pulse" href="#simulator"><Terminal size={16} /> Try the Simulation Lab</a>
                <a className="button button-outline" href="https://www.linkedin.com/in/damanpreet-singh-chadha/" target="_blank" rel="noreferrer"><Linkedin size={16} /> View LinkedIn</a>
                <a className="button button-outline" href="#projects">Explore Technical Projects <ArrowRight size={16} /></a>
              </div>
              <div className="hero-proof">
                <div><strong>20+</strong><span>Years in IT</span></div>
                <i />
                <div><strong>4+</strong><span>Years AWS in Canada</span></div>
                <i />
                <div><strong>30+</strong><span>Engineers supported</span></div>
              </div>
              <p className="hero-cert"><Award size={14} /> AWS Certified Solutions Architect – Professional</p>
            </motion.div>
            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="hero-glow" />
              <div className="profile-monogram">DS<span>.</span></div>
              <div className="floating-card card-aws"><Cloud size={17} /><span>AWS Cloud</span><b>●</b></div>
              <div className="floating-card card-terraform"><Code2 size={17} /><span>Terraform IaC</span><b>●</b></div>
              <div className="floating-card card-k8s"><Workflow size={17} /><span>Kubernetes</span><b>●</b></div>
              <div className="visual-caption"><span className="live-dot" /> ENGINEERING • ARCHITECTURE • OPERATIONS</div>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="section-wrap sim-teaser-wrap" aria-label="Simulation Lab preview">
          <div className="sim-teaser">
            <div className="sim-teaser-copy">
              <span className="sim-teaser-kicker"><span className="live-dot" /> INTERACTIVE · RUNS IN YOUR BROWSER</span>
              <h3>Don't just read the resume. <span className="gradient-text">Run it.</span></h3>
              <p>Interactive browser-based demonstrations based on representative cloud, platform, security and identity scenarios. These are conceptual simulations, not live connections to AWS or Azure environments.</p>
              <p className="sim-teaser-prompt"><span>$</span> run simulation --security<i className="cursor" /></p>
            </div>
            <div className="sim-teaser-actions">
              {[["vuln", "Vulnerability triage"], ["alert", "Alert investigation"], ["edge", "WAF & Network Firewall"], ["kms", "KMS & secrets"], ["aks", "Azure AKS access"], ["terraform", "Terraform lifecycle"]].map(([id, label]) => (
                <button key={id} className="sim-chip" onClick={() => openSim(id)}>{label}<ArrowRight size={13} /></button>
              ))}
              <a className="button button-primary button-pulse" href="#simulator"><Terminal size={16} /> Open the Simulation Lab</a>
            </div>
          </div>
        </section>

        
<section className="section section-wrap about-executive-section" id="about">
  <SectionTitle
    eyebrow="01 / ABOUT"
    title="Engineering depth."
    accent="Architecture that delivers."
    description="I connect enterprise infrastructure experience with hands-on cloud and platform engineering to build environments teams can trust in production."
  />

  <div className="about-executive-grid">
    <div className="about-executive-main">
      <div className="about-positioning">
        <span className="about-overline">CLOUD · PLATFORM · SECURITY · OPERATIONS</span>
        <h3>Secure, resilient cloud foundations.<br /><span className="gradient-text">Built for real-world operations.</span></h3>
        <p>
          I’m an IT infrastructure and cloud architecture professional with <strong>20+ years of experience</strong>, including 4+ years of hands-on AWS cloud engineering in Canada. I bring together enterprise networking, systems, infrastructure leadership and public-cloud engineering—with an AWS Certified Solutions Architect – Professional credential.
        </p>
      </div>

      <div className="about-full-story">
        <p>
          I am an IT Infrastructure and Cloud Architecture professional with <strong>20+ years of experience</strong> across enterprise networking, systems administration, infrastructure management, hybrid environments, and public cloud, including 4+ years of hands-on AWS cloud engineering experience in Canada.
        </p>
        <p>
          I am an AWS Certified Solutions Architect - Professional. My official Numeris title was Network and System Administrator, while my functional responsibilities extended across AWS Cloud Architecture, Senior Cloud and Platform Engineering, infrastructure automation, security, and production operations.
        </p>
        <p>
          My career has progressed from network engineering and Linux systems administration through infrastructure leadership to cloud architecture. That breadth helps me connect architectural decisions to the realities of security, operations, reliability, and cost.
        </p>
        <p>
          My work usually sits where cloud architecture meets day-to-day engineering operations: building AWS environments, strengthening governance, and keeping Kubernetes platforms and infrastructure-as-code implementations reliable. I enjoy working closely with engineering teams because good architecture should solve real problems, simplify operations, and make delivery easier.
        </p>
        <p>
          My recent work has focused on AWS foundations, multi-account governance, private Kubernetes platforms, hybrid connectivity, and infrastructure automation. I developed reusable Terraform modules, managed remote state using S3 and DynamoDB locking, and implemented GitHub Actions pipeline checks covering formatting, validation, planning, and security scanning. I also implemented OIDC-based AWS authentication across 30+ repositories, replacing long-lived credentials with short-lived credentials and least-privilege IAM roles.
        </p>
        <p>
          I have supported production EKS and ECS environments using Kubernetes, Docker, Argo CD, GitOps, and autoscaling, alongside Azure AKS and Microsoft Entra ID integrations. My experience includes troubleshooting production Kubernetes issues using kubectl, reviewing infrastructure designs, recommending architectural changes, and implementing business-approved solutions for platforms supporting five engineering teams and 30+ engineers.
        </p>
        <p>
          Security is part of how I build and operate platforms. I work with security teams on vulnerability management, patching, and remediation, using IAM, KMS, Secrets Manager, Security Hub, GuardDuty, Inspector, CloudTrail, and Athena for security posture reviews and investigations, alongside findings from Wiz and Darktrace.
        </p>
        <p>
          For monitoring, observability, and incident triage, I have hands-on experience with Prometheus, Grafana, Splunk, Datadog, and Amazon CloudWatch. My infrastructure and networking background also includes AWS VPC, Transit Gateway, Direct Connect, VPN, Route 53, Palo Alto, Cisco networking, Linux, Windows, and hybrid connectivity.
        </p>
        <p>
          I have also led people and infrastructure teams. I managed an 11–20 person IT team with direct reports and DevOps responsibilities. Today, I continue to mentor engineers through Terraform code reviews, architecture discussions, bi-weekly AWS knowledge-sharing sessions, and technical documentation.
        </p>
        <p>
          Throughout my career, I have combined hands-on engineering with broader infrastructure and management experience. I understand what it takes to design, implement, secure, support, and continuously improve production environments. I believe in practical architecture, clear technical ownership, and building platforms that engineering teams can confidently operate, maintain, and scale.
        </p>
      </div>

      <div className="about-executive-cta">
        <div>
          <strong>Have a platform, cloud or reliability challenge?</strong>
          <span>Let’s discuss the architecture, trade-offs and practical path forward.</span>
        </div>
        <a className="button button-primary" href="https://www.linkedin.com/in/damanpreet-singh-chadha/" target="_blank" rel="noreferrer">
          Start a conversation <ArrowUpRight size={15} />
        </a>
      </div>
    </div>

    <aside className="about-executive-aside" aria-label="Career impact at a glance">
      <div className="about-impact-heading"><span className="live-dot" /> IMPACT AT A GLANCE</div>
      <div className="about-impact-card">
        <span>CAREER EXPERIENCE</span>
        <strong>20<span>+</span></strong>
        <small>Years across IT and infrastructure</small>
      </div>
      <div className="about-impact-card">
        <span>ENGINEERING ENABLEMENT</span>
        <strong>30<span>+</span></strong>
        <small>Engineers supported across five teams</small>
      </div>
      <div className="about-impact-card">
        <span>OPTIMIZATION CONTRIBUTION</span>
        <strong>$100K</strong>
        <small>Contributed cumulative savings—not annual</small>
      </div>
      <div className="about-aside-footnote">
        <Award size={16} />
        <span>AWS Certified Solutions Architect – Professional</span>
      </div>
    </aside>
  </div>
</section>

        <section className="section section-wrap" id="expertise">
          <SectionTitle eyebrow="02 / TECHNICAL EXPERTISE" title="The platforms behind" accent="the architecture." description="A practical mix of cloud engineering, enterprise infrastructure, automation and security." />
          <div className="expertise-grid">
            {expertise.map((group, index) => {
              const Icon = [Cloud, Network, Code2, ShieldCheck, Fingerprint, LifeBuoy][index];
              return <motion.div className="expertise-card" key={group.group} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="expertise-icon"><Icon size={21} /></div><h3>{group.group}</h3>
                <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </motion.div>;
            })}
          </div>
        </section>

        <section className="section section-wrap" id="experience">
          <SectionTitle eyebrow="03 / CAREER JOURNEY" title="Built through" accent="hands-on experience." description="A progression from connectivity and systems to enterprise infrastructure leadership and cloud architecture." />
          <div className="timeline">
            {experience.map((item, index) => <motion.div className="timeline-item" key={item.company + item.role} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
              <div className="timeline-content"><span className="timeline-company">{item.company}</span><h3>{item.role}</h3>{item.dates && <span className="timeline-dates">{item.dates}</span>}{item.scope && <span className="timeline-scope"><strong>{item.scope}</strong></span>}<p>{item.detail}</p>{item.bullets && <ul className="timeline-bullets">{item.bullets.map((b) => <li key={b.label}><strong>{b.label}.</strong> {b.text}</li>)}</ul>}{item.link && <a className="repo-link timeline-link" href={item.link} target="_blank" rel="noreferrer"><Linkedin size={14} /> View on LinkedIn <ArrowUpRight size={13} /></a>}</div>
            </motion.div>)}
          </div>
        </section>

        <section className="section section-wrap" id="projects">
          <SectionTitle eyebrow="04 / SELECTED WORK" title="Practical architecture." accent="Real-world outcomes." description="Representative initiatives from cloud infrastructure, platform engineering, security and modernization work." />
          <div className="project-grid">
            {projects.map((project) => <ProjectCard project={project} key={project.number} />)}
          </div>
          <p className="content-note">Each project card describes work I did or supported in my roles. Linked repositories are my own separate reference implementations, built with placeholder names and not copies of any employer’s environment. The Simulation Lab below is a conceptual demonstration.</p>
        </section>

        <section className="section section-wrap" id="repos">
          <SectionTitle eyebrow="05 / REFERENCE IMPLEMENTATIONS" title="Code you can" accent="read and run." description="Built with placeholder names and account IDs. They show how I approach landing zones, keyless CI/CD, reusable modules, Azure AKS and identity, cost, resilience and AI agent safety." />
          <div className="repo-grid">
            {repos.map((repo) => <a className="repo-card" key={repo.name} href={`https://github.com/damanpreet-cloud/${repo.name}`} target="_blank" rel="noreferrer">
              <div className="repo-top"><Github size={16} /><span>{repo.name}</span><ArrowUpRight size={15} /></div>
              <span className="repo-badge">{repo.personal ? "PERSONAL PROJECT" : "REFERENCE IMPLEMENTATION"}</span>
              <p>{repo.summary}</p>
              <div className="tag-list">{repo.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </a>)}
          </div>
        </section>

        <section className="section section-wrap architecture-band">
          <div><span className="eyebrow">ARCHITECTURE PRINCIPLES</span><h2>Design for the day<br />after go-live.</h2><p>Resilience is not just a diagram. Good architecture also considers failure modes, access boundaries, recovery objectives, observability, operational ownership and cost over time.</p></div>
          <div className="principle-list">
            {["Security and least privilege by design", "Resilience aligned to business RTO / RPO", "Repeatable infrastructure through IaC", "Operational visibility and recoverability", "Cost transparency and lifecycle management"].map((item, i) => <div key={item}><span>0{i + 1}</span><strong>{item}</strong><Check size={16} /></div>)}
          </div>
        </section>

        <SimulationLab />

        <section className="section section-wrap" id="references">
          <SectionTitle eyebrow="06 / REFERENCES" title="What colleagues" accent="say." description="LinkedIn recommendations from people I worked with at Numeris." />
          <RecommendationsCarousel />
        </section>

        <section className="section section-wrap" id="education">
          <SectionTitle eyebrow="07 / EDUCATION" title="Education &" accent="credentials." description="Degrees, passed certification exams, learning credentials and training are listed separately." />
          <CredentialGroup title="Education" items={education} />
          <CredentialGroup title="Professional certifications" note="Examinations successfully passed." items={certifications} />
          <CredentialGroup title="Cloud learning credentials" note="AWS and Google Cloud training badges. These are not certification exams." items={learningCredentials} />
          <CredentialGroup title="Architecture training" note="Training completed, not a certification." items={architectureTraining} />
          <CredentialGroup title="Languages" items={languages} />
        </section>

        <section className="section section-wrap contact-section" id="contact">
          <div className="contact-panel">
            <span className="eyebrow">LET'S CONNECT</span>
            <h2>Have a cloud challenge<br /><span className="gradient-text">worth solving?</span></h2>
            <p>I'm exploring opportunities across Ontario in Senior Cloud Engineering, Cloud Platform Engineering, Senior DevOps and AWS Solutions Architecture.</p>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:only.daman@gmail.com"><Mail size={16} /> Email me</a>
              <a className="button button-outline" href="https://www.linkedin.com/in/damanpreet-singh-chadha/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a>
              <a className="button button-outline" href="https://github.com/damanpreet-cloud" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>
            </div>
            <small className="contact-edit-note">only.daman@gmail.com · Kitchener, Ontario, Canada · Canadian citizen</small>
          </div>
        </section>
      </main>
      <TabBar />
      <footer className="site-footer section-wrap"><a href="#home" className="brand"><span className="brand-mark">DS</span><span>DAMANPREET<span className="brand-dot">.</span></span></a><span>Kitchener, Ontario, Canada · Cloud, Security &amp; Enterprise Infrastructure</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
