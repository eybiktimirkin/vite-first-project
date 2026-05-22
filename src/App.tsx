import { useEffect, useState } from "react";

export function App() {
  const [selectedTrackId, setSelectedTrackId] = useState(null);

  const [tracks, setTracks] = useState(null);

  useEffect(() => {
    fetch("https://musicfun.it-incubator.app/api/1.0/playlists/tracks", {
      headers: {
        "api-key": "92072719-1d96-4ce2-99e3-dcd7e69fc0b1",
      },
    })
      .then((res) => res.json())
      .then((json) => setTracks(json.data));
  }, []);

  if (tracks === null) {
    return (
      <div>
        <h1>Musicfun soundtrack</h1>
        <span>loading...</span>
      </div>
    );
  }

  if (tracks.length === 0) {
    return (
      <div>
        <h1>Musicfun soundtrack</h1>
        <span>no tracks</span>
      </div>
    );
  }

  return (
    <>
      <h1>Musicfun soundtrack</h1>
      <button
        onClick={() => {
          setSelectedTrackId(null);
        }}
      >
        reset selection
      </button>
      <ul>
        {tracks.map((track) => {
          return (
            <li
              key={track.id}
              style={{
                border:
                  track.id === selectedTrackId ? "1px solid orange" : "none",
              }}
            >
              <div
                onClick={() => {
                  setSelectedTrackId(track.id);
                }}
              >
                {track.attributes.title}
              </div>
              <audio controls src={track.attributes.attachments[0].url}></audio>
            </li>
          );
        })}
      </ul>
    </>
  );
}
