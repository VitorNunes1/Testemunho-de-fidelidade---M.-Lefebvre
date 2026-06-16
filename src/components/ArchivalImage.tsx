'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ArchivalImageProps {
  src?: string;
  alt: string;
  caption?: string;
  className?: string;
  seed?: number;
  priority?: boolean;
  /** 'contain' shows the whole photograph on a dark mat (never crops). */
  fit?: 'cover' | 'contain';
  /** object-position when fit='cover', e.g. 'center top'. */
  position?: string;
  grayscale?: boolean;
  sizes?: string;
}

/**
 * Renders a historical photograph when a real asset exists at `src`.
 * `fit="contain"` presents it as a matted archival print so portrait photos are
 * never cropped. Falls back to an engraved plate when no asset is present.
 */
export default function ArchivalImage({
  src,
  alt,
  caption,
  className = '',
  seed = 1,
  priority = false,
  fit = 'cover',
  position = 'center',
  grayscale = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;

  return (
    <figure className={`relative overflow-hidden ${className}`}>
      {showFallback ? (
        <Placeholder seed={seed} label={alt} />
      ) : fit === 'contain' ? (
        <>
          <div className="grain absolute inset-0 bg-gradient-to-br from-[#202020] to-[#121212]" />
          <div className="absolute inset-[6%]">
            <Image
              src={src!}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              className={`object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)] ${grayscale ? 'grayscale' : ''}`}
              onError={() => setFailed(true)}
            />
          </div>
          <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ivory/10" />
        </>
      ) : (
        <Image
          src={src!}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          style={{ objectPosition: position }}
          className={`object-cover ${grayscale ? 'grayscale' : ''}`}
          onError={() => setFailed(true)}
        />
      )}
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-graphite/95 to-transparent px-4 py-3 text-xs tracking-wide text-ivory/80 body-serif italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Placeholder({ seed, label }: { seed: number; label: string }) {
  const rotation = (seed * 47) % 360;
  return (
    <div
      className="grain flex h-full w-full items-center justify-center"
      style={{
        background: `radial-gradient(120% 120% at 30% 20%, #2a2a2a 0%, #1d1d1d 45%, #131313 100%)`,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full opacity-[0.10]"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`r${seed}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#8B1E1E" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8B1E1E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="200" height="200" fill={`url(#r${seed})`} />
        <g fill="none" stroke="#E5E5E5" strokeWidth="0.4" transform={`rotate(${rotation} 100 100)`}>
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx="100" cy="100" r={10 + i * 10} />
          ))}
        </g>
      </svg>
      <div className="relative flex flex-col items-center gap-3 px-6 text-center">
        <svg width="44" height="56" viewBox="0 0 44 56" className="text-cardinal/80">
          <path d="M22 2 L22 54 M6 16 L38 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span className="display-title text-[0.62rem] uppercase tracking-[0.3em] text-ivory/45">{label}</span>
      </div>
    </div>
  );
}
