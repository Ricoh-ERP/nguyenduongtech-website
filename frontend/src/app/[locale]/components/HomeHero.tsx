import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./cinematic-factory.module.css";

interface HomeHeroProps {
  locale: string;
  tagline: string;
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  ctaPrimaryHref: string;
  ctaSecondaryHref: string;
}

export default function HomeHero({
  tagline,
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
  ctaPrimaryHref,
  ctaSecondaryHref,
}: HomeHeroProps) {
  return (
    <section className={styles.introPanel} aria-labelledby="homepage-hero-title">
      <div className={styles.introCard}>
        <div className={styles.introTagline}>
          <span aria-hidden="true" />
          {tagline}
        </div>
        <h1 id="homepage-hero-title" className={styles.introTitle}>
          {title}
        </h1>
        <p className={styles.introDescription}>{subtitle}</p>
        <div className={styles.introActions}>
          <Link href={ctaPrimaryHref} className={styles.primaryCta}>
            {ctaPrimary}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link href={ctaSecondaryHref} className={styles.secondaryCta}>
            {ctaSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
