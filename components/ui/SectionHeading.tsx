import Reveal from "@/components/animations/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  tone = "solar",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
  tone?: "solar" | "construction" | "group";
}) {
  const eyebrowTone = light
    ? tone === "construction"
      ? "text-sky-300"
      : "text-amber-400"
    : tone === "construction"
      ? "text-sky-700"
      : tone === "group"
        ? "text-slate-600"
        : "text-amber-700";

  return (
    <Reveal className="mb-10 max-w-3xl">
      {eyebrow && (
        <span className={`block text-xs font-bold tracking-[0.16em] ${eyebrowTone}`}>
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-2.5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-3.5 text-base leading-7 ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}
