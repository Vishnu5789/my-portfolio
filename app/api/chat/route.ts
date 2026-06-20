import { Groq } from "groq-sdk";
import { NextRequest } from "next/server";
import { chatbotUiConfig } from "@/lib/chatbot-prompt";
import { getChatbotRuntimeConfig } from "@/lib/chatbot-runtime";
import { formatSSE } from "@/lib/chat-sse";

export const maxDuration = 60;

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const SSE_HEADERS = {
  "Content-Type": "text/event-stream",
  "Cache-Control": "no-cache, no-transform",
  Connection: "keep-alive",
};

export async function POST(request: NextRequest) {
  if (!process.env.GROQ_API_KEY) {
    return new Response(
      formatSSE("error", {
        error:
          "Chatbot is not configured. Please set GROQ_API_KEY in your environment.",
      }),
      { status: 503, headers: SSE_HEADERS }
    );
  }

  let messages: { role: string; content: string }[];

  try {
    const body = await request.json();
    messages = body.messages;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response(
        formatSSE("error", { error: "Messages array is required" }),
        { status: 400, headers: SSE_HEADERS }
      );
    }
  } catch {
    return new Response(formatSSE("error", { error: "Invalid request body" }), {
      status: 400,
      headers: SSE_HEADERS,
    });
  }

  const conversationMessages = messages
    .slice(-chatbotUiConfig.maxContextMessages)
    .map((msg) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    }));

  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      const enqueue = (event: "status" | "done" | "error", data: unknown) => {
        controller.enqueue(encoder.encode(formatSSE(event, data)));
      };

      try {
        let stepIndex = 0;
        const emitStep = (index: number) => {
          const step = chatbotUiConfig.statusSteps[index];
          if (!step) return;
          enqueue("status", { ...step, index });
        };

        emitStep(0);

        const chatbotConfig = await getChatbotRuntimeConfig();

        const llmPromise = (async () => {
          const chatCompletion = await groq.chat.completions.create({
            messages: [
              { role: "system", content: chatbotConfig.systemPrompt },
              ...conversationMessages,
            ],
            model: chatbotConfig.model,
            temperature: 1,
            max_completion_tokens: 1024,
            top_p: 1,
            stream: true,
            reasoning_effort: "low",
          });

          let text = "";
          for await (const chunk of chatCompletion) {
            text += chunk.choices[0]?.delta?.content || "";
          }
          return text.trim() || chatbotConfig.offTopicResponse;
        })();

        const stepTicker = (async () => {
          while (stepIndex < chatbotUiConfig.statusSteps.length - 1) {
            await sleep(chatbotUiConfig.statusStepIntervalMs);
            stepIndex += 1;
            emitStep(stepIndex);
          }
        })();

        const [message] = await Promise.all([llmPromise, stepTicker]);

        enqueue("done", { message });
        controller.close();
      } catch (error) {
        console.error("Chat API error:", error);
        const groqMessage =
          error instanceof Error && error.message.includes("rate_limit")
            ? "The chat request is too large for the current Groq plan. Please try a shorter question."
            : "Failed to process your message. Please try again.";
        enqueue("error", { error: groqMessage });
        controller.close();
      }
    },
  });

  return new Response(stream, { headers: SSE_HEADERS });
}
