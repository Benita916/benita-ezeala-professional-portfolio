import { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import { getYouTubeThumbnailUrls } from '../data/videos';

interface VideoThumbnailProps {
  videoId: string;
  title: string;
  subCategory: string;
  compact?: boolean;
}

export default function VideoThumbnail({
  videoId,
  title,
  subCategory,
  compact = false,
}: VideoThumbnailProps) {
  const candidates = getYouTubeThumbnailUrls(videoId);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [failedAll, setFailedAll] = useState(false);

  useEffect(() => {
    setCandidateIndex(0);
    setFailedAll(false);
  }, [videoId]);

  const advanceCandidate = () => {
    if (candidateIndex + 1 < candidates.length) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setFailedAll(true);
    }
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#0B162C]">
      {!failedAll ? (
        <img
          src={candidates[candidateIndex]}
          alt={`${title} — YouTube video thumbnail`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={advanceCandidate}
          onLoad={(e) => {
            // YouTube returns a 120x90 grey default image when maxresdefault does not exist
            const img = e.currentTarget;
            if (img.naturalWidth <= 120 && candidateIndex < candidates.length - 1) {
              advanceCandidate();
            }
          }}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-[#0B162C] via-[#132445] to-[#070F1F] text-[#F4F2EC]">
          <span className="text-xs text-[#DFC48D] font-medium">{subCategory}</span>
          <p className="font-display text-base leading-snug text-[#F4F2EC]">{title}</p>
        </div>
      )}

      {/* Measured contrast scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070F1F]/75 via-[#070F1F]/15 to-transparent transition-opacity duration-200 group-hover:from-[#070F1F]/80" />

      {/* Refined play affordance (never oversized) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`${
            compact ? 'w-11 h-11' : 'w-12 h-12'
          } rounded-full bg-[#0B162C]/85 border border-[#C9A96E]/80 text-[#FAFAF8] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#A98646] group-hover:border-[#DFC48D]`}
          aria-hidden="true"
        >
          <Play className="w-4 h-4 fill-current ml-0.5" />
        </span>
      </div>
    </div>
  );
}
