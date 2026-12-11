import { useRef } from "react";

const Video = ({ videoPath, index, updateSingleSong }) => {
  let videoRef = useRef([]);
  let playVideo = () => {
    videoRef.current[index].play();
  };
  let pauseVideo = () => {
    videoRef.current[index].pause();
  };
  return (
    <video
      src={videoPath}
      ref={(element) => {
        videoRef.current[index] = element;
      }}
      onClick={() => updateSingleSong(videoPath)}
      onMouseEnter={playVideo}
      onMouseLeave={pauseVideo}
      muted
    ></video>
  );
};

export default Video;
