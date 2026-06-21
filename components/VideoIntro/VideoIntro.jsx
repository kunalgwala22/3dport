"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CinematicLayer from "../CinematicLayer/CinematicLayer";
import styles from "./VideoIntro.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CONTENT = {
  eyebrow: "Full Stack & Drupal Developer",
  firstName: "Muskan",
  lastName: "Gwala",
  subtitle:
    "Senior Software Engineer specializing in scalable enterprise web applications, CMS migrations, and custom module architecture. Expert in ",
  subtitleStrong: "Drupal 8-11, Laravel, and Yii2.",
  videoSrc: "/videos/hero-talk.mp4",
};

export default function VideoIntro() {
  const stickyWrapRef = useRef(null);
  const heroInnerRef = useRef(null);
  const sharpVideoRef = useRef(null);
  const ambientVideoRef = useRef(null);

  const eyebrowRef = useRef(null);
  const nameLine1Ref = useRef(null);
  const nameLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const controlsRef = useRef(null);
  const scrollCueRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(false);

  // ---- entrance animation + scroll exit -------------------------------
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [
            sharpVideoRef.current,
            eyebrowRef.current,
            nameLine1Ref.current,
            nameLine2Ref.current,
            subtitleRef.current,
            controlsRef.current,
            scrollCueRef.current,
          ],
          { opacity: 1, clearProps: "transform" }
        );
        setShowSoundHint(true);
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => setShowSoundHint(true),
      });

      tl.fromTo(
        sharpVideoRef.current,
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.7 }
      )
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=1.1"
        )
        .fromTo(
          nameLine1Ref.current,
          { y: 120, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1 },
          "-=0.55"
        )
        .fromTo(
          nameLine2Ref.current,
          { y: 120, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1 },
          "-=0.92"
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.65"
        )
        .fromTo(
          controlsRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.5"
        )
        .fromTo(
          scrollCueRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.7 },
          "-=0.4"
        );

      // cinematic exit as the next section scrolls in over the pinned hero
      gsap.to(heroInnerRef.current, {
        scale: 0.92,
        opacity: 0.35,
        filter: "blur(6px)",
        ease: "none",
        scrollTrigger: {
          trigger: stickyWrapRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  // ---- auto-hide the "tap for sound" hint --------------------------------
  useEffect(() => {
    if (!showSoundHint || !isMuted) return;
    const id = setTimeout(() => setShowSoundHint(false), 4800);
    return () => clearTimeout(id);
  }, [showSoundHint, isMuted]);

  // ---- controls -----------------------------------------------------------
  function togglePlay() {
    const sharp = sharpVideoRef.current;
    const ambient = ambientVideoRef.current;
    if (!sharp) return;
    if (isPlaying) {
      sharp.pause();
      ambient?.pause();
    } else {
      sharp.play().catch(() => { });
      ambient?.play().catch(() => { });
    }
    setIsPlaying(!isPlaying);
  }

  function toggleMute() {
    const sharp = sharpVideoRef.current;
    if (!sharp) return;
    sharp.muted = !sharp.muted;
    setIsMuted(sharp.muted);
    setShowSoundHint(false);
  }

  function scrollToNext() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    document
      .getElementById("next-section")
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  return (
    <section className={styles.stickyWrap} ref={stickyWrapRef}>
      <div className={styles.hero}>
        <div className={styles.heroInner} ref={heroInnerRef}>
          {/* ambient blurred duplicate — the soft glow bleeding past the edges */}
          <video
            ref={ambientVideoRef}
            className={styles.videoAmbient}
            src={CONTENT.videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
          />
          <div className={styles.colorWash} />

          {/* sharp foreground video, masked so its edges dissolve into the glow */}
          <video
            ref={sharpVideoRef}
            className={styles.videoSharp}
            src={CONTENT.videoSrc}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
          />

          <div className={styles.gradientTop} />
          <div className={styles.gradientBottom} />
          <div className={styles.vignette} />

          <CinematicLayer className={styles.canvasLayer} />
        </div>

        <div className={styles.content}>
          <div className={styles.topBar}>
            <span className={styles.eyebrow} ref={eyebrowRef}>
              {CONTENT.eyebrow}
            </span>
          </div>

          <div className={styles.main}>
            <h1 className={styles.nameBlock}>
              <span className={styles.srOnly}>
                {CONTENT.firstName} {CONTENT.lastName}
              </span>
              <span className={styles.nameLine} aria-hidden="true">
                <span className={styles.nameLineInner} ref={nameLine1Ref}>
                  {CONTENT.firstName}
                </span>
              </span>
              <span
                className={`${styles.nameLine} ${styles.nameLineAccent}`}
                aria-hidden="true"
              >
                <span className={styles.nameLineInner} ref={nameLine2Ref}>
                  {CONTENT.lastName}
                </span>
              </span>
            </h1>

            <p className={styles.subtitle} ref={subtitleRef}>
              {CONTENT.subtitle}
              <strong>{CONTENT.subtitleStrong}</strong>
            </p>
          </div>

          <div className={styles.bottomRow}>
            <button
              type="button"
              className={styles.scrollCue}
              ref={scrollCueRef}
              onClick={scrollToNext}
              aria-label="Scroll to next section"
            >
              <span className={styles.scrollTrack}>
                <span className={styles.scrollPulse} />
              </span>
              <span className={styles.scrollCueLabel}>Scroll</span>
            </button>

            <div className={styles.controlsCluster} ref={controlsRef}>
              <div className={styles.controlsInner}>
                {showSoundHint && isMuted && (
                  <span className={styles.soundBadge} role="status">
                    <SpeakerIcon />
                    Tap for sound
                  </span>
                )}

                <button
                  type="button"
                  className={styles.glassBtn}
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  aria-pressed={!isPlaying}
                >
                  {isPlaying ? <PauseIcon /> : <PlayIcon />}
                </button>

                <button
                  type="button"
                  className={styles.glassBtn}
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  aria-pressed={!isMuted}
                >
                  {isMuted ? <MuteIcon /> : <UnmuteIcon />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
   Inline icons — kept dependency-free on purpose (no icon package),
   stroke-based to match the thin, premium control aesthetic.
------------------------------------------------------------------------ */

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M7 5.5v13l11-6.5-11-6.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="6.5" y="5.5" width="3.4" height="13" rx="0.8" fill="currentColor" stroke="none" />
      <rect x="14.1" y="5.5" width="3.4" height="13" rx="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MuteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4z" />
      <path d="M16.5 9.2l4.3 4.3M20.8 9.2l-4.3 4.3" />
    </svg>
  );
}

function UnmuteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4z" />
      <path d="M16.2 8.8a5 5 0 010 6.4M18.6 6.6a8.5 8.5 0 010 10.8" />
    </svg>
  );
}

function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4z" />
      <path d="M16.2 8.8a5 5 0 010 6.4" />
    </svg>
  );
}
