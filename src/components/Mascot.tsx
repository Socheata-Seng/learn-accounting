export function Mascot({
  mood = "happy",
  className = "",
}: {
  mood?: "happy" | "cheer" | "sad";
  className?: string;
}) {
  const face = mood === "cheer" ? "^ ^" : mood === "sad" ? "· ·" : "• •";
  return (
    <div
      className={`inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-border bg-gold text-ink ${
        mood === "cheer" ? "animate-cheer" : ""
      } ${className}`}
      aria-hidden
    >
      <div className="flex flex-col items-center leading-none">
        <span className="text-[11px] font-black tracking-widest">{face}</span>
        <span className="mt-1 text-[10px] font-black">∑</span>
      </div>
    </div>
  );
}
