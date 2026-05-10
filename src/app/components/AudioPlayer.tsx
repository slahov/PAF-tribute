import { Play, Pause, Download } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { downloadFile } from "../utils/download";

interface AudioPlayerProps {
  title: string;
  accentColor: string;
  audioSrc: string;
  playerId: string;
  currentPlayingId: string | null;
  onPlay: (id: string) => void;
  className?: string;
}

export function AudioPlayer({
  title,
  accentColor,
  audioSrc,
  playerId,
  currentPlayingId,
  onPlay,
  className = "",
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Pause this player if another one starts playing
  useEffect(() => {
    if (currentPlayingId !== playerId && isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    }
  }, [currentPlayingId, playerId, isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
        onPlay(playerId);
      }
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleProgressClick = (
    e: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (audioRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = x / rect.width;
      audioRef.current.currentTime = percentage * duration;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${(seconds.toString() as any).padStart(2, "0")}`;
  };

  const progress =
    duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`relative ${className}`}>
      <div
        className="p-6 rounded-xl border-2 border-current transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_currentColor]"
        style={{ boxShadow: `4px 4px 0px currentColor` }}
      >
        <audio
          ref={audioRef}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => setIsPlaying(false)}
        >
          <source src={audioSrc} type="audio/mpeg" />
        </audio>

        <div className="mb-4">
          <p className="opacity-80">{title}</p>
        </div>

        {/* Decorative Waveform */}
        <div className="mb-6 h-16 flex items-end justify-center gap-1">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="w-1 rounded-full transition-all"
              style={{
                backgroundColor: accentColor,
                height: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        {/* Play Button */}
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full flex items-center justify-center transition-transform active:scale-110 hover:scale-105"
            style={{ backgroundColor: accentColor }}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 text-white fill-white" />
            ) : (
              <Play className="w-6 h-6 text-white fill-white ml-1" />
            )}
          </button>

          <div className="flex-1">
            <div
              className="h-3 rounded-full cursor-pointer relative overflow-hidden border-2 border-current"
              onClick={handleProgressClick}
            >
              <div
                className="h-full transition-all duration-100 rounded-full"
                style={{
                  width: `${progress}%`,
                  backgroundColor: accentColor,
                }}
              />
            </div>
            <div
              className="flex justify-between mt-2 opacity-60"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Download Button */}
      <button
        onClick={() => downloadFile(audioSrc, `${title}.mp3`)}
        className="mt-4 w-full py-3 px-4 rounded-lg border-2 border-current flex items-center justify-center gap-2 transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_currentColor] cursor-pointer"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <Download className="w-5 h-5" />
        <span>Stiahnuť nahrávku</span>
      </button>
    </div>
  );
}