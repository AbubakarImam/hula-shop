import Image from "next/image";
import type { Cap } from "@/data/caps";
import CapDrawing from "./CapDrawing";

// Shows the real photo if there is one, otherwise a drawing.
export default function CapPicture({ cap, sizes }: { cap: Cap; sizes: string }) {
  if (!cap.photo) return <CapDrawing cap={cap} />;
  return (
    <div className="photo">
      <Image src={cap.photo} alt={`${cap.name} cap, ${cap.note}`} fill sizes={sizes} />
    </div>
  );
}
