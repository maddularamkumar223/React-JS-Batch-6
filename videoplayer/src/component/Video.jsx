import { useRef } from "react";

const Video = ({ videoPath, index }) => {
  let videoRef = useRef([]);
  console.log(index);
  console.log(videoPath);
  let playVideo = () => {
    videoRef.current[index].play();
    console.log(videoRef);
  };
  let pauseVideo = () => {
    videoRef.current[index].pause();
  };
  return (
    <video
      src={videoPath}
      ref={(element) => {
        videoRef.current[index] = element;
        console.log(element)
      }}
      onMouseEnter={playVideo}
      onMouseLeave={pauseVideo}
    ></video>
  );
};

export default Video;
