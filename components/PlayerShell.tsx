"use client";

import { useCallback, useMemo, useState } from "react";
import { track } from "@vercel/analytics";
import { playlists } from "@/data/tracks";
import { useYouTubePlayer } from "@/lib/useYouTubePlayer";
import { useIsDesktop } from "@/lib/useIsDesktop";
import { SeekBar, TimeDisplay } from "./SeekBar";
import { Transport, Vinyl } from "./PlayerParts";

const ELEMENT_ID = "yt-player-target";

export function PlayerShell() {
  const isDesktop = useIsDesktop();
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const [trackIndex, setTrackIndex] = useState(0);

  const playlist = playlists[playlistIndex];
  const tracks = playlist.tracks;
  const track_ = tracks[trackIndex];

  const goToNext = useCallback(() => {
    setTrackIndex((i) => (tracks.length ? (i + 1) % tracks.length : 0));
  }, [tracks.length]);

  const goToPrev = useCallback(() => {
    setTrackIndex((i) => (tracks.length ? (i - 1 + tracks.length) % tracks.length : 0));
  }, [tracks.length]);

  const handleVideoError = useCallback(
    (videoId: string, code?: number) => {
      track("youtube_playback_error", { videoId, code: code ?? -1 });
      goToNext();
    },
    [goToNext]
  );

  const { status, currentTime, duration, play, pause, seekTo } = useYouTubePlayer({
    elementId: ELEMENT_ID,
    videoId: track_?.videoId ?? "",
    onEnded: goToNext,
    onVideoError: handleVideoError,
  });

  const isPlaying = status === "playing";
  const effectiveDuration = duration || track_?.duration || 0;

  function handlePlayPause() {
    if (isPlaying) pause();
    else play();
  }

  function switchPlaylist(index: number) {
    if (index === playlistIndex) return;
    setPlaylistIndex(index);
    setTrackIndex(0); // switching playlist restarts at track 1
  }

  if (!track_) {
    return null;
  }

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-2">
      <PlaylistTabs
        playlists={playlists}
        activeIndex={playlistIndex}
        onSelect={switchPlaylist}
      />

      {isDesktop === null ? null : isDesktop ? (
        <DesktopPlayer
          title={track_.title}
          artist={track_.artist}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={effectiveDuration}
          onSeek={seekTo}
          onPrev={goToPrev}
          onPlayPause={handlePlayPause}
          onNext={goToNext}
        />
      ) : (
        <MobilePlayer
          title={track_.title}
          artist={track_.artist}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={effectiveDuration}
          onSeek={seekTo}
          onPrev={goToPrev}
          onPlayPause={handlePlayPause}
          onNext={goToNext}
        />
      )}
    </div>
  );
}

const glass =
  "border border-white/10 bg-gradient-to-b from-white/[0.15] to-white/[0.055] backdrop-blur-3xl backdrop-saturate-[1.7] shadow-[0_16px_48px_-12px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)]";

type PlayerUIProps = {
  title: string;
  artist: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onSeek: (s: number) => void;
  onPrev: () => void;
  onPlayPause: () => void;
  onNext: () => void;
};

// DESKTOP — one horizontal glass pill.
function DesktopPlayer({ title, artist, isPlaying, currentTime, duration, onSeek, onPrev, onPlayPause, onNext }: PlayerUIProps) {
  return (
    <div className={`hidden w-full items-center gap-4 rounded-full p-3 pr-5 sm:flex ${glass}`}>
      <Vinyl elementId={ELEMENT_ID} isPlaying={isPlaying} size={80} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold text-white">{title}</p>
        <p className="truncate text-[12.5px] text-white/70">{artist}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <SeekBar currentTime={currentTime} duration={duration} onSeek={onSeek} variant="desktop" />
          <TimeDisplay currentTime={currentTime} duration={duration} />
        </div>
      </div>
      <Transport isPlaying={isPlaying} onPrev={onPrev} onPlayPause={onPlayPause} onNext={onNext} size="desktop" />
    </div>
  );
}

// MOBILE — a stacked card.
function MobilePlayer({ title, artist, isPlaying, currentTime, duration, onSeek, onPrev, onPlayPause, onNext }: PlayerUIProps) {
  return (
    <div className={`flex w-full flex-col gap-3 rounded-[26px] p-4 sm:hidden ${glass}`}>
      <div className="flex items-center gap-3">
        <Vinyl elementId={ELEMENT_ID} isPlaying={isPlaying} size={64} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold text-white">{title}</p>
          <p className="truncate text-[12.5px] text-white/70">{artist}</p>
        </div>
      </div>
      <SeekBar currentTime={currentTime} duration={duration} onSeek={onSeek} variant="mobile" />
      <div className="flex items-center justify-between">
        <TimeDisplay currentTime={currentTime} duration={duration} />
        <Transport isPlaying={isPlaying} onPrev={onPrev} onPlayPause={onPlayPause} onNext={onNext} size="mobile" />
        <span className="w-[52px]" aria-hidden />
      </div>
    </div>
  );
}

function PlaylistTabs({
  playlists: lists,
  activeIndex,
  onSelect,
}: {
  playlists: typeof playlists;
  activeIndex: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="flex gap-1 rounded-full border border-white/10 bg-black/20 p-1 text-[11.5px]">
      {lists.map((p, i) => (
        <button
          key={p.id}
          onClick={() => onSelect(i)}
          disabled={p.tracks.length === 0}
          className={`rounded-full px-3 py-1 transition ${
            i === activeIndex ? "bg-white/15 text-white" : "text-white/50 hover:text-white/80"
          } ${p.tracks.length === 0 ? "cursor-not-allowed opacity-40" : ""}`}
        >
          {p.name}
        </button>
      ))}
    </div>
  );
}
