/**
 * Marquee band — spec section 3. Model names scroll in italic Fraunces with
 * gold diamond separators and pause on hover. Purely decorative, so the whole
 * band is hidden from assistive technology. The list is rendered twice so
 * the -50% translate loops seamlessly.
 *
 * `serif-italic` starts upright and turns italic after page load, so the
 * italic font does not load during first paint (see app/globals.css).
 */
export default function Marquee({ names }: { names: string[] }) {
  const loop = [...names, ...names];
  return (
    <div aria-hidden="true" className="overflow-hidden bg-ink py-[22px] text-cream">
      <div className="marquee serif-italic whitespace-nowrap text-[26px]">
        {loop.map((name, i) => (
          <span key={i} className="inline-flex items-center gap-7 pr-7">
            {name}
            <span className="inline-block size-2 rotate-45 bg-zari" />
          </span>
        ))}
      </div>
    </div>
  );
}
