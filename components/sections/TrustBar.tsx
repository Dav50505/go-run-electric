import Reveal from "@/components/motion/Reveal";

const items = [
  "LIC #1127085",
  "8+ Years Experience",
  "Auburn, CA & Placer County",
  "Free Estimates",
];

export default function TrustBar() {
  return (
    <Reveal as="section" className="bg-brand-green text-white">
      <div className="container overflow-x-auto px-0">
        <ul className="flex min-w-max gap-8 px-6 py-4">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.12em] whitespace-nowrap"
            >
              <span aria-hidden="true" className="text-brand-lime">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
