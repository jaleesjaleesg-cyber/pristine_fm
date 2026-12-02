import { Section, SectionHeading } from "@/components/home/classic/Section";
import { Gallery, type GalleryItem } from "@/components/media/Gallery";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { photos, videos } from "@/content/media";

const items: GalleryItem[] = [
  { ...photos.handlerNight, caption: "Licensed K9 handler and German Shepherd in a K9 SIA harness", className: "md:row-span-2" },
  { ...photos.dogUnitDusk, caption: "Security dog beside a marked dog unit at a site compound", className: "row-span-2" },
  { ...photos.handlerStreet, caption: "Dog handler with a long-haired German Shepherd", className: "md:row-span-2" },
  { ...photos.kennels, caption: "Ventilated twin kennels fitted in a dog unit vehicle" },
  { ...photos.dogUnitVan, caption: "Dog Unit van with chequered livery", className: "row-span-2" },
  { ...photos.dogUnitAudi, caption: "Marked dog unit estate car" },
  { ...photos.patrolVanGate, caption: "Security patrol van at a site gate" },
  { ...photos.handlerNightBond, caption: "Handler and dog before a night shift" },
  { ...photos.kennelsSite, caption: "Kennels, first-aid kit and fresh water carried on every shift" },
  { ...photos.dogUnitNissan, caption: "Security Dog Unit vehicle on site" },
];

export function FieldGallery() {
  return (
    <Section tone="ink" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="gallery-title"
            eyebrow="On the ground"
            index="05"
            title="Our handlers, dogs and vehicles"
            className="lg:col-span-7"
          />
          <p className="text-lg leading-relaxed text-muted lg:col-span-5">
            Real Pristine FM teams, not stock photography: licensed handlers, trained patrol dogs and purpose-fitted K9
            vehicles on deployment.
          </p>
        </div>
        <div className="mt-14">
          <Gallery items={items}>
            <VideoPlayer
              src={videos.handlerControl.src}
              poster={videos.handlerControl.poster}
              title={videos.handlerControl.title}
              description={videos.handlerControl.description}
              className="col-span-1 row-span-2 h-full"
            />
          </Gallery>
        </div>
      </div>
    </Section>
  );
}
