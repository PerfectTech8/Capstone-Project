import { usePlayer } from "../context/PlayerContext";

const MusicPlayer = () => {
  const { currentTrack, isPlaying, playTrack, pauseTrack } = usePlayer();

  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-gray-800 text-white p-4 flex items-center justify-between">
      <div className="flex items-center">
        <img
          src={currentTrack.artworkUrl100}
          alt={currentTrack.trackName}
          className="w-12 h-12 mr-3"
        />
        <div>
          <p className="font-semibold">{currentTrack.trackName}</p>
          <p className="text-sm text-gray-300">
            {currentTrack.artistName}
          </p>
        </div>
      </div>

      <button
        onClick={() =>
          isPlaying ? pauseTrack() : playTrack(currentTrack)
        }
        className="bg-blue-500 px-4 py-2 rounded"
      >
        {isPlaying ? "Pause" : "Play"}
      </button>
    </div>
  );
};

export default MusicPlayer;


// import React from "react";
// import { usePlayer } from "../context/PlayerContext";

// const MusicPlayer = () => {
//   const { currentTrack, isPlaying, pauseTrack, playTrack } = usePlayer();

//   if (!currentTrack) return null;

//   return (
//     <div className="fixed bottom-0 left-0 w-full bg-gray-800 text-white p-4 flex items-center justify-between">
//       <div className="flex items-center">
//         <img
//           src={currentTrack.album.cover_small}
//           alt={currentTrack.album.title}
//           className="w-12 h-12 mr-4"
//         />
//         <div>
//           <p className="font-semibold">{currentTrack.title}</p>
//           <p className="text-sm text-gray-300">{currentTrack.artist.name}</p>
//         </div>
//       </div>
//       <button
//         onClick={() => (isPlaying ? pauseTrack() : playTrack(currentTrack))}
//         className="px-4 py-2 bg-blue-500 rounded"
//       >
//         {isPlaying ? "Pause" : "Play"}
//       </button>
//     </div>
//   );
// };

// export default MusicPlayer;
