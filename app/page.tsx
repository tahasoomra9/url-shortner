"use client";

import { useState } from "react";

export default function Home() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState("");
  const [shortenedUrl, setShortenedUrl] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function shortenUrl() {
    const trimmedUrl = originalUrl.trim();

    if (!trimmedUrl) {
      setErrorMessage("Enter a URL to shorten.");
      return;
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(trimmedUrl);
    } catch {
      setErrorMessage("Enter a valid URL starting with http:// or https://.");
      return;
    }

    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      setErrorMessage("Only http:// and https:// URLs can be shortened.");
      return;
    }

    setErrorMessage("");
    setSubmittedUrl(trimmedUrl);
    setShortenedUrl("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/links", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: trimmedUrl }),
      });

      const data: unknown = await response.json();

      if (!response.ok) {
        const serverError =
          typeof data === "object" &&
          data !== null &&
          "error" in data &&
          typeof data.error === "string"
            ? data.error
            : "Unable to shorten this URL. Please try again.";
        setErrorMessage(serverError);
        return;
      }

      if (
        typeof data !== "object" ||
        data === null ||
        !("short_url" in data) ||
        typeof data.short_url !== "string"
      ) {
        setErrorMessage("The server returned an invalid shortened URL.");
        return;
      }

      setShortenedUrl(data.short_url);
      setIsLoading(false);
    } catch {
      setErrorMessage("Unable to reach the server. Check your connection and try again.");
    }
  }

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
              value={originalUrl}
              onChange={(event) => {
                setOriginalUrl(event.target.value);
                setErrorMessage("");
              }}
              className="min-w-0 flex-1 rounded-xl border border-white/[0.06] bg-[#181818] px-4 py-4 text-sm text-white placeholder:text-gray-600 outline-none transition focus:border-white/30 focus:bg-[#1c1c1c]"
            />

            <button
              onClick={shortenUrl}
              disabled= {isLoading}
              className="cursor-pointer rounded-xl bg-white px-7 py-4 text-sm font-semibold text-black transition hover:bg-gray-200 active:scale-[0.98]"
            >

              {isLoading ? "Shortening ... " : "Shorten Url" } <span className="ml-1">→</span>
            </button>
          </div>

          <p className="mt-3 px-1 text-xs text-gray-600">
            Paste your original URL to get started.
          </p>
          {errorMessage && (
            <p className="mt-3 px-1 text-xs text-red-400" role="alert">
              {errorMessage}
            </p>
          )}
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
              {submittedUrl || "Your original URL will appear here"}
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
              {shortenedUrl ? (
                <a
                  href={shortenedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300"
                >
                  {shortenedUrl}
                </a>
              ) : (
                "Your Shorten links will appear here"
              )}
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