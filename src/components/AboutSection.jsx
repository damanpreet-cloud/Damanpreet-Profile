import { useEffect, useId, useRef, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Layers3,
  Network,
  ShieldCheck,
  Users,
  Workflow,
  X,
} from "lucide-react";
import "./AboutSection.css";

const expertise = [
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description:
      "AWS foundations, multi-account governance, VPC, Transit Gateway and hybrid connectivity.",
  },
  {
    icon: Layers3,
    title: "Platform Engineering",
    description:
      "Kubernetes, EKS, ECS, Docker, Argo CD, GitOps and autoscaling.",
  },
  {
    icon: Workflow,
    title: "Infrastructure Automation",
    description:
      "Terraform modules, remote state, GitHub Actions, CI/CD and OIDC-based authentication.",
  },
  {
    icon: ShieldCheck,
    title: "Cloud Security",
    description:
      "IAM, KMS, Secrets Manager, GuardDuty, Security Hub and vulnerability remediation.",
  },
  {
    icon: Activity,
    title: "Observability & Reliability",
    description:
      "Prometheus, Grafana, Splunk, Datadog, CloudWatch and production incident triage.",
  },
  {
    icon: Network,
    title: "Enterprise Infrastructure",
    description:
      "Linux, Windows, Cisco, Palo Alto, Direct Connect, VPN and hybrid networking.",
  },
];

const careerSections = [
  {
    icon: Network,
    title: "Enterprise Infrastructure Foundations",
    text: "My career began in enterprise infrastructure, networking and systems administration. Working across Linux, Windows, Cisco, Palo Alto and hybrid environments gave me a practical understanding of how business-critical systems connect, operate and recover.",
  },
  {
    icon: Cloud,
    title: "Cloud Architecture & AWS Foundations",
    text: "My more recent work has focused on AWS foundations, multi-account governance, private cloud platforms and hybrid connectivity. I have designed and supported environments using services and patterns such as VPC, Transit Gateway, Route 53, Direct Connect and centralized governance.",
  },
  {
    icon: Code2,
    title: "Infrastructure Automation",
    text: "I build reusable Terraform modules and automation workflows, including remote state management and GitHub Actions pipelines for formatting, validation, planning and security checks. I have also implemented OIDC-based AWS authentication across 30+ repositories, replacing long-lived credentials with short-lived access and least-privilege roles.",
  },
  {
    icon: Layers3,
    title: "Kubernetes & Platform Operations",
    text: "I have supported production EKS and ECS environments using Kubernetes, Docker, Argo CD, GitOps and autoscaling, alongside Azure AKS and Microsoft Entra ID integrations. My work includes troubleshooting production issues, reviewing infrastructure designs and supporting platforms used by five engineering teams and 30+ engineers.",
  },
  {
    icon: ShieldCheck,
    title: "Security, Governance & Reliability",
    text: "Security and reliability are part of how I design and operate platforms. I work with teams on vulnerability management, patching and remediation, and use services and tools including IAM, KMS, Secrets Manager, Security Hub, GuardDuty, Inspector, CloudTrail, Athena, Wiz and Darktrace.",
  },
  {
    icon: Users,
    title: "Leadership & Engineering Enablement",
    text: "I have led infrastructure and IT teams, including managing an 11–20 person team with direct reports and software delivery responsibilities. I continue to support engineering teams through Terraform code reviews, architecture discussions, knowledge-sharing sessions and technical documentation.",
  },
];

