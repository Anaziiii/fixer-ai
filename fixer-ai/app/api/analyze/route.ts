import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({});

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const prompt =
      (formData.get("prompt") as string) ||
      "Ти професійний спеціаліст, який займається ремонтом і обслуговуванням, допомогаєш користувачам правильно вирішувати проблеми з їхніми пристроями.";
    const file = formData.get("image") as File | null;

    const contents: any[] = [prompt];

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const base64Data = Buffer.from(bytes).toString("base64");

      contents.push({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    }

    let response;
    let requestedModel = "gemini-4-hydrogen";

    console.log(`Відправляю запит до: ${requestedModel}...`);

    try {
      response = await ai.models.generateContent({
        model: requestedModel,
        contents,
      });
    } catch (err: any) {
      if (err?.status === 503 || err?.message?.includes("503")) {
        requestedModel = "gemini-3.5-flash-lite";
        console.log(
          `503 на основній моделі. Перемикаюсь на: ${requestedModel}...`
        );
        response = await ai.models.generateContent({
          model: requestedModel,
          contents,
        });
      } else {
        throw err;
      }
    }

    const actualModel = response.modelVersion || requestedModel;
    console.log(`Відповідь отримано від: ${actualModel}`);

    return NextResponse.json({
      reply: response.text,
      model: actualModel,
    });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    return NextResponse.json(
      { error: error.message || "Помилка при зверненні до Gemini"},
      { status: 500 }
    );
  }
}