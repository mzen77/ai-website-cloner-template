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
    <section className="py-[112px]">
      <div className="mx-auto max-w-[1310px] px-[15px]">
        {/* Title */}
        <div className="mb-[48px] text-center">
          <h2
            className="font-serif font-normal text-black"
            style={{
              fontSize: "40px",
              lineHeight: "52px",
              letterSpacing: "-1px",
            }}
          >
            Trusted by 3,000+ happy customers
          </h2>
        </div>

        {/* Customer cards grid */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "32px",
          }}
        >
          {CUSTOMERS.map((customer, index) => (
            <div
              key={index}
              className="flex h-[263px] items-center justify-center rounded-[30px] bg-white"
            >
              <Image
                src={customer.icon}
                alt={`Customer logo ${index + 1}`}
                width={80}
                height={80}
                className="size-[80px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
