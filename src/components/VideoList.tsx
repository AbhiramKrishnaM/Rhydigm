import { useState } from "react";
import { videoListType } from "../types/type";

interface VideoListPropsType {
  videos: videoListType[];
}

export const VideoList = ({ videos }: VideoListPropsType) => {
  const [hoveredId, setHoveredId] = useState<string | null>();

  // Handle hover autoplay
  const getVideoUrl = (id: string, autoplay: boolean = false) =>
    `https://www.youtube.com/embed/${id}?rel=0${autoplay ? "&autoplay=1" : ""}`;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-row justify-between flex-wrap gap-[3rem]">
        {videos.map((video) => (
          <div
            key={video.url}
            onMouseEnter={() => setHoveredId(video.url)}
            onMouseLeave={() => setHoveredId(null)}
            className="video-width flex flex-col"
          >
            {/* video */}
            <div className="aspect-video shadow-md rounded-lg overflow-hidden">
              <iframe
                className="w-[100%] h-[100%]"
                style={{ border: "none" }}
                src={getVideoUrl(video.url, hoveredId === video.url)}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* Video title */}
            <div className="p-1 mt-[14px] text-left">
              {video.keywords && video.keywords.length > 0 && (
                <div
                  className="text-[#1B5036] font-medium"
                  style={{ fontSize: "0.9rem", opacity: 0.9 }}
                >
                  {video.keywords[0]}
                </div>
              )}
              <div
                className="text-[#1B5036]"
                style={{ fontSize: "1rem", fontWeight: 600, lineHeight: 1.2 }}
              >
                {video.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
