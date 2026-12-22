import Image from "next/image";
import { pageText, type Language, type TreatmentMedia } from "./site-data";

function getYouTubeEmbedUrl(source: string) {
  const videoId = source.match(
    /^(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})(?:[?&].*)?$/,
  )?.[1];
  return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0` : null;
}

function isLocalImage(source: string) {
  return /^\/images\/[a-zA-Z0-9/_-]+\.(?:jpe?g|png|webp)$/i.test(source) && !source.includes("..");
}

function isLocalVideo(source: string) {
  return /^\/videos\/[a-zA-Z0-9/_-]+\.(?:mp4|webm)$/i.test(source) && !source.includes("..");
}

function isLocalCaptionTrack(source: string) {
  return /^\/captions\/[a-zA-Z0-9/_-]+\.vtt$/i.test(source) && !source.includes("..");
}

export default function TreatmentMediaGallery({
  media,
  language,
}: {
  media: TreatmentMedia[];
  language: Language;
}) {
  const text = pageText[language];

  if (media.length === 0) {
    return (
      <div className="treatment-media-placeholder" role="note">
        <span aria-hidden="true">◌</span>
        <strong>{text.video}</strong>
        <p>{text.treatmentMediaPending}</p>
      </div>
    );
  }

  return (
    <div className="treatment-media-gallery">
      {media.map((item, index) => {
        const youtubeUrl = item.type === "video" ? getYouTubeEmbedUrl(item.src) : null;
        const hasBilingualText = Boolean(
          item.alt.en.trim() && item.alt.gu.trim() && item.caption.en.trim() && item.caption.gu.trim(),
        );
        const captionsValid = item.type !== "video" || !item.captions || isLocalCaptionTrack(item.captions.src);
        const supportedSource = item.type === "image"
          ? isLocalImage(item.src) && hasBilingualText
          : (Boolean(youtubeUrl) || isLocalVideo(item.src)) && hasBilingualText && captionsValid;

        return (
          <figure className="treatment-media-card" key={`${item.src}-${index}`}>
            {supportedSource && item.type === "image" && isLocalImage(item.src) ? (
              <div className="treatment-media-frame">
                <Image
                  src={item.src}
                  alt={item.alt[language]}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 42vw"
                />
              </div>
            ) : supportedSource && item.type === "video" && youtubeUrl ? (
              <div className="treatment-media-frame">
                <iframe
                  title={item.alt[language]}
                  src={youtubeUrl}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : supportedSource && item.type === "video" && isLocalVideo(item.src) ? (
              <div className="treatment-media-frame">
                <video controls preload="none" playsInline aria-label={item.alt[language]}>
                  <source src={item.src} />
                  {item.captions && (
                    <track
                      kind="captions"
                      src={item.captions.src}
                      srcLang={item.captions.language === "en" ? "en" : "gu"}
                      label={item.captions.language === "en" ? "English" : "ગુજરાતી"}
                    />
                  )}
                </video>
              </div>
            ) : (
              <div className="treatment-media-error" role="alert">{text.mediaError}</div>
            )}
            <figcaption>{item.caption[language]}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}
