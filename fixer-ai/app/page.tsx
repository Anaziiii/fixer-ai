"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [reply, setReply] = useState("");
  const [model, setModel] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setReply("");
    setModel("");

    const formData = new FormData();
    formData.append("prompt", prompt);
    if (file) formData.append("image", file);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setReply(data.reply || data.error);
      setModel(data.model || "");
    } catch {
      setReply("Помилка мережі при відправці запиту");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-2xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Fixer AI</h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Опиши проблему або завантаж фото..."
          className="w-full p-3 border rounded bg-transparent"
          rows={3}
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="block text-sm"
        />

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          {loading ? "Аналізую..." : "Відправити"}
        </button>
      </form>

      {model && <p className="text-xs text-gray-500">Модель: {model}</p>}

      {reply && (
        <div className="p-4 border rounded whitespace-pre-wrap">{reply}</div>
      )}
    </main>
  );
}