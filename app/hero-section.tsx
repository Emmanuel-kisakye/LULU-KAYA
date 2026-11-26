"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { shouldUseStaticHero } from "./hero-navigation-state";
import ShopModeLink from "./shop/shop-mode-link";

export default function HeroSection() {
  const [isStaticReturn] = useState(shouldUseStaticHero);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (
      isStaticReturn ||
      window.matchMedia("(max-width: 760px)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let timer: number | undefined;
    const loadVideoAfterPageLoad = () => {
      timer = window.setTimeout(() => setShouldLoadVideo(true), 2000);
    };

    if (document.readyState === "complete") {
      loadVideoAfterPageLoad();
    } else {
      window.addEventListener("load", loadVideoAfterPageLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", loadVideoAfterPageLoad);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [isStaticReturn]);

  return (
    <section
      className={`hero${videoReady ? " hero-video-ready" : ""}${videoError ? " hero-video-error" : ""}${isStaticReturn ? " hero-static" : ""}`}
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="hero-image">
        {shouldLoadVideo && (
          <video
            className="hero-video"
            src="/reference/img/HeroVid.mp4"
            width={1920}
            height={1080}
            autoPlay
            muted
            playsInline
            preload="none"
            poster="/reference/img/hero-optimized.webp"
            onPlaying={() => setVideoReady(true)}
            onError={() => setVideoError(true)}
            aria-hidden="true"
            tabIndex={-1}
          />
        )}
        <picture>
          <source
            media="(max-width: 760px)"
            srcSet="/reference/img/hero-mobile-optimized.webp"
          />
          <Image
            className="hero-poster"
            src="/reference/img/hero-optimized.webp"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            aria-hidden="true"
          />
        </picture>
      </div>
      <div className="hero-inner">
        <div className="hero-copy hero-copy-visible">
          <p className="eyebrow">Where Beauty Finds Refuge · Bukoto, Kampala</p>
          <h1 id="hero-title">
            Perfume oils from <br /><span>UGX 5,000.</span>
          </h1>
          <p className="hero-description">
            Over 250 scents in seven sizes. <br />
            Pick up in Bukoto, or get it delivered.
          </p>
          <div className="hero-choices">
            <ShopModeLink className="hero-cta" mode="retail">
              <b>Shop now</b><span>Buy for yourself or gift someone</span>
            </ShopModeLink>
            <ShopModeLink className="hero-cta" mode="wholesale">
              <b>Wholesale</b><span>Buy the dozen and do resell</span>
            </ShopModeLink>
          </div>
        </div>
      </div>
    </section>
  );
}
