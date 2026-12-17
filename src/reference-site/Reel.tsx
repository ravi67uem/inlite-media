import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';

export type Reel = { file: string; brand: string; title: string; duration: string };

export function ReelPreview({
  reel,
  duplicate,
  paused,
  onPlay,
}: {
  reel: Reel;
  duplicate: boolean;
  paused: boolean;
  onPlay: () => void;
}) {
  const teaser = useRef<HTMLVideoElement>(null);
  const path = '/reels/' + reel.file;
  useEffect(() => {
    const clip = teaser.current!;
    if (paused) {
      clip.pause();
      return;
    }
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    function sync() {
      if (!visible || motion.matches || document.hidden) {
        clip.pause();
        return;
      }
      if (!clip.hasAttribute('src')) clip.src = path + '-preview.mp4';
      clip.muted = true;
      void clip.play().catch(() => {
        /* Keep the poster when autoplay is blocked. */
      });
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.15;
        sync();
      },
      { threshold: 0.15 },
    );
    observer.observe(clip);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
      clip.pause();
    };
  }, [paused, path]);
  return (
    <button
      className="screen reelScreen"
      aria-label={'Play ' + reel.brand + ' ' + reel.title + ' with sound'}
      aria-haspopup="dialog"
      tabIndex={duplicate ? -1 : 0}
      onClick={onPlay}
    >
      <video
        ref={teaser}
        muted
        playsInline
        loop
        preload="none"
        poster={path + '.webp'}
        aria-hidden="true"
      />
      <span className="island" />
      <span className="playReel">
        <Play fill="currentColor" size={24} />
      </span>
      <span className="phone-name">
        {reel.brand}
        <small>
          {reel.title} · {reel.duration}
        </small>
      </span>
    </button>
  );
}

export function ReelViewer({ reel, onClose }: { reel: Reel; onClose: () => void }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const full = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const path = '/reels/' + reel.file;
  useEffect(() => {
    const modal = viewer.current!;
    const video = full.current!;
    modal.showModal();
    void video.play().catch(() => {
      /* Native controls support manual playback. */
    });
    return () => {
      video.pause();
    };
  }, []);
  return (
    <dialog
      ref={viewer}
      aria-label={reel.brand + ' ' + reel.title}
      className="reelViewer"
      onClose={onClose}
      onClick={(e) => {
        if (e.currentTarget === e.target) viewer.current?.close();
      }}
    >
      <div className="viewerTop">
        <h3>{reel.brand}</h3>
        <button aria-label="Close reel" onClick={() => viewer.current?.close()}>
          <X />
        </button>
      </div>
      <video
        controls
        playsInline
        ref={full}
        poster={path + '.webp'}
        src={path + '.mp4'}
        aria-label={reel.brand + ' ' + reel.title}
        onError={() => setFailed(true)}
      />
      {failed && <a href={path + '.mp4'}>Open the full video</a>}
    </dialog>
  );
}
