import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Cloudify",
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
