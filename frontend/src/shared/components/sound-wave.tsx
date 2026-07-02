export function SoundWave() {
  return (
    <div className="flex items-end justify-center gap-1 h-8">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="w-1 bg-gradient-to-t from-cyan-500 to-purple-500 rounded-full sound-bar"
          style={{ height: "10px" }}
        />
      ))}
    </div>
  );
}
