import { NextRequest } from "next/server";
import { getModel } from "@/lib/gemini";
import { buildEmailPrompt } from "@/lib/prompts";
import { EmailParams } from "@/types";

export async function POST(request: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: "環境変数GEMINI_API_KEYが設定されていません" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    const body: EmailParams = await request.json();

    if (!body.subject || !body.context) {
      return new Response(
        JSON.stringify({ error: "subject and context are required" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const model = getModel();
    const prompt = buildEmailPrompt(body);

    const result = await model.generateContentStream(prompt);

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            controller.enqueue(new TextEncoder().encode(text));
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
