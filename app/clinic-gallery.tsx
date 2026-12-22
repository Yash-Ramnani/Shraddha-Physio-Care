"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { clinicGallery, galleryCategories, pageText, type Language } from "./site-data";

export default function ClinicGallery({
  language,
  showCategories = false,
  maxPhotos,
}: {
  language: Language;
  showCategories?: boolean;
  maxPhotos?: number;
}) {
  const [category, setCategory] = useState<string | null>(null);
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const text = pageText[language];
  const availableCategories = galleryCategories.filter((item) =>
    clinicGallery.some((photo) => photo.category === item.slug),
  );
  const visiblePhotos = clinicGallery
    .filter((photo) => !category || photo.category === category)
    .slice(0, maxPhotos ?? clinicGallery.length);
  const activeIndex = visiblePhotos.findIndex((photo) => photo.id === activePhotoId);
  const activePhoto = activeIndex >= 0 ? visiblePhotos[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activePhoto && !dialog.open) dialog.showModal();
    else if (!activePhoto && dialog.open) dialog.close();
  }, [activePhoto]);

  const movePhoto = (direction: -1 | 1) => {
    if (visiblePhotos.length < 2 || activeIndex < 0) return;
    const nextIndex = (activeIndex + direction + visiblePhotos.length) % visiblePhotos.length;
    setActivePhotoId(visiblePhotos[nextIndex].id);
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setActivePhotoId(null);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      movePhoto(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      movePhoto(1);
    }
  };

  return (
    <>
      {showCategories && (
        <div className="gallery-category-filters" role="group" aria-label={text.galleryCategories}>
          <button
            className={category === null ? "active" : ""}
            type="button"
            aria-pressed={category === null}
            onClick={() => { setCategory(null); setActivePhotoId(null); }}
          >
            {text.allPhotos}
          </button>
          {availableCategories.map((item) => (
            <button
              className={category === item.slug ? "active" : ""}
              type="button"
              aria-pressed={category === item.slug}
              key={item.slug}
              onClick={() => { setCategory(item.slug); setActivePhotoId(null); }}
            >
              {item.title[language]}
            </button>
          ))}
        </div>
      )}
      {visiblePhotos.length > 0 ? (
        <div className={`clinic-gallery-grid${showCategories ? "" : " compact"}`}>
          {visiblePhotos.map((photo, index) => {
            const photoCategory = galleryCategories.find((item) => item.slug === photo.category);
            return (
              <figure className="clinic-photo-card" key={photo.id}>
                <button
                  className="clinic-photo-trigger"
                  type="button"
                  onClick={() => setActivePhotoId(photo.id)}
                  aria-label={`${text.viewPhoto}: ${photo.alt[language]}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt[language]}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 700px) 100vw, (max-width: 900px) 50vw, 33vw"
                    loading={showCategories && index < 3 ? "eager" : "lazy"}
                  />
                  <span className="clinic-photo-open" aria-hidden="true">↗</span>
                </button>
                <figcaption>
                  <strong>{photo.caption[language]}</strong>
                  {photoCategory && <span>{photoCategory.title[language]}</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>
      ) : (
        <p className="medical-note">{text.noPhotos}</p>
      )}
      <dialog
        className="clinic-photo-lightbox"
        ref={dialogRef}
        aria-label={text.photoViewer}
        onClose={() => setActivePhotoId(null)}
        onKeyDown={handleDialogKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActivePhotoId(null);
        }}
      >
        {activePhoto && (
          <figure className="clinic-lightbox-content">
            <button
              className="lightbox-close"
              type="button"
              aria-label={text.closePhoto}
              autoFocus
              onClick={() => setActivePhotoId(null)}
            >
              ×
            </button>
            <div className="clinic-lightbox-image">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt[language]}
                width={activePhoto.width}
                height={activePhoto.height}
                sizes="(max-width: 900px) 94vw, 1000px"
                loading="eager"
              />
            </div>
            <figcaption>{activePhoto.caption[language]}</figcaption>
            {visiblePhotos.length > 1 && (
              <div className="lightbox-navigation">
                <button type="button" onClick={() => movePhoto(-1)}>{text.previousPhoto}</button>
                <span aria-live="polite">{activeIndex + 1} / {visiblePhotos.length}</span>
                <button type="button" onClick={() => movePhoto(1)}>{text.nextPhoto}</button>
              </div>
            )}
          </figure>
        )}
      </dialog>
    </>
  );
}
