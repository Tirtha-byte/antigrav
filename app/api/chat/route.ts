import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

export const maxDuration = 30;
export const runtime = 'edge';

export async function GET() {
    return new Response(JSON.stringify({
        message: "AI Chat API is reachable (Edge)",
        version: "1.0.2",
        timestamp: new Date().toISOString(),
        apiKeyDetected: !!process.env.GOOGLE_GENERATIVE_AI_API_KEY
    }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
}

export async function POST(req: Request) {
    const { messages } = await req.json();

    const result = streamText({
        model: google('gemini-1.5-flash-latest'),
        messages,
        system: "You are a helpful and encouraging academic mentor for students. Help with homework, exams, career advice, and study tips. Be friendly and concise.",
    });

    return result.toTextStreamResponse();
}
