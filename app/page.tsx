"use client";

import { useState } from "react";

export default function Home() {
  const [originalUrlInput, SetOriginalUrlInput] = useState("");
  const [originalUrlResult, SetOriginalUrlResult] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  async function handleShortenUrl() {


    const response = await fetch("/api/links", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ url: originalUrlInput }),
});

console.log("Fetch successfull: ", originalUrlInput)

const short_Url = await response.json();
console.log("ShortCode: ", short_Url);
setShortUrl(short_Url.short_url);


  }

  const handleClick = () => {
    SetOriginalUrlResult(originalUrlInput);
  };

  return (
    <main className="min-h-screen bg-[#080808] flex items-center justify-center px-5 text-white">
      <div className="w-full max-w-xl">

        {/* Header */}
        <div className="text-center mb-10">

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            URL Shortener
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Shorten long URLs. Share them anywhere.
          </p>
        </div>

        {/* Input Section */}
        <div className="rounded-2xl border border-white/10 bg-[#101010] p-3 shadow-2xl shadow-black/40">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="https://example.com/your-long-url..."
              value={originalUrlInput}
              onChange={(e) => SetOriginalUrlInput(e.target.value)}
              className="min-w-0 flex-1 rounded-xl border border-white/[0.06] bg-[#181818] px-4 py-4 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-white/30 focus:bg-[#1c1c1c]"
            />

            <button
              onClick={() => {
                handleClick();
                handleShortenUrl();
              }}
              
              //onClick={handleClick}
              className="cursor-pointer rounded-xl bg-white px-7 py-4 text-sm font-semibold text-black transition hover:bg-gray-200 active:scale-[0.98]"
            >
              Shorten URL <span className="ml-1">→</span>
            </button>
          </div>

          <p className="mt-3 px-1 text-xs text-gray-600">
            Paste your original URL to get started.
          </p>
        </div>

        {/* Results */}
        <div className="mt-8 space-y-3">

          {/* Original URL */}
          <div className="rounded-2xl border border-white/10 bg-[#101010] p-5 transition hover:border-white/20">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-neutral-500" />
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  Original URL
                </p>
              </div>
              <span className="text-xs text-gray-600">SOURCE</span>
            </div>

            <p className="text-sm leading-relaxed break-all text-gray-300">
              {originalUrlResult || "Your original URL will appear here"}
            </p>
          </div>

          {/* Shortened URL */}
          <div className="rounded-2xl border border-white/10 bg-[#101010] p-5 transition hover:border-white/20">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  Shortened URL
                </p>
              </div>
              <span className="text-xs text-gray-600">RESULT</span>
            </div>

            <p className="text-sm text-gray-600">
              {shortUrl}
            </p>
          </div>

        </div>

        {/* Footer */}
        <p className="mt-10 text-center text-xs text-gray-700">
          Simple links. Less clutter.
        </p>

      </div>
    </main>
  );
}