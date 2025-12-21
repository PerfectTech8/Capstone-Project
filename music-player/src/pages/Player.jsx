//import App from "../App";
import SearchBar from "../components/SearchBar";
import TrackList from "../components/TrackList";
import MusicPlayer from "../components/MusicPlayer";
import { useState } from "react";
import { searchTracks } from "../api/itunesApi";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";



const Player = () => {
    const [tracks, setTracks] = useState([]);
    const { logout } = useAuth();

  const handleSearch = async (query) => {
    const results = await searchTracks(query);
    setTracks(results);
  };

  return (

     <div className="p-4">
      <div className="flex justify-between mb-4">
      <Link to="/home" className="inline-block bg-blue-500 rounded text-white text-lg flex justify-center items-center h-8 px-4 hover:bg-red-500">Home</Link>
      <button onClick={logout} className="text-red-500 hover: cursor-pointer hover:text-blue-500">Logout</button>  
      </div>
     <div className="max-w-3xl mx-auto p-4 pb-24">
      <h1 className="text-2xl font-bold text-center mb-4">🎵 Music Player</h1>
      <SearchBar onSearch={handleSearch} />
      <TrackList tracks={tracks} />
      <MusicPlayer />
    </div>
    </div>

  );
}

export default Player;