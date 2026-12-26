// Real customer feedback, supplied by the owner (Dec 2026). Wording lightly tidied for spelling only. Add new reviews to this list.
const REVIEWS = [
  "I ordered for the first time and was impressed by the authentic desi egg taste. Even my maid tried them and approved. I have ordered 2 more trays.",
  "Really like the egg quality, much better than white eggs. Will order again.",
  "I like the authenticity. The seller explained, behind the scenes, the strong mixed feed given to the hens, and it shows in the quality of the eggs.",
];

export default function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="mt-10" data-clarity-unmask="true">
      <h2 id="reviews-title" className="font-display text-xl text-forest md:text-3xl">What our customers say</h2>
      <p className="mt-1 text-sm text-ink/80 md:text-base">Feedback from customers who ordered our desi eggs.</p>
      <ul className="mt-4 grid gap-3 md:mt-6 md:grid-cols-3 md:gap-6">
        {REVIEWS.map((r) => (
          <li key={r} className="rounded-xl border border-beige bg-white p-4 md:p-5">
            <figure>
              <span aria-hidden className="block font-display text-3xl leading-none text-gold">&ldquo;</span>
              <blockquote className="mt-1 text-sm leading-relaxed text-ink md:text-base">{r}</blockquote>
              <figcaption className="mt-3 text-xs font-semibold text-forest">Customer, Karachi</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
