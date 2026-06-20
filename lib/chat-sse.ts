export type ChatSSEEvent = "status" | "done" | "error";

export interface ChatStatusPayload {
  id: string;
  message: string;
  index: number;
}

export interface ChatDonePayload {
  message: string;
}

export interface ChatErrorPayload {
  error: string;
}

export function formatSSE(event: ChatSSEEvent, data: unknown): string {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}

export async function consumeChatSSE(
  response: Response,
  handlers: {
    onStatus?: (payload: ChatStatusPayload) => void;
    onDone?: (payload: ChatDonePayload) => void;
    onError?: (payload: ChatErrorPayload) => void;
  }
): Promise<void> {
  if (!response.body) {
    throw new Error("No response stream available");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const chunks = buffer.split("\n\n");
    buffer = chunks.pop() ?? "";

    for (const chunk of chunks) {
      if (!chunk.trim()) continue;

      let event: ChatSSEEvent = "status";
      let data = "";

      for (const line of chunk.split("\n")) {
        if (line.startsWith("event: ")) {
          event = line.slice(7) as ChatSSEEvent;
        } else if (line.startsWith("data: ")) {
          data = line.slice(6);
        }
      }

      if (!data) continue;

      const parsed = JSON.parse(data);

      if (event === "status") {
        handlers.onStatus?.(parsed as ChatStatusPayload);
      } else if (event === "done") {
        handlers.onDone?.(parsed as ChatDonePayload);
      } else if (event === "error") {
        handlers.onError?.(parsed as ChatErrorPayload);
      }
    }
  }
}
