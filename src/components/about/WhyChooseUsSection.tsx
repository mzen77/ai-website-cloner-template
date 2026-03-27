const TAGS = [
  { label: "Biology", number: 1 },
  { label: "Progress", number: 2 },
  { label: "Research", number: 3 },
  { label: "Technology", number: 4 },
  { label: "Creativity", number: 5 },
] as const;

export function WhyChooseUsSection() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section label */}
        <div className="section-label mb-6">Why Choose Us</div>

        {/* Title */}
        <h2
          className="mb-6 max-w-[750px] font-sans font-normal text-black"
          style={{
            fontSize: "72px",
            lineHeight: "79.2px",
            letterSpacing: "-0.544px",
          }}
        >
          Businesses Choose Widora for Customized
        </h2>

        {/* Description */}
        <p className="mb-14 max-w-[550px] font-mono text-[12px] uppercase leading-relaxed tracking-wider text-black/70">
          We go beyond standard solutions to deliver results that truly fit your
          business. Our client-first approach, deep industry insight commitment
        </p>

        {/* Tags / Pills */}
        <div className="flex flex-wrap items-center gap-4">
          {TAGS.map((tag) => (
            <div
              key={tag.label}
              className="flex items-center gap-2 rounded-full border border-black/20 px-6 py-3 transition-colors hover:bg-black hover:text-white"
            >
              <span className="font-mono text-[13px] uppercase tracking-wider">
                {tag.label}()
              </span>
              <span className="flex size-6 items-center justify-center rounded-full bg-black/10 font-mono text-[10px]">
                {tag.number}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
