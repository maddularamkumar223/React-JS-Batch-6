import Video1 from "../../public/parnashala--karthikeya--anyuktha-nallani--yg-bharath-vinay-sasidhar---jim-jim-tara-lyrical-video.mp4";
import Video2 from "../../public/peddi--ram-charan--buchi-babu--janhvi--ar-rahman-vishal-mishra---full-video-massa-massa.mp4";
import Video3 from "../../public/tamasha--alka-yagnik-arijit-singh--lyrics-song---agar-tum-saath-ho.mp4";
import Video4 from "../../public/video-song--the-paradise--nani-kayadu-lohar--anirudh-ravichander--srikanth---anjaana-anjaani.mp4";
import Video from "../component/Video";
const MultipleVideos = ({updateSingleSong}) => {
  let videosData = [
    {
      id: 1,
      path: Video1,
    },
    {
      id: 2,
      path: Video2,
    },
    {
      id: 3,
      path: Video3,
    },
    {
      id: 4,
      path: Video4,
    },
  ];
  return (
    <div>
      {videosData.map((video, index) => {
        return <Video videoPath={video.path} index={index} key={index} updateSingleSong={updateSingleSong} />;
      })}
    </div>
  );
};

export default MultipleVideos;
