"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const artworks = [
  {
    title: "Restricted Sector",
    location: "01 / BLINK INDUSTRIES",
    src: "/images/Blink%20Industries-Restricted%20Sector.jpeg",
    alt: "A restricted industrial sector inside Blink Industries.",
  },
  {
    title: "Abandoned Facility",
    location: "02 / THE OUTSKIRTS",
    src: "/images/Abandoned%20Biotechnology%20Facility.jpeg",
    alt: "An abandoned biotechnology facility, overgrown and left to decay.",
  },
  {
    title: "The Forgotten District",
    location: "03 / THE UNDERCITY",
    src: "/images/The%20Forgotten%20District.jpeg",
    alt: "A forgotten district beneath a bleak city skyline.",
  },
] as const;

export default function ConceptArtGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeIndex === null || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [activeIndex]);

  const activeArtwork = activeIndex === null ? null : artworks[activeIndex];

  return (
    <>
      <div className="concept-art-grid">
        {artworks.map((artwork, index) => (
          <figure className="concept-card" key={artwork.title}>
            <button className="concept-card-button" type="button" onClick={() => setActiveIndex(index)} aria-label={`View full image: ${artwork.title}`}>
              <span className="concept-image">
                <Image src={artwork.src} alt={artwork.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" />
              </span>
              <span className="concept-card-caption">
                <span>{artwork.location}</span>
                <strong>{artwork.title}</strong>
              </span>
            </button>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="art-modal"
        aria-label={activeArtwork?.title ?? "Concept art"}
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        {activeArtwork && (
          <>
            <button className="art-modal-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close full image">×</button>
            <div className="art-modal-image">
              <Image src={activeArtwork.src} alt={activeArtwork.alt} fill sizes="96vw" priority />
            </div>
            <p className="art-modal-caption">{activeArtwork.title} <span>· AI-GENERATED CONCEPT ART</span></p>
          </>
        )}
      </dialog>
    </>
  );
}
