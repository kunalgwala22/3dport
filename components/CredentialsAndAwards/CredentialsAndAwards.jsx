"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Award, CheckCircle2, Trophy, Star } from "lucide-react";
import styles from "./CredentialsAndAwards.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ACHIEVEMENTS = [
  {
    title: "Best Performance Award",
    issuer: "Ace Infoway Pvt. Ltd.",
    desc: "Recognized for exceptional contributions to enterprise CMS development and leadership on complex project milestones.",
  },
  {
    title: "Star Performer Award",
    issuer: "Ongraph Technology",
    desc: "Awarded for outstanding delivery speed and architectural excellence during crucial platform migration stages.",
  },
  {
    title: "Gargi Award",
    issuer: "Rajasthan Govt",
    desc: "State-level prestigious academic and leadership honor awarded for stellar performance in high school/secondary board exams.",
  },
];

const CERTIFICATIONS = [
  {
    title: "Drupal Site Building Certification",
    issuer: "Acquia / Drupal Association",
    status: "Verified Credential",
  },
  {
    title: "ChatGPT Prompt Engineering Guide",
    issuer: "OpenAI / DeepLearning.AI Partners",
    status: "Completed Course",
  },
  {
    title: "OOP (Object-Oriented Programming)",
    issuer: "Coursera",
    status: "Verified Certificate",
  },
];

export default function CredentialsAndAwards() {
  const containerRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate education card and achievements
      gsap.fromTo(
        leftColRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftColRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Animate certifications list
      gsap.fromTo(
        rightColRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rightColRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="credentials" className={styles.section} ref={containerRef}>
      <div className={styles.container}>
        {/* Left Column: Education & Achievements */}
        <div ref={leftColRef} className={styles.leftCol}>
          <div>
            <span className={styles.eyebrow}>Qualifications</span>
            <h2 className={styles.heading}>Education & Honors</h2>
          </div>

          {/* Education Card */}
          <div className={styles.eduCard}>
            <div className={styles.eduCardGlow} />
            <div className={styles.eduIconContainer}>
              <GraduationCap className={styles.eduIcon} />
            </div>
            <div className={styles.eduContent}>
              <span className={styles.eduDegree}>B.Tech – Computer Science</span>
              <h4 className={styles.eduSchool}>Rajasthan Technical University</h4>
              <div className={styles.eduMeta}>
                <span className={styles.eduGrade}>Score: 80%</span>
                <span className={styles.eduDot} />
                <span className={styles.eduDesc}>Focus on Software Engineering & OOP</span>
              </div>
            </div>
          </div>

          {/* Achievements Stack */}
          <div className={styles.achievementsList}>
            <h3 className={styles.subHeading}>
              <Trophy className={styles.sectionTitleIcon} />
              <span>Achievements & Awards</span>
            </h3>

            <div className={styles.achievementsStack}>
              {ACHIEVEMENTS.map((ach) => (
                <div key={ach.title} className={styles.achCard}>
                  <div className={styles.achHeader}>
                    <div className={styles.achAwardIconWrapper}>
                      <Star className={styles.achStarIcon} />
                    </div>
                    <div>
                      <h4 className={styles.achTitle}>{ach.title}</h4>
                      <span className={styles.achIssuer}>{ach.issuer}</span>
                    </div>
                  </div>
                  <p className={styles.achDesc}>{ach.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Certifications */}
        <div ref={rightColRef} className={styles.rightCol}>
          <div>
            <span className={styles.eyebrow}>Certifications</span>
            <h2 className={styles.heading}>Credentials & Badges</h2>
          </div>

          <div className={styles.certsStack}>
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className={styles.certCard}>
                <div className={styles.certCardGlow} />
                <div className={styles.certIconContainer}>
                  <CheckCircle2 className={styles.certIcon} />
                </div>
                <div className={styles.certContent}>
                  <h4 className={styles.certTitle}>{cert.title}</h4>
                  <div className={styles.certMeta}>
                    <span className={styles.certIssuer}>{cert.issuer}</span>
                    <span className={styles.certDot} />
                    <span className={styles.certStatus}>{cert.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to action card */}
          <div className={styles.ctaCard}>
            <div className={styles.ctaGlow} />
            <h4 className={styles.ctaHeading}>Let's build something together</h4>
            <p className={styles.ctaText}>
              Seeking a seasoned Drupal expert or Full Stack engineer to accelerate your next
              digital breakthrough? Get in touch today.
            </p>
            <a href="mailto:muskangwala900@gmail.com" className={styles.ctaBtn}>
              Start A Project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
