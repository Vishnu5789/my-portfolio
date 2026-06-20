import { buildChatbotConfig } from "@/lib/chatbot-prompt";
import { getPortfolioData } from "@/lib/content";

export async function getChatbotRuntimeConfig() {
  const data = await getPortfolioData();
  return buildChatbotConfig(data);
}
