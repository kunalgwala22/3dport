"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, ArrowRight, Award, GraduationCap, Briefcase } from "lucide-react";
import styles from "./AboutSummary.module.css";

function LinkedinIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSummary() {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in left column elements
      gsap.fromTo(
        leftColRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Fade in stats boxes in right column
      gsap.fromTo(
        rightColRef.current.children,
        { opacity: 0, scale: 0.9, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: rightColRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const stats = [
    { number: "04+", label: "Years Experience", description: "PHP, Laravel, Drupal 8-11" },
    { number: "05+", label: "Key Projects", description: "Enterprise-level scale" },
    { number: "03", label: "Industry Awards", description: "Performance excellence" },
    { number: "03", label: "Certifications", description: "Drupal, OOP & Prompt Eng." },
  ];

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div ref={leftColRef} className={styles.leftCol}>
          <span className={styles.eyebrow}>Professional Summary</span>
          <h2 className={styles.heading}>
            Building high-performance, secure & scalable web architectures.
          </h2>
          <p className={styles.bodyText}>
            Full Stack PHP & Drupal Developer with 4+ years of experience designing,
            developing, and maintaining enterprise-level web applications. Specialized in{" "}
            <span className={styles.highlight}>Drupal (8–11)</span>,{" "}
            <span className={styles.highlight}>Laravel</span>, and{" "}
            <span className={styles.highlight}>Yii2</span>, with proven expertise in CMS, eCommerce,
            LMS, job portals, and real estate solutions.
          </p>
          <p className={styles.bodyText}>
            Skilled in full-cycle project development, from requirement gathering to deployment,
            with hands-on experience in modern front-end (HTML, CSS, JS, Vue.js) and back-end
            (PHP, MySQL, REST APIs, GIT, Linux, Drush). Recognized for delivering scalable,
            secure, and high-performing applications.
          </p>

          <div className={styles.contactContainer}>
            <a href="mailto:muskangwala900@gmail.com" className={styles.contactBtn}>
              <Mail className={styles.contactIcon} />
              <span>muskangwala900@gmail.com</span>
            </a>
            <a href="tel:+917976489914" className={styles.contactBtn}>
              <Phone className={styles.contactIcon} />
              <span>+91 7976489914</span>
            </a>
            <a
              href="https://www.linkedin.com/in/muskan-gwala-2b65801b8"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactBtn}
            >
              <LinkedinIcon className={styles.contactIcon} />
              <span>LinkedIn Profile</span>
            </a>
          </div>
        </div>

        <div ref={rightColRef} className={styles.rightCol}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statBox}>
              <div className={styles.statGlow} />
              <span className={styles.statNumber}>{stat.number}</span>
              <span className={styles.statLabel}>{stat.label}</span>
              <p className={styles.statDesc}>{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
