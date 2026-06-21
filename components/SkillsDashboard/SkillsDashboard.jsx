"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, LayoutTemplate, Database, Settings, Star } from "lucide-react";
import styles from "./SkillsDashboard.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CATEGORIES = [
  { id: "all", label: "All Skills", icon: Star },
  { id: "backend", label: "Backend & CMS", icon: Code2 },
  { id: "frontend", label: "Frontend", icon: LayoutTemplate },
  { id: "database-tools", label: "DevOps & Databases", icon: Database },
  { id: "specialties", label: "Specialties & Architecture", icon: Settings },
];

const SKILLS = [
  { name: "Drupal 8-11", category: "backend", level: "Expert", desc: "Custom modules, theme hooks, plugins" },
  { name: "PHP (OOP)", category: "backend", level: "Expert", desc: "Modern syntax, namespaces, design patterns" },
  { name: "Laravel", category: "backend", level: "Expert", desc: "REST APIs, MVC, Eloquent ORM, queues" },
  { name: "Yii2", category: "backend", level: "Advanced", desc: "Components, migrations, security features" },
  { name: "CodeIgniter", category: "backend", level: "Advanced", desc: "Lightweight MVC, query builder" },
  { name: "WordPress", category: "backend", level: "Advanced", desc: "Custom themes, plugin integrations" },
  
  { name: "HTML5 & CSS3", category: "frontend", level: "Expert", desc: "Flexbox, Grid, semantic layout, responsive" },
  { name: "JavaScript", category: "frontend", level: "Advanced", desc: "DOM, async/await, modern ES6+" },
  { name: "Vue.js", category: "frontend", level: "Advanced", desc: "Composition API, reactive components" },
  { name: "jQuery", category: "frontend", level: "Advanced", desc: "DOM manipulation, AJAX requests" },
  { name: "Twig", category: "frontend", level: "Expert", desc: "Drupal template engines, filter syntax" },

  { name: "MySQL", category: "database-tools", level: "Expert", desc: "Query optimization, schema design, relations" },
  { name: "Git / GitHub", category: "database-tools", level: "Expert", desc: "Branching workflows, PR reviews, CI/CD integration" },
  { name: "Drush", category: "database-tools", level: "Expert", desc: "Drupal Shell command line workflow automation" },
  { name: "Ubuntu / Linux", category: "database-tools", level: "Advanced", desc: "Server config, Apache/Nginx, shell scripting" },
  { name: "Solr Search", category: "database-tools", level: "Advanced", desc: "Enterprise indexing, facets, full-text search" },
  { name: "Stripe", category: "database-tools", level: "Advanced", desc: "Subcription billing, webhooks, checkout flow" },
  { name: "SwiftMailer", category: "database-tools", level: "Advanced", desc: "Transactional email delivery, HTML templates" },

  { name: "CMS Development", category: "specialties", level: "Expert", desc: "Custom entity types, field API, taxonomies" },
  { name: "API Integration", category: "specialties", level: "Expert", desc: "RESTful endpoints, OAuth, JSON:API" },
  { name: "Payment Gateways", category: "specialties", level: "Expert", desc: "Multi-currency, merchant validation APIs" },
  { name: "Drupal Migrations", category: "specialties", level: "Expert", desc: "Migrate API, custom source plugins (D7 -> D10)" },
  { name: "SSO (Single Sign-On)", category: "specialties", level: "Advanced", desc: "SAML, OAuth2, SimpleSAMLphp integration" },
  { name: "Custom Modules", category: "specialties", level: "Expert", desc: "Hook system, custom services, controller routing" },
];

export default function SkillsDashboard() {
  const [activeCategory, setActiveCategory] = useState("all");
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const sidebarRef = useRef(null);

  // Filter skills based on chosen category
  const filteredSkills = activeCategory === "all" 
    ? SKILLS 
    : SKILLS.filter(s => s.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Trigger header animation
      gsap.fromTo(
        `.${styles.header} > *`,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Trigger sidebar anim
      gsap.fromTo(
        sidebarRef.current.children,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sidebarRef.current,
            start: "top 85%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  // Animate grid change when category changes
  useEffect(() => {
    if (!gridRef.current) return;
    
    const children = gridRef.current.children;
    if (children.length === 0) return;

    gsap.fromTo(
      children,
      { opacity: 0, scale: 0.92, y: 15 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out",
        overwrite: "auto",
      }
    );
  }, [activeCategory]);

  return (
    <section id="skills" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Console</span>
          <h2 className={styles.heading}>Core Expertise</h2>
          <p className={styles.subtext}>
            Interactive view of tech stack, architectural proficiencies, and tools.
          </p>
        </div>

        <div className={styles.dashboard}>
          {/* Left Category Selector */}
          <div ref={sidebarRef} className={styles.sidebar}>
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`${styles.catBtn} ${isActive ? styles.activeCatBtn : ""}`}
                >
                  <Icon className={styles.catIcon} />
                  <span>{cat.label}</span>
                  {isActive && <div className={styles.activeIndicator} />}
                </button>
              );
            })}
          </div>

          {/* Right Skills Grid */}
          <div ref={gridRef} className={styles.grid}>
            {filteredSkills.map((skill, index) => (
              <div key={skill.name} className={styles.skillCard}>
                <div className={styles.cardGlow} />
                <div className={styles.cardHeader}>
                  <h3 className={styles.skillName}>{skill.name}</h3>
                  <span className={`${styles.levelBadge} ${styles[skill.level.toLowerCase()]}`}>
                    {skill.level}
                  </span>
                </div>
                <p className={styles.skillDesc}>{skill.desc}</p>
                <div className={styles.progressTrack}>
                  <div 
                    className={`${styles.progressBar} ${styles[skill.level.toLowerCase() + "Bar"]}`} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
