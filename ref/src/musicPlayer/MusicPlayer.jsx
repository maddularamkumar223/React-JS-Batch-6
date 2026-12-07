import React, { useRef, useState } from "react";
import Song1 from "../../public/Irumudi Kattu.mp3";
import Song2 from "../../public/Mallepoola Pallaki.mp3";
const MusicPlayer = () => {
  let musicRef = useRef();
  let [play, setPlay] = useState(true);
  let [prev, setPrev] = useState(null);
  console.log(prev);
  let playSong = () => {
    musicRef.current.play();
  };
  let pauseSong = () => {
    musicRef.current.pause();
  };

  let playFullSong = (songPath) => {
    setPlay(!play);
    if (songPath === prev) {
      pauseSong();
      setPrev(null);
    } else {
      musicRef.current.src = songPath;
      setPrev(songPath);
      playSong();
    }
  };
  return (
    <div>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK1xe2XGZmQTloHncCNNeRGNQWYvMY5VsjItE8S--GoA&s=10"
        alt=""
        onClick={() => playFullSong(Song1)}
      />
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGvQDJ_8GztuVbL1aWk76OE2lAvOUnK336bg7hKyrlIw&s=10"
        alt=""
        onClick={() => playFullSong(Song2)}
      />

      <audio ref={musicRef}></audio>
    </div>
  );
};

export default MusicPlayer;
