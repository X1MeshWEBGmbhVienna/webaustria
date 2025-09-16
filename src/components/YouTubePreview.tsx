import Image from "next/image";
import { useState } from "react";
import { getYouTubeId, getYouTubeThumb } from "../../utils/youtube";

type Props = {
  url: string;
  title: string;
  className?: string;
  priority?: boolean;
};

export default function YouTubePreview({ url, title, className, priority }: Props) {
  const id = getYouTubeId(url);
  const thumb = getYouTubeThumb(url, "hq");
  const [loaded, setLoaded] = useState(false);

  if (!id) return null;

  return (
    <div className={className} style={{ position: "relative", paddingTop: "56.25%" }}>
      {!loaded && (
        <button
          aria-label={`${title} abspielen`}
          onClick={() => setLoaded(true)}
          className="absolute inset-0 w-full h-full group"
          style={{ cursor: "pointer" }}
        >
          <Image
            src={thumb}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover"
            priority={priority}
          />
          <span className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center h-16 w-16 rounded-full bg-white/90 text-red-600 shadow">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
      {loaded && (
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          src={`https://www.youtube.com/embed/${id}?rel=0&showinfo=1&modestbranding=1&autoplay=1`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
}
