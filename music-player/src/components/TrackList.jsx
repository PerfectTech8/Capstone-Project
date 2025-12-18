import React from "react";
import TrackCard from "./TrackCard";

const TrackList = ({ tracks }) => {
  if (!tracks || tracks.length === 0)
    return <p className="text-center text-gray-500 mt-4">No tracks found.</p>;

  return (
    <div className="space-y-2">
      {tracks.map((track) => (
        <TrackCard key={track.id} track={track} />
      ))}
    </div>
  );
};

export default TrackList;