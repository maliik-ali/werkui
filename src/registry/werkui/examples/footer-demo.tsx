import { Footer } from "@/registry/werkui/footer";

export default function FooterDemo() {
  return (
    <Footer
      className="rounded-xl border"
      logo={<span className="text-lg font-semibold tracking-tight">Acme</span>}
      description="Invoicing and time tracking for small studios."
      columns={[
        { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }] },
        { title: "Company", links: [{ label: "About", href: "#about" }, { label: "Contact", href: "#contact" }] },
        { title: "Legal", links: [{ label: "Privacy", href: "#privacy" }, { label: "Terms", href: "#terms" }] },
      ]}
      bottom={<p>© 2026 Acme</p>}
      wordmark="Acme"
    />
  );
}
