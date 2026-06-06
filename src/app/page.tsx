"use client";
import { useState } from "react";

export default function Home() {
  const [showSignup, setShowSignup] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <main className="min-h-screen bg-neutral-900 text-white">
      {showSignup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-neutral-800 p-8 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-2xl font-bold mb-4">Get Started</h3>
            <p className="text-neutral-400 mb-4">Enter your email to begin your free trial</p>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-neutral-700 text-white mb-4"
            />
            <div className="flex gap-2">
              <button
                onClick={() => setShowSignup(false)}
                className="flex-1 border border-neutral-600 py-2 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => alert(`Welcome ${email}! Check your inbox.`)}
                className="flex-1 bg-white text-black py-2 rounded-lg font-semibold"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
      <nav className="border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">AppLogo</h1>
          <div className="flex gap-6">
            <a href="#features" className="hover:text-neutral-300">Features</a>
            <a href="#pricing" className="hover:text-neutral-300">Pricing</a>
            <a href="#about" className="hover:text-neutral-300">About</a>
          </div>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-5xl font-bold mb-4">The Best Software App</h2>
        <p className="text-xl text-neutral-400 mb-8 max-w-2xl mx-auto">
          Transform your workflow with our intuitive, powerful solution. Built for teams who demand excellence.
        </p>
        <div className="flex gap-4 justify-center">
          <button onClick={() => setShowSignup(true)} className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-neutral-200">
            Get Started
          </button>
          <button onClick={() => alert("Demo video would open here")} className="border border-neutral-700 px-8 py-3 rounded-lg font-semibold hover:bg-neutral-800">
            Watch Demo
          </button>
        </div>
      </section>

      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">Features</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard icon="⚡" title="Lightning Fast" desc="Optimized for speed and performance" />
          <FeatureCard icon="🔒" title="Secure" desc="Enterprise-grade security built-in" />
          <FeatureCard icon="📱" title="Cross Platform" desc="Works everywhere you do" />
        </div>
      </section>

      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">Pricing</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <PricingCard plan="Starter" price="$0" features={["Basic features", "Up to 5 users", "1GB storage"]} onChoose={() => setShowSignup(true)} />
          <PricingCard plan="Pro" price="$29" features={["All features", "Unlimited users", "100GB storage"]} highlighted onChoose={() => setShowSignup(true)} />
          <PricingCard plan="Enterprise" price="Custom" features={["Custom solutions", "Dedicated support", "SLA guarantee"]} onChoose={() => setShowSignup(true)} />
        </div>
      </section>

      <footer className="border-t border-neutral-800 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-neutral-500">
          <p>&copy; 2026 AppLogo. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="text-center p-6">
      <div className="text-4xl mb-4">{icon}</div>
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-neutral-400">{desc}</p>
    </div>
  );
}

function PricingCard({ plan, price, features, highlighted, onChoose }: {
  plan: string;
  price: string;
  features: string[];
  highlighted?: boolean;
  onChoose?: () => void;
}) {
  return (
    <div className={`border ${highlighted ? 'border-white' : 'border-neutral-800'} rounded-lg p-8 text-center`}>
      <h4 className="text-2xl font-bold mb-4">{plan}</h4>
      <div className="text-4xl font-bold mb-6">{price}<span className="text-lg text-neutral-400">/mo</span></div>
      <ul className="mb-8 space-y-2">
        {features.map((f) => <li key={f} className="text-neutral-300">{f}</li>)}
      </ul>
      <button onClick={onChoose} className={`w-full py-2 rounded-lg font-semibold ${highlighted ? 'bg-white text-black' : 'border border-neutral-700 hover:bg-neutral-800'}`}>
        Choose {plan}
      </button>
    </div>
  );
}