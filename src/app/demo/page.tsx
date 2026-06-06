"use client";
import Link from "next/link";

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-neutral-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-6">
        <Link href="/" className="text-neutral-400 hover:text-white mb-4 inline-block">
          ← Back to Home
        </Link>
      </div>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-4xl font-bold mb-6">Watch Demo</h1>
        <div className="bg-neutral-800 rounded-lg aspect-video flex items-center justify-center mb-6 overflow-hidden">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            className="w-full h-full"
            allowFullScreen
            title="Demo video"
          />
        </div>
        <p className="text-neutral-400">See how our software transforms your workflow in under 2 minutes.</p>
      </div>
    </main>
  );
}