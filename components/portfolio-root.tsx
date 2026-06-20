import { getPortfolioData } from "@/lib/content";
import { PortfolioProvider } from "@/components/portfolio-provider";

export async function PortfolioRoot({ children }: { children: React.ReactNode }) {
  const data = await getPortfolioData();
  return <PortfolioProvider data={data}>{children}</PortfolioProvider>;
}
