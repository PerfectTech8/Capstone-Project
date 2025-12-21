import { useEffect, useState } from "react";
import { searchTracks } from "../api/itunesApi";
import AlbumCard from "../components/AlbumCard";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [albums, setAlbums] = useState([]);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const loadAlbums = async () => {
    
    const trendingTerms = [
  "top hits",
  "popular music",
  "afrobeats",
  "hip hop",
  "pop hits",
];

   const term =
   trendingTerms[Math.floor(Math.random() * trendingTerms.length)];

    const results = await searchTracks(term);
        
      //const results = await searchTracks(term);
      //setAlbums(results.slice(0, 12));

       // ✅ REMOVE DUPLICATES BY collectionId
    const uniqueAlbums = Array.from(
      new Map(results.map(album => [album.collectionId, album])).values()
    );

    setAlbums(uniqueAlbums.slice(0, 12));
    };

    loadAlbums();
  }, []);

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Discover Music</h1>
        <button onClick={logout} className="text-red-500 hover:cursor-pointer hover:text-blue-500">
          Logout
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {albums.map((album) => (
          <AlbumCard key={`${album.collectionId}-${album.artistId}`} album={album} className="shadow-sm hover:shadow-lg hover:scale-105 hover:cursor-pointer transition-all duration-300" />
        ))}
      </div>

      <button
        onClick={() => navigate("/player")}
        className="fixed bottom-6 right-6 bg-blue-500 text-white px-4 py-2 rounded hover:cursor-pointer hover:bg-red-500"
      >
        Go to Player
      </button>
    </div>
  );
};

export default Home;