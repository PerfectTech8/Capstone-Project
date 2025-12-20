import React, { createContext, useContext, useRef, useState } from "react";

const PlayerContext = createContext();
export const usePlayer = () => useContext(PlayerContext);

export const PlayerProvider = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(new Audio());

  const playTrack = (track) => {
    if (!track.previewUrl) return;

    if (currentTrack?.trackId !== track.trackId) {
      audioRef.current.src = track.previewUrl;
      setCurrentTrack(track);
    }

    audioRef.current.play();
    setIsPlaying(true);
  };

  const pauseTrack = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  return (
    <PlayerContext.Provider
      value={{ currentTrack, isPlaying, playTrack, pauseTrack }}
    >
      {children}
    </PlayerContext.Provider>
  );
};




// import React, { createContext, useState, useContext, useRef } from "react";

// const PlayerContext = createContext();
// export const usePlayer = () => useContext(PlayerContext);

// export const PlayerProvider = ({ children }) => {
//   const [currentTrack, setCurrentTrack] = useState(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const audioRef = useRef(new Audio());

//   const playTrack = (track) => {
//     if (currentTrack?.id !== track.id) {
//       audioRef.current.src = track.preview;
//       setCurrentTrack(track);
//     }
//     audioRef.current.play();
//     setIsPlaying(true);
//   };

//   const pauseTrack = () => {
//     audioRef.current.pause();
//     setIsPlaying(false);
//   };

//   return (
//     <PlayerContext.Provider value={{ currentTrack, isPlaying, playTrack, pauseTrack, audioRef }}>
//       {children}
//     </PlayerContext.Provider>
//   );
// };