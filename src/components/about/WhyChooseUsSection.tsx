const TAGS_ROW_1 = [
  { label: "Biology", number: "(01)" },
  { label: "Progress", number: "(02)" },
  { label: "Research", number: "(03)" },
] as const;

const TAGS_ROW_2 = [
  { label: "Technology", number: "(04)" },
  { label: "Creativity", number: "(05)" },
] as const;

function VerticalLine() {
  return <div className="w-[2px] h-[100px] bg-black/20 shrink-0" />;
}

function TagItem({ label, number }: { label: string; number: string }) {
  return (
    <div className="flex items-end gap-[16px]">
      <h1
        className="font-serif font-normal text-black"
        style={{
          fontSize: "56px",
          lineHeight: "61.6px",
        }}
      >
        {label}
      </h1>
      <div
        className="font-mono uppercase text-black"
        style={{
          fontSize: "16px",
          lineHeight: "22.4px",
          letterSpacing: "-0.544px",
        }}
      >
        {number}
      </div>
    </div>
  );
}

export function WhyChooseUsSection() {
  return (
    <section className="bg-white py-[112px]">
      <div className="mx-auto max-w-[1310px] px-[15px]">
        {/* Title box */}
        <div className="mb-[64px] flex items-start justify-between gap-[24px]">
          {/* Left */}
          <div>
            {/* Section label */}
            <div className="mb-[16px] flex items-center gap-[12px]">
              <div className="size-[6px] rounded-full bg-black" />
              <div
                className="font-mono text-black"
                style={{ fontSize: "20px", lineHeight: "26px" }}
              >
                Why Choose Us
              </div>
            </div>

            {/* Title */}
            <h2
              className="font-serif font-normal text-black"
              style={{
                fontSize: "48px",
                lineHeight: "52.8px",
                letterSpacing: "-0.544px",
              }}
            >
              Businesses Choose Widora for Customized
            </h2>
          </div>

          {/* Right: description */}
          <div className="w-[480px] max-w-[480px] shrink-0">
            <p
              className="font-mono uppercase text-[#595959]"
              style={{
                fontSize: "16px",
                lineHeight: "22.4px",
                letterSpacing: "-0.544px",
              }}
            >
              We go beyond standard solutions to deliver results that truly fit
              your business. Our client-first approach, deep industry insight
              commitment
            </p>
          </div>
        </div>

        {/* Tag items */}
        <div className="flex flex-col gap-[64px]">
          {/* Row 1 */}
          <div className="flex items-center gap-[64px]">
            {TAGS_ROW_1.map((tag, i) => (
              <div key={tag.label} className="flex items-center gap-[64px]">
                {i > 0 && <VerticalLine />}
                <TagItem label={tag.label} number={tag.number} />
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex items-center gap-[64px]">
            {TAGS_ROW_2.map((tag, i) => (
              <div key={tag.label} className="flex items-center gap-[64px]">
                {i > 0 && <VerticalLine />}
                <TagItem label={tag.label} number={tag.number} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
