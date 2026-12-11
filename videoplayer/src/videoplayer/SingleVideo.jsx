import React, { useRef, useState } from "react";

const SingleVideo = ({ singleVideo }) => {
  let videoRef = useRef();
  let [play, setPlay] = useState(true);

  let handlePlay = () => {
    setPlay(!play);
    if (play) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };
  return (
    <div>
      <video src={singleVideo} onClick={handlePlay} ref={videoRef}></video>
    </div>
  );
};

export default SingleVideo;
