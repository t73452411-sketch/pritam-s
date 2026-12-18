import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

function formatTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function GameplayVideoPlayer({ video, projectTitle }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(video?.durationSeconds || 12);

  const hasRealVideo = Boolean(video?.src) && !video?.isPlaceholder;

  // Placeholder interactive canvas simulation when no .mp4/.webm has been uploaded yet
  useEffect(() => {
    if (hasRealVideo) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId;
    let lastTimestamp = performance.now();

    const drawFrame = (timeSec) => {
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = '#0e131c';
      ctx.fillRect(0, 0, w, h);

      // Subtle wireframe grid
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 48) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Interactive prototype motion indicator
      const progress = (timeSec % duration) / duration;
      const orbitX = w * 0.5 + Math.cos(progress * Math.PI * 2) * 140;
      const orbitY = h * 0.48 + Math.sin(progress * Math.PI * 4) * 55;

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.48, 95, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(248, 250, 252, 0.9)';
      ctx.beginPath();
      ctx.arc(orbitX, orbitY, 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.font = '600 15px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GAMEPLAY VIDEO PLAYER PLACEHOLDER', w / 2, h * 0.48 - 18);

      ctx.fillStyle = 'rgba(148, 163, 184, 0.8)';
      ctx.font = '12px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(
        isPlaying ? 'Playing preview timeline inside iPad' : 'Press Play to test player controls',
        w / 2,
        h * 0.48 + 12
      );
    };

    drawFrame(currentTime);

    if (!isPlaying) return undefined;

    const tick = (now) => {
      const delta = (now - lastTimestamp) / 1000;
      lastTimestamp = now;
      setCurrentTime((prev) => {
        const next = prev + delta;
        const wrapped = next >= duration ? 0 : next;
        drawFrame(wrapped);
        return wrapped;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasRealVideo, isPlaying, duration, currentTime]);

  const togglePlay = () => {
    if (hasRealVideo && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (hasRealVideo && videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleRestart = () => {
    setCurrentTime(0);
    if (hasRealVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  const handleSeek = (event) => {
    const nextTime = Number(event.target.value);
    setCurrentTime(nextTime);
    if (hasRealVideo && videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const containerClasses = isExpanded
    ? 'fixed inset-3 sm:inset-6 z-40 rounded-2xl bg-[#090c12] border border-white/15 shadow-2xl flex flex-col overflow-hidden'
    : 'rounded-2xl bg-[#0c1017] border border-white/[0.08] overflow-hidden';

  return (
    <div className={containerClasses}>
      <div className={`relative w-full bg-black ${isExpanded ? 'flex-1 min-h-0' : 'aspect-video'}`}>
        {hasRealVideo ? (
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            muted={isMuted}
            playsInline
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 12)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onEnded={() => setIsPlaying(false)}
            onClick={togglePlay}
            className="w-full h-full object-contain cursor-pointer"
          />
        ) : (
          <canvas
            ref={canvasRef}
            width={800}
            height={450}
            onClick={togglePlay}
            aria-label={`Gameplay preview player for ${projectTitle}`}
            className="w-full h-full object-cover cursor-pointer"
          />
        )}

        {/* Center Play overlay when paused */}
        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play gameplay video"
            className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 flex items-center justify-center text-white transition hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Play className="w-6 h-6 translate-x-0.5" fill="currentColor" />
          </button>
        )}
      </div>

      {/* Functional Playback Controls Bar */}
      <div className="px-4 py-3 bg-[#10141d] border-t border-white/[0.08] space-y-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 translate-x-[1px]" />}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            aria-label="Restart video"
            title="Restart"
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-slate-300 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Video timeline"
            className="flex-1 accent-white h-1.5 bg-white/15 rounded-full cursor-pointer"
          />

          <span className="text-[11px] tabular-nums text-slate-400 min-w-[74px] text-right">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-slate-300 transition cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-label={isExpanded ? 'Exit theatre view' : 'Expand player inside iPad'}
            title={isExpanded ? 'Exit theatre view' : 'Expand inside iPad'}
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-slate-300 transition cursor-pointer"
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        {video?.caption && (
          <p className="text-[11px] text-slate-400">{video.caption}</p>
        )}
      </div>
    </div>
  );
}
