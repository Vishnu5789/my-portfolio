import { PortfolioRoot } from "@/components/portfolio-root";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ChatWidget } from "@/components/chat/chat-widget";
import { MeshGradient } from "@/components/effects/mesh-gradient";
import { HashScrollHandler } from "@/components/hash-scroll-handler";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PortfolioRoot>
      <MeshGradient />
      <HashScrollHandler />
      <Navbar />
      <main className="relative">{children}</main>
      <Footer />
      <ChatWidget />
    </PortfolioRoot>
  );
}
