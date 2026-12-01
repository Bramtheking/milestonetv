import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, Wifi, WifiOff, Tv2 } from 'lucide-react';

const TV_STREAM_URL = 'https://ken.amiasradio.co.ke/public/2/live/stream.m3u8';

const TVPlayer = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const controlsTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── HLS setup ── */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setIsConnecting(true);
    setHasError(false);

    if (Hls.isSupported()) {
      const hls = new Hls({ enableWorker: true, lowLatencyMode: true });
      hlsRef.current = hls;
      hls.loadSource(TV_STREAM_URL);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => setIsConnecting(false));
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) setHasError(true);
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Safari native HLS
      video.src = TV_STREAM_URL;
      video.addEventListener('loadedmetadata', () => setIsConnecting(false));
    } else {
      setHasError(true);
      setIsConnecting(false);
    }

    return () => {
      hlsRef.current?.destroy();
    };
  }, []);

  /* ── auto-hide controls ── */
  const resetControlsTimer = () => {
    setShowControls(true);
    if (controlsTimer.current) clearTimeout(controlsTimer.current);
    controlsTimer.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  /* ── playback helpers ── */
  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      await video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
    resetControlsTimer();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (videoRef.current) videoRef.current.volume = val;
    setVolume(val);
    setIsMuted(val === 0);
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="tv-player-wrapper max-w-5xl mx-auto">
      {/* Title bar */}
      <div className="text-center mb-6 space-y-2">
        <div className="flex items-center justify-center gap-3">
          <Tv2 className="w-8 h-8 text-milestone-cyan drop-shadow-glow" />
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white drop-shadow-lg">
            MILESTONE <span className="text-milestone-cyan">TV</span>
          </h1>
          <Tv2 className="w-8 h-8 text-milestone-cyan drop-shadow-glow" />
        </div>
        <p className="text-white/80 text-lg font-medium">Live Educational Broadcasting</p>

        {/* Live badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-milestone-red/20 border border-milestone-red/50 rounded-full backdrop-blur-sm">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-milestone-red opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-milestone-red"></span>
          </span>
          <span className="text-sm font-bold text-white tracking-widest">LIVE ON AIR</span>
        </div>
      </div>

      {/* Player container */}
      <div
        ref={containerRef}
        className="relative group rounded-2xl overflow-hidden bg-black shadow-2xl ring-1 ring-white/10"
        style={{ aspectRatio: '16/9' }}
        onMouseMove={resetControlsTimer}
        onMouseLeave={() => isPlaying && setShowControls(false)}
      >
        {/* Video element */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          playsInline
          onClick={togglePlay}
        />

        {/* Connecting overlay */}
        {isConnecting && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm z-10">
            <div className="relative mb-4">
              <div className="w-16 h-16 rounded-full border-4 border-milestone-cyan/30 border-t-milestone-cyan animate-spin" />
              <Tv2 className="absolute inset-0 m-auto w-7 h-7 text-milestone-cyan" />
            </div>
            <p className="text-white font-semibold text-lg">Connecting to stream…</p>
            <p className="text-white/50 text-sm mt-1">Please wait</p>
          </div>
        )}

        {/* Error overlay */}
        {hasError && !isConnecting && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/85 backdrop-blur-sm z-10">
            <WifiOff className="w-14 h-14 text-milestone-red mb-3" />
            <p className="text-white font-bold text-xl mb-1">Stream Unavailable</p>
            <p className="text-white/60 text-sm mb-4">Could not connect to Milestone TV</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-milestone-blue hover:bg-milestone-blue/80 text-white rounded-full font-semibold transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Play button (center, shown when paused) */}
        {!isPlaying && !isConnecting && !hasError && (
          <div
            className="absolute inset-0 flex items-center justify-center cursor-pointer z-10"
            onClick={togglePlay}
          >
            <div className="w-20 h-20 rounded-full bg-milestone-blue/90 border-2 border-white/30 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform backdrop-blur-md">
              <Play className="w-9 h-9 text-white ml-1" fill="white" />
            </div>
          </div>
        )}

        {/* Controls bar */}
        <div
          className={`absolute bottom-0 left-0 right-0 z-20 transition-all duration-300 ${
            showControls ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          {/* gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

          <div className="relative flex items-center gap-3 px-4 pb-4 pt-10">
            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              className="text-white hover:text-milestone-cyan transition-colors"
              disabled={isConnecting || hasError}
            >
              {isPlaying
                ? <Pause className="w-6 h-6" fill="currentColor" />
                : <Play className="w-6 h-6" fill="currentColor" />
              }
            </button>

            {/* Live indicator */}
            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-milestone-red rounded text-xs font-bold text-white tracking-wider">
              <Wifi className="w-3 h-3" /> LIVE
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Volume */}
            <button onClick={toggleMute} className="text-white hover:text-milestone-cyan transition-colors">
              {isMuted || volume === 0
                ? <VolumeX className="w-5 h-5" />
                : <Volume2 className="w-5 h-5" />
              }
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={handleVolume}
              className="w-20 accent-milestone-cyan cursor-pointer"
            />

            {/* Fullscreen */}
            <button onClick={toggleFullscreen} className="text-white hover:text-milestone-cyan transition-colors">
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Below-player hint */}
      {!isPlaying && !isConnecting && !hasError && (
        <p className="text-center text-white/60 text-sm mt-3">
          📺 Click the play button or the screen to start watching
        </p>
      )}
    </div>
  );
};

export default TVPlayer;
