import SingleVideo from "./SingleVideo";
import MultipleVideos from "./MultipleVideos";
import "./videoPlayer.css";

const VideoPlayer = () => {
  return (
    <section>
      <article>
        <SingleVideo />
      </article>
      <article>
        <MultipleVideos />
      </article>
    </section>
  );
};

export default VideoPlayer;
