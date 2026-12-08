import  { useRef } from "react";

const Video = ({ videoPath }) => {
  let videoRef = useRef();
  return <video src={videoPath} ref={videoRef}></video>;
};

export default Video;
