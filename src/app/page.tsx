import { DeskCanvas } from "@/components/desk/DeskCanvas";
import { Notebook } from "@/components/notebook/Notebook";
import { DeskControls } from "@/components/ui/DeskControls";
import { IntroOverlay } from "@/components/ui/IntroOverlay";

export default function Home() {
  return (
    <>
      <DeskCanvas />
      <IntroOverlay />
      <Notebook />
      <DeskControls />
    </>
  );
}
