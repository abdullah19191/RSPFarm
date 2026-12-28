import { waLink } from "@/lib/catalog";

// Real customer feedback, sent to the farm as WhatsApp voice notes and written out as text (Dec 2026).
// To add a review: add an entry below. Optional:
//   audio: "/reviews/name.m4a"  (put the customer's voice note in public/reviews/, ONLY with their permission)
//   received: "Dec 2026"        (month the voice note was received)
type Review = { name: string; area: string; text: string; audio?: string; received?: string };
const REVIEWS: Review[] = [
  { name: "Syed Arshad", area: "North Karachi", text: "I ordered for the first time and was impressed by the authentic desi egg taste. Even my maid tried them and approved. I have ordered 2 more trays." },
  { name: "Ayesha", area: "Gulistan-e-Johar", text: "Really like the egg quality, much better than white eggs. Will order again." },
  { name: "Muavia Zain", area: "Surjani Town", text: "I like the authenticity. The seller explained, behind the scenes, the strong mixed feed given to the hens, and it shows in the quality of the eggs." },
];

const AVATAR = ["bg-forest", "bg-gold", "bg-[#7A5C3E]"];
const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

function Mic() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="currentColor">
      <path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
    </svg>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="mt-10 scroll-mt-24" data-clarity-unmask="true">
      <h2 id="reviews-title" className="font-display text-xl text-forest md:text-3xl">What our customers say</h2>
      <p className="mt-1 text-sm text-ink/80 md:text-base">
        Our customers sent us these as WhatsApp voice notes after trying our eggs. We wrote them out here as text.
      </p>
      <ul className="mt-4 grid gap-3 md:mt-6 md:grid-cols-3 md:gap-6">
        {REVIEWS.map((r, i) => (
          <li key={r.name} className="rounded-xl border border-beige bg-white p-4 md:p-5">
            <figure>
              <figcaption className="flex items-center gap-3">
                <span aria-hidden className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-cream ${AVATAR[i % AVATAR.length]}`}>
                  {initials(r.name)}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-forest">{r.name}</span>
                  <span className="block text-xs text-ink/70">{r.area}, Karachi</span>
                </span>
              </figcaption>
              <blockquote className="mt-3 rounded-2xl rounded-tl-sm bg-[#E7F3E4] px-3.5 py-2.5 text-sm leading-relaxed text-ink md:text-base">
                &ldquo;{r.text}&rdquo;
              </blockquote>
              {r.audio && (
                <audio controls preload="none" src={r.audio} className="mt-2 h-9 w-full" aria-label={`Voice note from ${r.name}`} />
              )}
              <p className="mt-2 flex items-center gap-1.5 text-xs text-ink/60">
                <Mic />
                <span>WhatsApp voice note{r.received ? `, ${r.received}` : ""}, written as text</span>
              </p>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-ink/80">
        Ordered from us?{" "}
        <a
          href={waLink("Assalam o Alaikum, I want to share my feedback about your desi eggs.")}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-forest underline"
        >
          Send us your feedback on WhatsApp
        </a>{" "}
        and we will add it here.
      </p>
    </section>
  );
}

// Small link near the top of the shop page that jumps to the reviews.
export function ReviewsTeaser() {
  return (
    <a href="#reviews" data-clarity-unmask="true" className="mt-2 flex min-h-11 items-center gap-2.5 rounded-xl border border-beige bg-white px-3 py-1.5">
      <span aria-hidden className="flex shrink-0 -space-x-2">
        {REVIEWS.slice(0, 3).map((r, i) => (
          <span key={r.name} className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold text-cream ${AVATAR[i % AVATAR.length]}`}>{initials(r.name)}</span>
        ))}
      </span>
      <span className="min-w-0 text-sm leading-snug text-ink/80">
        Read what <span className="font-semibold text-forest">{REVIEWS.length} customers</span> <span className="underline">told us</span>
      </span>
    </a>
  );
}
