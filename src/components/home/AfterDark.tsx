import { Section, SectionHeading } from "@/components/home/classic/Section";
import { Stagger, StaggerItem, Reveal } from "@/components/motion/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ParallaxImage } from "@/components/home/classic/ParallaxImage";
import { photos } from "@/content/media";

const losses: { title: string; body: string; icon: IconName }[] = [
  { title: "Plant & machinery", body: "Excavators, telehandlers, generators and attachments taken overnight.", icon: "crane" },
  { title: "Vandalism & arson", body: "Damage and fires that halt work, raise insurance costs and put people at risk.", icon: "fire" },
  { title: "Fuel", body: "Diesel siphoned from tanks, bowsers and machines.", icon: "bolt" },
  { title: "Cable & copper", body: "Metal theft that strips buildings and sites of high-value materials.", icon: "radio" },
  { title: "Tools & materials", body: "Stock, tools and deliveries lifted from yards and cabins.", icon: "van" },
  { title: "Trespass & squatters", body: "Unauthorised access and occupation of empty buildings, compounds and sites.", icon: "building" },
];

export function AfterDark() {
  return (
    <Section tone="night" aria-labelledby="after-dark-title">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="after-dark-title"
              eyebrow="Out-of-hours risk"
              index="03"
              title="What we stop after dark"
              lede="Out-of-hours is when sites are emptiest and most exposed. These are the losses our teams are there to prevent."
            />
            <Reveal delay={0.15} className="mt-10 hidden lg:block">
              <ParallaxImage photo={photos.kennelsSite} className="aspect-[4/3] rounded-xl" sizes="40vw" />
            </Reveal>
          </div>
        </div>
        <Stagger className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:col-span-7">
          {losses.map((l) => (
            <StaggerItem key={l.title} className="group relative bg-night p-8 transition-colors duration-500 hover:bg-night-2">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-steel-light transition-colors duration-500 group-hover:border-signal group-hover:bg-signal group-hover:text-white">
                <Icon name={l.icon} size={22} />
              </span>
              <h3 className="mt-8 text-xl font-bold text-white">{l.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{l.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
