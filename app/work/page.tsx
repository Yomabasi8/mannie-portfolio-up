import WorkSectionNav, { type WorkSection } from "../components/WorkSectionNav";
import VideoSamples from "../components/VideoSamples";
import AudioSamples from "../components/AudioSamples";
import ReelSamples from "../components/ReelSamples";
import CoverArtSamples from "../components/CoverArtSamples";
import FeaturedAudiograms from "../components/FeaturedAudiograms";
import SocialMediaDesigns from "../components/SocialMediaDesigns";
import { reelSamples } from "../data/work";

// Same section order as the main site. No hero and no CTA on the Upwork version.
// Reels stay hidden until reel files are added in data/work.ts.
const sections: (WorkSection & { Component: React.ComponentType<{ index: number }> })[] = [
  { id: "videos", label: "Videos", Component: VideoSamples },
  { id: "audio", label: "Audio Samples", Component: AudioSamples },
  ...(reelSamples.length > 0 ? [{ id: "reels", label: "Reels", Component: ReelSamples }] : []),
  { id: "cover-art", label: "Cover Art", Component: CoverArtSamples },
  { id: "audiograms", label: "Audiograms", Component: FeaturedAudiograms },
  { id: "designs", label: "Design Samples", Component: SocialMediaDesigns },
];

export default function WorkPage() {
  return (
    <>
      <WorkSectionNav sections={sections.map(({ id, label }) => ({ id, label }))} />
      {sections.map(({ id, Component }, i) => (
        <Component key={id} index={i + 1} />
      ))}
    </>
  );
}
