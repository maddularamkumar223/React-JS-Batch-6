import SingleVideo from "./SingleVideo";
import MultipleVideos from "./MultipleVideos";
import "./videoPlayer.css";
import { useState } from "react";

const VideoPlayer = () => {
  let [singleSong, setSingleSong] = useState(null);

  let updateSingleSong = (path) => {
    setSingleSong(path);
  };

  console.log(singleSong)
  return (
    <section>
      <article>
        <SingleVideo singleVideo={singleSong} />
      </article>
      <article>
        <MultipleVideos updateSingleSong={updateSingleSong} />
      </article>
    </section>
  );
};

export default VideoPlayer;
