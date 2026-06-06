"use client";
import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-neutral-900 text-white flex items-center justify-center">
        <div className="max-w-md w-full mx-4 text-center">
          <h1 className="text-3xl font-bold mb-4">Account Created!</h1>
          <p className="text-neutral-400 mb-6">Your account has been created successfully. Check your email for confirmation.</p>
          <Link href="/" className="bg-white text-black px-6 py-2 rounded-lg inline-block">
            Go to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-900 text-white flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <Link href="/" className="text-neutral-400 hover:text-white mb-4 inline-block">
          ← Back to Home
        </Link>
        <h1 className="text-3xl font-bold mb-6">Sign Up</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-neutral-800 text-white"
              required
            />
          </div>
          <div>
            <label className="block mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-neutral-800 text-white"
              required
            />
          </div>
          <button type="submit" className="w-full bg-white text-black py-2 rounded-lg font-semibold">
            Create Account
          </button>
        </form>
      </div>
    </main>
  );
}