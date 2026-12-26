import { Link } from "react-router-dom";
import { Users, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { cn } from "@/lib/utils";
import spaceData from "@/data/spaces.json";
import mainDiningImage from "../../assets/images/spaces/main-dining-room.jpg";
import mainDiningImageWebp from "../../assets/images/spaces/main-dining-room.webp";
import craytonRoomImage from "../../assets/images/spaces/Crayton-Room.jpg"
import craytonRoomImageWebp from "../../assets/images/spaces/Crayton-Room.webp";
import wineCellarImage from "../../assets/images/spaces/wine-cellar.jpg";
import wineCellarImageWebp from "../../assets/images/spaces/wine-cellar.webp";

// Mappage des photos
const imageMap = {
  mainDiningImage: mainDiningImage,
  craytonRoomImage: craytonRoomImage,
  wineCellarImage: wineCellarImage,
};

const imageWebpMap = {
  mainDiningImageWebp: mainDiningImageWebp,
  craytonRoomImageWebp: craytonRoomImageWebp,
  wineCellarImageWebp: wineCellarImageWebp
};

export const SpaceSections = () => {
  return (
    <div className="mt-16 space-y-24">
      {(spaceData.spaces ?? []).map((space, index) => {
        const spaceImage = imageMap[space.image] || mainDiningImage;
        const spaceImageWepb = imageWebpMap[space.imageWebp] || mainDiningImageWebp;

        return (
          <Reveal key={space?.id}>
            <div
              className={cn(
                "grid gap-12 md:grid-cols-2 md:items-center",
                index % 2 === 1 && "md:grid-flow-dense",
              )}
            >
              <div
                className={cn("space-y-6", index % 2 === 1 && "md:col-start-2")}
              >
                <div className="space-y-4">
                  <h3 className="text-2xl font-semibold text-brand-navy md:text-3xl">
                    {space?.name}
                  </h3>
                  <div className="flex items-center gap-4 text-brand-gold">
                    <Link
                      to="#cta-section"
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById("cta-section");
                        if (element) {
                          element.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }
                      }}
                    >
                      <span className="inline-flex items-center gap-5 xs-xs:gap-2 rounded-full border border-brand-gold/30 bg-white/70 px-3 py-1.5 md:px-4 md:py-2 text-base font-medium text-brand-navy transition hover:bg-brand-gold/10 hover:text-brand-gold">
                        <Users className="h-5 w-5" />
                        {space?.capacity}
                      </span>
                    </Link>
                  </div>
                </div>
                <p className="text-lg leading-relaxed text-brand-navy/80">
                  {space?.description}
                </p>
                <div className="grid gap-3">
                  {space?.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-brand-gold" />
                      <span className="text-base font-medium text-brand-navy/80">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div
                className={cn("relative", index % 2 === 1 && "md:col-start-1")}
              >
                <div
                  className="absolute -inset-3 -left-4 -top-4 hidden rounded-[1.4rem] border border-brand-gold/35 md:block"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-2xl shadow-editorial">
                  <ImageOptimized
                    src={spaceImageWepb}
                    fallbackSrc={spaceImage}
                    alt={space?.name}
                    title={space?.name}
                    className="w-full h-80 md:h-96 object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                    width={1200}
                    height={800}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
};
