import { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { VideoProject, getYouTubeEmbedUrl } from '../data/videos';

interface VideoModalProps {
  video: VideoProject | null;
  onClose: () => void;
}

export default function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#070F1F]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#0B162C] border border-[#243B64] rounded-xl overflow-hidden shadow-2xl text-[#FAFAF8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#1D3560]">
          <div className="min-w-0">
            <p className="text-xs text-[#DFC48D] font-medium">
              {video.categoryLabel} · {video.subCategory}
            </p>
            <h3
              id="video-modal-title"
              className="font-display text-lg sm:text-xl font-semibold text-[#FAFAF8] mt-0.5 leading-snug"
            >
              {video.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="w-10 h-10 rounded-md inline-flex items-center justify-center text-[#CBD5E1] hover:text-[#FAFAF8] hover:bg-[#1D3560] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Responsive 16:9 YouTube Player */}
        <div className="relative aspect-video w-full bg-[#050A14]">
          <iframe
            src={getYouTubeEmbedUrl(video.videoId)}
            title={video.title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Footer Details & Graceful YouTube Direct Fallback */}
        <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#091326]">
          <div className="space-y-1 max-w-2xl">
            <p className="text-sm text-[#D6DCE6] leading-relaxed">{video.description}</p>
            <p className="text-xs text-[#94A3B8]">
              {video.isEducational
                ? 'Original educational video published on YouTube by Benedicta Nmachi Ezeala.'
                : 'Corporate promotional video production.'}
              {' '}If embedded playback is restricted in your browser, watch directly on YouTube.
            </p>
          </div>
          <a
            href={video.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B162C] bg-[#DFC48D] hover:bg-[#C9A96E] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open on YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
