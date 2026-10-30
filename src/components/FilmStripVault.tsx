"use client";

import React from "react";
import { TiltCard } from "@/components/motion/TiltCard";

interface Film {
  title: string;
  year: string;
  director: string;
  genre: string;
  tag: string;
  image: string;
  description: string;
}

const FILMS: Film[] = [
  {
    title: "AKIRA",
    year: "1988",
    director: "KATSUHIRO OTOMO",
    genre: "CYBERPUNK // ANIME",
    tag: "LIGHT TRAIL ARCHIVE",
    image: "/assets/6479e44f503656ee3d949f35_Star_Trek_TNG_cast_1.webp",
    description:
      "The pinnacle of hand-drawn kinetic energy. Akira’s slide and neon light trails defined the visual vernacular of modern velocity and cybernetic rebellion.",
  },
  {
    title: "BLADE RUNNER 2049",
    year: "2017",
    director: "DENIS VILLENEUVE",
    genre: "NEO-NOIR // SCI-FI",
    tag: "SCALE & ATMOSPHERE",
    image: "/assets/6479e44f440b9a2ad30447cb_A32I9842_4.webp",
    description:
      "A masterclass in volumetric lighting, stark brutalist megastructures, and contemplative spatial sound design. High influence on my minimalist layout grids.",
  },
  {
    title: "THE MATRIX",
    year: "1999",
    director: "THE WACHOWSKIS",
    genre: "PHILOSOPHICAL // SCI-FI",
    tag: "SIMULATION THEORY",
    image: "/assets/6479e44f986350fa1fa0aaee_A32I9842_1.webp",
    description:
      "Questioning the layer beneath reality. The digital green rain and bullet-time cinematography inspired my love for live browser state manipulation.",
  },
  {
    title: "INTERSTELLAR",
    year: "2014",
    director: "CHRISTOPHER NOLAN",
    genre: "HARD SCI-FI // EXPEDITION",
    tag: "DIMENSIONAL HORIZON",
    image: "/assets/6479e44f85b275c85b1cf53e_WonYon_20230108.webp",
    description:
      "Relentless pursuit across space and time. A testament that intense discipline and human love outmaneuver cold existential equations.",
  },
];

export const FilmStripVault: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
      {FILMS.map((film, idx) => (
        <div key={idx} className="group flex flex-col justify-between">
          <TiltCard maxTilt={5}>
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--text-main)]/15 bg-black/40 shadow-xl group-hover:border-[#F10000] transition-colors duration-500">
              {/* Poster Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={film.image}
                alt={film.title}
                className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />

              {/* Gradient Mask Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-85 group-hover:opacity-70 transition-opacity" />

              {/* Top Meta Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/80">
                <span className="px-2 py-0.5 border border-white/20 bg-black/60">
                  {film.year}
                </span>
                <span className="text-[#F10000] font-bold">
                  {film.tag}
                </span>
              </div>

              {/* Bottom Card Info Overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-mono text-white/60 uppercase block mb-1">
                  DIR. {film.director}
                </span>
                <h4 className="font-['Right_Grotesk',Impact,sans-serif] text-2xl font-bold uppercase text-white tracking-tight">
                  {film.title}
                </h4>
              </div>
            </div>
          </TiltCard>

          {/* Description & Metadata Underneath */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span>{film.genre}</span>
              <span className="text-[#F10000] font-bold">0{idx + 1}</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] line-clamp-3 leading-relaxed group-hover:text-[var(--text-main)] transition-colors">
              {film.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
