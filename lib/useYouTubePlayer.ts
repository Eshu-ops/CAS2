"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// The global callback name YouTube's script looks for once it's loaded.
declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    if (window.YT && window.YT.Player) {
      resolve();
      return;
    }
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      resolve();
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  });
  return apiPromise;
}

export type PlayerStatus = "unstarted" | "playing" | "paused" | "ended" | "buffering" | "cued";

type UseYouTubePlayerArgs = {
  elementId: string;
  videoId: string;
  onEnded: () => void;
  onVideoError: (videoId: string, code?: number) => void;
};

export function useYouTubePlayer({ elementId, videoId, onEnded, onVideoError }: UseYouTubePlayerArgs) {
  const playerRef = useRef<any>(null);
  const readyRef = useRef(false);
  const [status, setStatus] = useState<PlayerStatus>("unstarted");
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const rafRef = useRef<number | null>(null);
  const onEndedRef = useRef(onEnded);
  const onVideoErrorRef = useRef(onVideoError);
  onEndedRef.current = onEnded;
  onVideoErrorRef.current = onVideoError;

  // Create the player once.
  useEffect(() => {
    let cancelled = false;

    loadYouTubeApi().then(() => {
      if (cancelled) return;
      playerRef.current = new window.YT.Player(elementId, {
        videoId,
        playerVars: {
          playsinline: 1,
          controls: 1,
          rel: 0,
          modestbranding: 1,
        },
        events: {
          onReady: () => {
            readyRef.current = true;
            setDuration(playerRef.current.getDuration?.() ?? 0);
          },
          onStateChange: (e: any) => {
            const YT = window.YT;
            if (e.data === YT.PlayerState.PLAYING) {
              setStatus("playing");
              setDuration(playerRef.current.getDuration?.() ?? 0);
            } else if (e.data === YT.PlayerState.PAUSED) {
              setStatus("paused");
            } else if (e.data === YT.PlayerState.ENDED) {
              setStatus("ended");
              onEndedRef.current();
            } else if (e.data === YT.PlayerState.BUFFERING) {
              setStatus("buffering");
            } else if (e.data === YT.PlayerState.CUED) {
              setStatus("cued");
            }
          },
          onError: (e: any) => {
            // Video got deleted or embedding was switched off after we shipped.
            onVideoErrorRef.current(videoId, e?.data);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      rafRef.current && cancelAnimationFrame(rafRef.current);
      playerRef.current?.destroy?.();
      playerRef.current = null;
      readyRef.current = false;
    };
    // Player is created once per mount; track changes are handled by loadVideoById below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elementId]);

  // Switch videos without recreating the player.
  const loadedVideoRef = useRef<string | null>(null);
  useEffect(() => {
    if (!readyRef.current || !playerRef.current) return;
    if (loadedVideoRef.current === videoId) return;
    loadedVideoRef.current = videoId;
    playerRef.current.loadVideoById(videoId);
  }, [videoId]);

  // Poll playback position while playing (the API has no timeupdate event).
  useEffect(() => {
    function tick() {
      if (playerRef.current?.getCurrentTime) {
        setCurrentTime(playerRef.current.getCurrentTime());
      }
      rafRef.current = requestAnimationFrame(tick);
    }
    if (status === "playing") {
      rafRef.current = requestAnimationFrame(tick);
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [status]);

  const play = useCallback(() => playerRef.current?.playVideo?.(), []);
  const pause = useCallback(() => playerRef.current?.pauseVideo?.(), []);
  const seekTo = useCallback((seconds: number) => playerRef.current?.seekTo?.(seconds, true), []);

  return { status, currentTime, duration, play, pause, seekTo };
}
