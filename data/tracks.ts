export type Track = {
  id: string;
  title: string;
  artist: string;
  film: string;
  year: number;
  duration: number; // seconds, shown before the real duration loads from the player
  videoId: string;
};

export type Playlist = {
  id: string;
  name: string;
  tracks: Track[];
};

// Adding a song is a one-line change: copy a row, swap the fields and the
// videoId. Only add videoIds you have the right to use, or that stream from
// the rights holder's own upload with embedding enabled.
export const playlists: Playlist[] = [
  {
    id: "past-midnight",
    name: "Past Midnight",
    tracks: [
      {
        id: "t1",
        // TODO: fill in the real title/artist/film/year for this upload —
        // I couldn't reach YouTube from here to read them automatically.
        title: "Track 1 (edit me)",
        artist: "Artist (edit me)",
        film: "",
        year: 2024,
        duration: 240,
        videoId: "HcAxgErAkTw",
      },
      {
        id: "t2",
        title: "Track 2 (edit me)",
        artist: "Artist (edit me)",
        film: "",
        year: 2024,
        duration: 240,
        videoId: "8scL5oJX6CM",
      },
    ],
  },
  {
    id: "empty-hours",
    name: "Empty Hours",
    // Second playlist, ready for more tracks — same shape as above.
    // Switching to this playlist restarts playback at track 1.
    tracks: [],
  },
];
