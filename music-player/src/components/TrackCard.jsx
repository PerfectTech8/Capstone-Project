import React from "react";
import { usePlayer } from "../context/PlayerContext";

const TrackCard = ({ track }) => {
  const { playTrack, pauseTrack, currentTrack, isPlaying } = usePlayer();
  const isCurrent = currentTrack?.trackId === track.trackId;

  return (
    <div className="flex items-center p-3 border-b hover:bg-gray-100">
      <img
        src={track.artworkUrl100}
        alt={track.collectionName}
        className="w-14 h-14 mr-4"
      />

      <div className="flex-1">
        <p className="font-semibold">{track.trackName}</p>
        <p className="text-sm text-gray-600">{track.artistName}</p>
        <p className="text-xs text-gray-500">{track.collectionName}</p>
      </div>

      {track.previewUrl && (
        <button
          onClick={() =>
            isCurrent && isPlaying ? pauseTrack() : playTrack(track)
          }
          className="px-3 py-1 bg-blue-500 text-white rounded"
        >
          {isCurrent && isPlaying ? "Pause" : "Play"}
        </button>
      )}
    </div>
  );
};

export default TrackCard;




// import React from "react";
// import { usePlayer } from "../context/PlayerContext";

// const TrackCard = ({ track }) => {
//   const { playTrack, currentTrack, isPlaying, pauseTrack } = usePlayer();
//   const isCurrent = currentTrack?.id === track.id;

//   return (
//     <div className="flex items-center p-2 border-b hover:bg-gray-100 cursor-pointer">
//       <img src={track.album.cover_small} alt={track.album.title} className="w-12 h-12 mr-4" />
//       <div className="flex-1">
//         <p className="font-semibold">{track.title}</p>
//         <p className="text-sm text-gray-600">{track.artist.name}</p>
//         <p className="text-xs text-gray-500">{track.album.title}</p>
//       </div>
//       <button
//         onClick={() => (isCurrent && isPlaying ? pauseTrack() : playTrack(track))}
//         className="ml-4 px-3 py-1 bg-blue-500 text-white rounded"
//       >
//         {isCurrent && isPlaying ? "Pause" : "Play"}
//       </button>
//     </div>
//   );
// };

// export default TrackCard;