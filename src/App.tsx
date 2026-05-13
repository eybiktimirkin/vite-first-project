// const tracks = null;

const tracks = [
  {
    id: 1,
    title: "Musicfun soundtrack",
    url: "https://musicfun.it-incubator.app/api/samurai-way-soundtrack.mp3",
  },
  {
    id: 2,
    title: "Musicfun soundtrack instrumental",
    url: " https://musicfun.it-incubator.app/api/samurai-way-soundtrack-instrumental.mp3",
  },
];

export function App() {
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
      <ul>
        {tracks.map((track) => {
          return (
            <li key={track.id}>
              <div>{track.title}</div>
              <audio controls src={track.url}></audio>
            </li>
          );
        })}
      </ul>
    </>
  );
}
