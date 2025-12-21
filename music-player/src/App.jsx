//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
// import './App.css'
// import React, { useState } from "react";
// import SearchBar from "./components/SearchBar";
// import TrackList from "./components/TrackList";
// import MusicPlayer from "./components/MusicPlayer";
//import { searchTracks } from "./api/deezerApi";
//import { searchTracks } from "./api/itunesApi";


// import { Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import Home from "./pages/Home";
// import Player from "./pages/Player";
// import ProtectedRoute from "./routes/ProtectedRoute";

import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Player from "./pages/Player";
import ProtectedRoute from "./routes/ProtectedRoute";




function App() {
  
  // const [tracks, setTracks] = useState([]);

  // const handleSearch = async (query) => {
  //   const results = await searchTracks(query);
  //   setTracks(results);
  // };


  return (

    <Routes>
      {/* Public route */}
      <Route path="/login" element={<Login />} />

      {/* Protected routes */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route
        path="/player"
        element={
          <ProtectedRoute>
            <Player />
          </ProtectedRoute>
        }
      />

      {/* Catch-all redirects to login */}
      <Route path="*" element={<Login />} />
    </Routes>








    // <div className="max-w-3xl mx-auto p-4">
    //   <h1 className="text-2xl font-bold text-center mb-4">🎵 Music Player</h1>
    //   <SearchBar onSearch={handleSearch} />
    //   <TrackList tracks={tracks} />
    //   <MusicPlayer />
    // </div>


 );
}

export default App
