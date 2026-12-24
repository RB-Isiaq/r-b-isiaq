/* eslint-disable react/no-unescaped-entities */
import { Mail, Phone, Github, Linkedin, File } from 'lucide-react';
import './Resume.scss';
import { experience } from '@/components/Experience/constants';
import { stackGroups } from '@/components/About/constants';
import { TestId, certifications, keyProjects, recognition } from './constants';

export default function Resume() {
  return (
    <div className="resume-container" data-testid={TestId.RESUME_CONTAINER}>
      <div className="resume-card">
        <header className="resume-header">
          <div className="header-content">
            <div>
              <h1 className="name">RIDWAN BUKOLA ISIAQ</h1>
              <h2 className="title">
                Senior Software Engineer · Frontend &amp; AI
              </h2>
            </div>
            <div className="contact-info">
              <div className="contact-item">
                <Phone />
                <a href="tel:+2349030984108">+2349030984108</a>
              </div>
              <div className="contact-item">
                <Mail />
                <a href="mailto:isiaqridwanbukola1999@gmail.com">
                  isiaqridwanbukola1999@gmail.com
                </a>
              </div>
              <div className="contact-item">
                <Github />
                <a href="https://github.com/rb-isiaq">github.com/rb-isiaq</a>
              </div>
              <div className="contact-item">
                <Linkedin />
                <a href="https://linkedin.com/in/rb-isiaq">
                  linkedin.com/in/rb-isiaq
                </a>
              </div>
              <div className="contact-item">
                <File />
                <a
                  data-testid={TestId.RESUME}
                  rel="noopener"
                  href={TestId.RESUME_URL}
                  target="_blank"
                  download="Isiaq's Resume"
                >
                  Résumé
                </a>
              </div>
            </div>
          </div>
        </header>

        <div className="separator"></div>

        <section className="section">
          <h3 className="section-title">PROFESSIONAL SUMMARY</h3>
          <p className="section-content">
            Senior Software Engineer with 4+ years building production software
            across AI, fintech, SaaS, mobility, healthcare and education
            technology. I designed the SSE streaming pipeline behind AI strategy
            generation on TradeTutor, a London Stock Exchange Group partner
            platform; shipped AI assistants across 5 production websites; and
            built Banking-as-a-Service wallets, KYC onboarding and Stripe
            billing. I work across the stack — React, Next.js and TypeScript on
            the frontend, NestJS and PostgreSQL on the backend, React Native on
            mobile — and provide technical leadership through architecture, code
            review and mentoring.
          </p>
        </section>

        <section className="section">
          <h3 className="section-title">PROFESSIONAL EXPERIENCE</h3>

          {experience.map((job) => (
            <div className="experience-item" key={job.id}>
              <div className="experience-header">
                <div>
                  <h4 className="job-title">
                    {job.role} <span className="job-type">{job.type}</span>
                  </h4>
                  <h5 className="company">
                    {job.company}
                    {job.product ? ` — ${job.product}` : ''}
                  </h5>
                </div>
                <div className="job-meta">
                  <div>{job.period}</div>
                  <div>{job.location}</div>
                </div>
              </div>
              <ul className="job-duties">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <div className="skills-grid">
          <section className="skill-section">
            <h3 className="skill-title">TECHNICAL SKILLS</h3>
            {stackGroups.map((group) => (
              <div key={group.id}>
                <h4 className="skill-subtitle">{group.label}</h4>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item} className="skill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="skill-section">
            <h3 className="skill-title">EDUCATION</h3>
            <div className="education-item">
              <h4 className="degree">B.Sc. Biochemistry</h4>
              <div className="school">University of Ilorin</div>
              <div className="location">Ilorin, Nigeria</div>
              <div className="dates">2016 - 2021 · Second Class Upper</div>
            </div>

            <div>
              <h4 className="skill-subtitle">Certifications</h4>
              <ul className="internship-list">
                {certifications.map((cert) => (
                  <li key={cert.label}>
                    <a href={cert.href} target="_blank" rel="noopener">
                      {cert.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="skill-subtitle">Leadership & Recognition</h4>
              <ul className="internship-list">
                {recognition.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="skill-section">
            <h3 className="skill-title">KEY PROJECTS</h3>
            {keyProjects.map((project) => (
              <div className="project-item" key={project.title}>
                <a
                  href={project.href}
                  target="_blank"
                  className="project-title"
                  rel="noopener"
                >
                  {project.title}
                </a>
                <p className="project-description">{project.description}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
