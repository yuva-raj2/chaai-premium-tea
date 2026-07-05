export default function StoryImage() {
  return (
    <div className="overflow-hidden rounded-3xl shadow-2xl">
      <img
        src="/images/story/story.png"
        alt="Tea Estate"
        className="h-[600px] w-full object-cover transition duration-700 hover:scale-110"
      />
    </div>
  );
}