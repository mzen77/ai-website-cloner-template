import Image from "next/image";

const CUSTOMERS = [
  { icon: "/images/customers-icon-1.svg" },
  { icon: "/images/customers-icon-2.svg" },
  { icon: "/images/customers-icon-3.svg" },
  { icon: "/images/customers-icon-4.svg" },
  { icon: "/images/customers-icon-5.svg" },
  { icon: "/images/customers-icon-6.svg" },
] as const;

export function TrustedBySection() {
  return (
    <section className="bg-[#eae4dc] py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Title */}
        <h2
          className="mb-14 text-center font-sans font-normal text-black"
          style={{
            fontSize: "72px",
            lineHeight: "79.2px",
            letterSpacing: "-0.544px",
          }}
        >
          Trusted by 3,000+ happy customers
        </h2>

        {/* Customer cards grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CUSTOMERS.map((customer, index) => (
            <div
              key={index}
              className="flex flex-col items-start gap-6 rounded-[10px] bg-white p-8"
            >
              <Image
                src={customer.icon}
                alt={`Customer logo ${index + 1}`}
                width={55}
                height={41}
                className="h-[41px] w-auto"
              />
              <p className="font-mono text-[12px] uppercase leading-relaxed tracking-wider text-black/60">
                We design bold, clean visuals with purpose. Focused on clarity
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
