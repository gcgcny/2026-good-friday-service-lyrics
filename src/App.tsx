import { useState } from 'react';
import { songs } from './parseLyrics';
import './App.css';

export default function App() {
  const [idx, setIdx] = useState(0);
  const song = songs[idx];

  const prev = () => { setIdx(i => i - 1); window.scrollTo({ top: 0 }); };
  const next = () => { setIdx(i => i + 1); window.scrollTo({ top: 0 }); };

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">{song.title}</h1>
        <p className="song-count">{idx + 1} / {songs.length}</p>
      </header>
      <main className="lyrics">{song.lyrics}</main>
      <nav className="controls">
        <button onClick={prev} disabled={idx === 0}>Previous</button>
        <button onClick={next} disabled={idx === songs.length - 1}>Next</button>
      </nav>
    </div>
  );
}