function Modal({ type, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const titleId = useId();
  const isCareer = type === "career";

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const nodes = dialogRef.current.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      const focusable = Array.from(nodes);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="pa-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="pa-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
      >
        <header className="pa-modal-header">
          <div>
            <span className="pa-eyebrow">
              {isCareer ? "CAREER & ENGINEERING JOURNEY" : "PROFESSIONAL PROFILE"}
            </span>
            <h2 id={titleId}>{isCareer ? "My Career Story" : "About Me"}</h2>
          </div>
          <button
            ref={closeRef}
            className="pa-close"
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="pa-modal-body">
          {isCareer ? (
            <>
              <p className="pa-modal-intro">
                A career shaped by enterprise infrastructure, cloud architecture and hands-on platform engineering.
              </p>
              <div className="pa-career-list">
                {careerSections.map(({ icon: Icon, title, text }) => (
                  <article className="pa-career-item" key={title}>
                    <span className="pa-career-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="pa-modal-intro">
                Engineering experience. Architectural perspective. Practical delivery.
              </p>
              <p>
                I am an IT infrastructure and cloud engineering professional with more than 20 years of experience across enterprise networking, systems administration, infrastructure management, hybrid environments and public cloud, including more than four years of hands-on AWS cloud engineering experience in Canada.
              </p>
              <p>
                I am an AWS Certified Solutions Architect – Professional. My experience combines enterprise infrastructure depth with cloud architecture, platform engineering, automation, security and production operations.
              </p>
              <p>
                My career has progressed from network engineering and systems administration through infrastructure leadership to cloud and platform engineering. That breadth helps me connect architectural decisions to the practical realities of security, operations, reliability and cost.
              </p>
              <h3>My engineering philosophy</h3>
              <p>
                Good architecture should solve real problems, simplify operations and make delivery easier. I focus on practical solutions, clear technical ownership and platforms that engineering teams can confidently operate, maintain and scale.
              </p>
            </>
          )}

          <div className="pa-certification">
            <Award size={23} aria-hidden="true" />
            <div>
              <strong>AWS Certified Solutions Architect – Professional</strong>
              <span>Secure foundations, practical architecture and reliable operations.</span>
            </div>
          </div>
        </div>
        <footer className="pa-modal-footer">
          <span>Engineering depth. Architecture that delivers.</span>
          <button type="button" onClick={onClose}>Close</button>
        </footer>
      </section>
    </div>
  );
}

export default function AboutSection() {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <section className="section section-wrap about-executive-section" id="about">
      <div className="pa-heading">
        <span className="pa-eyebrow">01 / ABOUT</span>
        <h2>Engineering depth.<br /><span>Architecture that delivers.</span></h2>
        <p>
          I connect enterprise infrastructure experience with hands-on cloud and platform engineering to build environments teams can trust in production.
        </p>
      </div>

      <div className="pa-layout">
        <div className="pa-main">
          <p className="pa-lead">
            I bring <strong>20+ years of IT infrastructure experience</strong>, including 4+ years of hands-on AWS cloud engineering in Canada. My background spans enterprise networking, hybrid infrastructure, cloud architecture, platform engineering and production operations.
          </p>

          <div className="pa-actions">
            <button className="pa-button pa-button-primary" type="button" onClick={() => setActiveModal("about")}>
              About Me <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <button className="pa-button pa-button-secondary" type="button" onClick={() => setActiveModal("career")}>
              Career Story <BriefcaseBusiness size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="pa-section-label">CORE ENGINEERING EXPERTISE</div>
          <div className="pa-expertise-grid">
            {expertise.map(({ icon: Icon, title, description }) => (
              <article className="pa-expertise-card" key={title}>
                <span className="pa-expertise-icon" aria-hidden="true"><Icon size={21} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div className="pa-callout">
            <Award size={22} aria-hidden="true" />
            <div>
              <strong>AWS Certified Solutions Architect – Professional</strong>
              <span>Practical architecture. Secure foundations. Reliable operations.</span>
            </div>
          </div>
        </div>

        <aside className="pa-stats" aria-label="Career experience at a glance">
          <div className="pa-stat-card">
            <span>CAREER EXPERIENCE</span>
            <strong>20<span>+</span></strong>
            <small>Years across IT and infrastructure</small>
          </div>
          <div className="pa-stat-card">
            <span>ENGINEERING ENABLEMENT</span>
            <strong>30<span>+</span></strong>
            <small>Engineers supported across five teams</small>
          </div>
          <div className="pa-stat-card">
            <span>LEADERSHIP</span>
            <strong>11–20</strong>
            <small>Person IT team leadership experience</small>
          </div>
          <div className="pa-stat-card">
            <span>COST OPTIMIZATION</span>
            <strong>$100K</strong>
            <small>Cumulative cloud savings across initiatives (not annual)</small>
          </div>
        </aside>
      </div>

      {activeModal && (
        <Modal type={activeModal} onClose={() => setActiveModal(null)} />
      )}
    </section>
  );
}
