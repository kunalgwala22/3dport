"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Calendar, MapPin, ChevronRight, Layers, ArrowUpRight } from "lucide-react";
import styles from "./ExperienceTimeline.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const JOBS = [
  {
    role: "Senior Software Engineer",
    company: "Ace Infoway Pvt. Ltd.",
    location: "Ahmedabad, India",
    period: "Sep 2024 - Present",
    bullets: [
      "Leading Drupal and PHP-based project development with focus on scalable architecture.",
      "Implemented custom Drupal modules, APIs, and integrations improving performance and user experience.",
      "Mentored junior developers and conducted code reviews to maintain high code standards.",
    ],
    projects: [
      {
        title: "CEO Update",
        tech: ["Drupal 10", "Solr", "MySQL", "Twig", "Ubuntu"],
        desc: "Enhanced and optimized an enterprise CMS platform, transforming it from a traditional subscription model to a robust, tiered membership structure with Solr-powered search indexes.",
      },
      {
        title: "Thompson Grants",
        tech: ["Drupal", "MySQL", "PHP", "APIs"],
        desc: "Developed and maintained a comprehensive grants lifecycle platform. Provided automated compliance insights, integrated secure regulatory updates, and streamlined user access controls.",
      },
    ],
  },
  {
    role: "Software Engineer",
    company: "Ongraph Technology",
    location: "Jaipur, India",
    period: "Aug 2021 - Aug 2024",
    bullets: [
      "Developed custom CMS and web applications for diverse industries including publishing and education.",
      "Collaborated in Agile/Scrum teams to design, estimate, and deliver features within tight sprints.",
    ],
    projects: [
      {
        title: "Quantumrun",
        tech: ["Drupal 9", "PHP", "MySQL", "AJAX", "Migration 7->9", "Stripe", "SSO"],
        desc: "Migrated a heavy legacy portal from Drupal 7 to 9. Integrated Single Sign-On (SSO), RSS feeds, dynamic 2D/3D charts, Stripe payment gateway, and complex social sharing utilities.",
      },
      {
        title: "Sociale Huurwoning",
        tech: ["Yii2", "MySQL", "Git", "HTML5", "CSS3", "Google Maps API", "SwiftMailer"],
        desc: "Designed & developed a social housing search portal. Built integrations with Google Maps API for geosearch, ReCaptcha for bot security, and SwiftMailer for transactional mailers.",
      },
      {
        title: "Hoon Maritime Institute",
        tech: ["CodeIgniter", "PHP", "MySQL", "Vue.js", "Payment Gateway"],
        desc: "Built a multi-campus management system from scratch. Supported course packages, automated receipts generation, online fee payments, and interactive student/admin dashboards.",
      },
    ],
  },
];

export default function ExperienceTimeline() {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline line growth animation on scroll
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 80%",
            scrub: true,
          },
        }
      );

      // Card entry animations
      cardsRef.current.forEach((card, idx) => {
        if (!card) return;
        const dir = idx % 2 === 0 ? 30 : -30;
        gsap.fromTo(
          card,
          { opacity: 0, x: dir, y: 20 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container} ref={containerRef}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Journey</span>
          <h2 className={styles.heading}>Professional Experience</h2>
          <p className={styles.subtext}>
            Proven track record of designing high-end digital platforms and scaling web applications.
          </p>
        </div>

        <div className={styles.timeline}>
          {/* Vertical track line */}
          <div className={styles.timelineLineTrack}>
            <div ref={lineRef} className={styles.timelineLine} />
          </div>

          <div className={styles.jobsList}>
            {JOBS.map((job, idx) => (
              <div
                key={job.company}
                ref={(el) => (cardsRef.current[idx] = el)}
                className={styles.jobItem}
              >
                {/* Timeline node */}
                <div className={styles.timelineNode}>
                  <div className={styles.nodeInner} />
                </div>

                <div className={styles.jobCard}>
                  <div className={styles.cardHeader}>
                    <div className={styles.headerLeft}>
                      <span className={styles.roleTitle}>{job.role}</span>
                      <h3 className={styles.companyName}>{job.company}</h3>
                    </div>
                    <div className={styles.headerRight}>
                      <span className={styles.metaLabel}>
                        <Calendar className={styles.metaIcon} />
                        {job.period}
                      </span>
                      <span className={styles.metaLabel}>
                        <MapPin className={styles.metaIcon} />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  {/* Bullets */}
                  <div className={styles.jobDetails}>
                    <ul className={styles.bullets}>
                      {job.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className={styles.bulletItem}>
                          <ChevronRight className={styles.bulletIcon} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Projects Showcase */}
                  <div className={styles.projectsSection}>
                    <h4 className={styles.projectsHeading}>
                      <Layers className={styles.projectsIcon} />
                      <span>Key Projects</span>
                    </h4>
                    <div className={styles.projectsGrid}>
                      {job.projects.map((project, pIdx) => (
                        <div key={project.title} className={styles.projectCard}>
                          <div className={styles.projectCardGlow} />
                          <div className={styles.projectHeader}>
                            <h5 className={styles.projectTitle}>{project.title}</h5>
                            <ArrowUpRight className={styles.arrowIcon} />
                          </div>
                          <p className={styles.projectDesc}>{project.desc}</p>
                          <div className={styles.techTags}>
                            {project.tech.map((tag) => (
                              <span key={tag} className={styles.techTag}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
