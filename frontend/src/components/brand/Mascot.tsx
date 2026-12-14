import { Star } from "lucide-react";
import { cn } from "../../lib/utils";

export function Mascot({
  mood = "happy",
  small = false,
}: {
  mood?: "happy" | "focus" | "sleepy";
  small?: boolean;
}) {
  return (
    <div className={cn("relative mx-auto", small ? "h-28 w-28" : "h-52 w-52")}>
      <div className="absolute inset-[12%] rounded-[45%_45%_48%_48%] bg-gradient-to-br from-[#8e7aff] via-[#6756e8] to-[#3d35a6] shadow-[inset_-14px_-18px_28px_rgba(28,18,101,.34),inset_10px_10px_24px_rgba(255,255,255,.28),0_28px_45px_rgba(77,57,177,.34)]">
        <div className="absolute left-[22%] top-[28%] h-[27%] w-[23%] rounded-full bg-white shadow-inner">
          <div className="absolute bottom-[18%] right-[18%] size-[45%] rounded-full bg-[#0E2C3D]">
            <div className="absolute left-[15%] top-[10%] size-[30%] rounded-full bg-white" />
          </div>
        </div>
        <div className="absolute right-[22%] top-[28%] h-[27%] w-[23%] rounded-full bg-white shadow-inner">
          <div className="absolute bottom-[18%] left-[18%] size-[45%] rounded-full bg-[#0E2C3D]">
            <div className="absolute left-[15%] top-[10%] size-[30%] rounded-full bg-white" />
          </div>
        </div>
        <div
          className={cn(
            "absolute left-1/2 top-[62%] -translate-x-1/2 border-b-[3px] border-white/90",
            mood === "happy" ? "h-[12%] w-[28%] rounded-b-full" : "w-[20%]",
          )}
        />
        <div className="absolute -left-[9%] top-[45%] h-[20%] w-[17%] rounded-full bg-gradient-to-br from-[#FCA94B] to-[#D6741A] shadow-lg" />
        <div className="absolute -right-[9%] top-[45%] h-[20%] w-[17%] rounded-full bg-gradient-to-br from-[#FCA94B] to-[#D6741A] shadow-lg" />
      </div>
      <div className="absolute left-[18%] top-[5%] h-[24%] w-[16%] -rotate-[25deg] rounded-full bg-gradient-to-t from-[#D6741A] to-[#FFBB63] shadow-lg" />
      <div className="absolute right-[18%] top-[5%] h-[24%] w-[16%] rotate-[25deg] rounded-full bg-gradient-to-t from-[#D6741A] to-[#FFBB63] shadow-lg" />
      <div className="absolute bottom-[8%] left-[28%] h-[14%] w-[18%] rounded-full bg-[#A85511] shadow-lg" />
      <div className="absolute bottom-[8%] right-[28%] h-[14%] w-[18%] rounded-full bg-[#A85511] shadow-lg" />
      <div className="absolute right-[10%] top-[18%] grid size-[19%] place-items-center rounded-full bg-amber-300 text-amber-800 shadow-lg">
        <Star className="size-1/2 fill-current" />
      </div>
    </div>
  );
}
