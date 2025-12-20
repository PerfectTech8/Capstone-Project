//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'
import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import TrackList from "./components/TrackList";
import MusicPlayer from "./components/MusicPlayer";
//import { searchTracks } from "./api/deezerApi";
import { searchTracks } from "./api/itunesApi";


function App() {
  // const [count, setCount] = useState(0)

  const [tracks, setTracks] = useState([]);

  const handleSearch = async (query) => {
    const results = await searchTracks(query);
    setTracks(results);
  };


  return (

    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold text-center mb-4">🎵 Music Player</h1>
      <SearchBar onSearch={handleSearch} />
      <TrackList tracks={tracks} />
      <MusicPlayer />
    </div>











    // <div>
    // <h1 className="text-3xl font-bold text-blue-500">
    //   Tailwind via Vite plugin works!
    // </h1>
    // </div>

    
    // <>
    //   <div>
    //     <a href="https://vite.dev" target="_blank">
    //       <img src={viteLogo} className="logo" alt="Vite logo" />
    //     </a>
    //     <a href="https://react.dev" target="_blank">
    //       <img src={reactLogo} className="logo react" alt="React logo" />
    //     </a>
    //   </div>
    //   <h1>Vite + React</h1>
    //   <div className="card">
    //     <button onClick={() => setCount((count) => count + 1)}>
    //       count is {count}
    //     </button>
    //     <p>
    //       Edit <code>src/App.jsx</code> and save to test HMR
    //     </p>
    //   </div>
    //   <p className="read-the-docs">
    //     Click on the Vite and React logos to learn more
    //   </p>
    // </>
  )
}

export default App
