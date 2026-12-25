import { company, pricing } from "@/content/site";

const stats = [
  { value: `${company.yearsProtecting}+`, label: "Years protecting UK sites" },
  { value: "NASDU L2", label: "Qualified dog handlers" },
  { value: "24/7", label: "UK control room" },
  { value: pricing.guard.from, label: "Static guards from / hr" },
] as const;

export function StatsBand() {
  return (
    <section aria-label="Pristine FM at a glance" className="relative z-10 border-y border-line bg-night">
      <div className="wrap grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`border-line py-9 md:py-11 ${
              i % 2 === 1 ? "border-l pl-6 md:pl-10" : "pr-6"
            } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-10" : ""}`}
          >
            <p className="font-display-classic tabular text-[clamp(2rem,1.4rem+2.2vw,3.3rem)] leading-none lg:text-[clamp(2.4rem,4.4vw_-_6px,3.3rem)] tracking-[-0.035em] text-white">
              {s.value}
            </p>
            <p className="mt-3 text-sm text-muted md:text-[0.95rem]">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
