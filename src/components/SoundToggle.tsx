import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleSoundMuted, useSoundMuted } from "@/lib/sounds";

export function SoundToggle() {
  const muted = useSoundMuted();
  const label = muted ? "Unmute sounds" : "Mute sounds";
  return (
    <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground" onClick={toggleSoundMuted} aria-label={label} title={label} aria-pressed={muted}>
      {muted ? <VolumeX /> : <Volume2 />}
    </Button>
  );
}