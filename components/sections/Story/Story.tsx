import StoryImage from "./StoryImage";
import StoryContent from "./StoryContent";

export default function Story() {
  return (
    <section className="bg-[#09110D] py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-8 lg:grid-cols-2">
        <StoryImage />
        <StoryContent />
      </div>
    </section>
  );
}