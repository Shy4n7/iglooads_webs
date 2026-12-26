import Image, { type StaticImageData } from "next/image";
import audiCoimbatore from "../../assets/logos/wall/audi-coimbatore.png";
import audiMadurai from "../../assets/logos/wall/audi-madurai.png";
import aura from "../../assets/logos/wall/aura.png";
import bioresonance from "../../assets/logos/wall/bioresonance.png";
import havells from "../../assets/logos/wall/havells.png";
import hyundai from "../../assets/logos/wall/hyundai.png";
import kia from "../../assets/logos/wall/kia.png";
import nisarga from "../../assets/logos/wall/nisarga-avenue.png";
import royalEnfield from "../../assets/logos/wall/royal-enfield.png";

// Display heights in CSS px. Source files are 2x or larger.
// name: set beside marks that do not spell out the brand, one entry per line.
const LOGOS: { alt: string; src: StaticImageData; h: number; name?: string[] }[] = [
  { alt: "Audi Coimbatore", src: audiCoimbatore, h: 64 },
  { alt: "Aura", src: aura, h: 59 },
  {
    alt: "The Bioresonance Naturopathy Wellness Centre",
    src: bioresonance,
    h: 76,
    name: ["The Bioresonance Naturopathy", "Wellness Centre"],
  },
  { alt: "Havells", src: havells, h: 36 },
  { alt: "Hyundai", src: hyundai, h: 64 },
  { alt: "Audi Madurai", src: audiMadurai, h: 64 },
  { alt: "Kia", src: kia, h: 41 },
  { alt: "Nisarga Avenue III", src: nisarga, h: 60 },
  { alt: "Royal Enfield", src: royalEnfield, h: 60 },
];

function Logo({ l, dup }: { l: (typeof LOGOS)[number]; dup?: boolean }) {
  const w = Math.round((l.h * l.src.width) / l.src.height);
  const img = (
    <Image
      className={l.name ? "lg-mark" : "lg"}
      src={l.src}
      alt={dup || l.name ? "" : l.alt}
      width={w}
      height={l.h}
      style={{ height: l.h, width: w }}
      loading="lazy"
    />
  );
  return (
    <li className={`m-0 list-none ${dup ? "lg-dup" : ""}`} aria-hidden={dup || undefined}>
      {l.name ? (
        <span className="lg lg-named">
          {img}
          <span>
            {l.name.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </span>
        </span>
      ) : (
        img
      )}
    </li>
  );
}

export default function TrustedBy() {
  return (
    <section aria-labelledby="trusted-title" className="on-light pt-6 pb-16">
      <div className="wrap">
        <h2 id="trusted-title" className="label mb-3">
          TRUSTED BY
        </h2>
        <p className="headline mb-10 max-w-[640px]" style={{ fontSize: "clamp(28px, 3.6vw, 46px)" }}>
          Brands that already stopped the scroll with us.
        </p>
      </div>
      <div className="marq">
        {/* Each half holds the set twice (wide screens), and the halves are
            identical, so translateX(-50%) loops seamlessly. */}
        <ul className="track m-0 p-0">
          {[0, 1, 2, 3].map((copy) =>
            LOGOS.map((l) => <Logo key={`${l.alt}-${copy}`} l={l} dup={copy > 0} />),
          )}
        </ul>
      </div>
    </section>
  );
}
