import React from "react";
import TrackCard from "./TrackCard";
import { Link } from "react-router-dom";

const TrackList = ({ tracks }) => {
  if (!tracks || tracks.length === 0)
    return <p className="text-center text-gray-500 mt-4">No tracks found.</p>;

  return (
     <div className="space-y-2">
     <Link to="/home" className="block bg-blue-500 rounded text-white text-2xl font-semibold flex justify-center items-center h-10">Home</Link>
      {tracks.map((track) => (
        <TrackCard key={track.id} track={track} />
      ))}
    </div>

  );
};

export default TrackList;