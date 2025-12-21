import React from "react";
import TrackCard from "./TrackCard";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const TrackList = ({ tracks }) => {
  const { logout } = useAuth();
  if (!tracks || tracks.length === 0)
    return <p className="text-center text-gray-500 mt-4">No tracks found.</p>;

  return (
    <div>
     <div className="space-y-2">
      {tracks.map((track) => (
        <TrackCard key={track.trackId} track={track} />
      ))}
    </div>
    </div>

  );
};

export default TrackList;