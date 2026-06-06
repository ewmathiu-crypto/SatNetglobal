"use client";
import Link from "next/link";
import { useState } from "react";

export default function BillingPage() {
  const [showPayment, setShowPayment] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [upgraded, setUpgraded] = useState(false);

  return (
    <main className="min-h-screen bg-neutral-900 text-white flex">
      {showPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-neutral-800 p-6 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4">Add Payment Method</h3>
            <input
              placeholder="Card number"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-neutral-700 text-white mb-4"
            />
            <div className="flex gap-2">
              <button onClick={() => setShowPayment(false)} className="flex-1 border border-neutral-600 py-2 rounded-lg">
                Cancel
              </button>
              <button onClick={() => setShowPayment(false)} className="flex-1 bg-white text-black py-2 rounded-lg font-semibold">
                Add Card
              </button>
            </div>
          </div>
        </div>
      )}

      {showUpgrade && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-neutral-800 p-6 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4">Upgrade to Pro</h3>
            <p className="text-neutral-400 mb-4">Unlock unlimited projects, advanced analytics, and priority support.</p>
            <div className="flex gap-2">
              <button onClick={() => setShowUpgrade(false)} className="flex-1 border border-neutral-600 py-2 rounded-lg">
                Cancel
              </button>
              <button onClick={() => { setUpgraded(true); setShowUpgrade(false); }} className="flex-1 bg-white text-black py-2 rounded-lg font-semibold">
                Confirm Upgrade
              </button>
            </div>
          </div>
        </div>
      )}

      <aside className="w-64 border-r border-neutral-800 p-6">
        <h1 className="text-xl font-bold mb-8">AppLogo</h1>
        <nav className="space-y-2">
          <NavItem href="/dashboard" icon="🏠">Dashboard</NavItem>
          <NavItem href="/dashboard/profile" icon="👤">Profile</NavItem>
          <NavItem href="/dashboard/settings" icon="⚙️">Settings</NavItem>
          <NavItem href="/dashboard/billing" icon="💳">Billing</NavItem>
          <NavItem href="/dashboard/analytics" icon="📊">Analytics</NavItem>
          <NavItem href="/dashboard/integrations" icon="🔗">Integrations</NavItem>
          <NavItem href="/dashboard/support" icon="❓">Support</NavItem>
        </nav>
      </aside>

      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Billing</h2>
          <Link href="/" className="text-neutral-400 hover:text-white">Sign Out</Link>
        </div>

        <div className="bg-neutral-800 p-6 rounded-lg mb-6">
          <h3 className="text-xl font-semibold mb-2">Current Plan: {upgraded ? "Pro" : "Free"}</h3>
          <p className="text-neutral-400 mb-4">{upgraded ? "$29/month - All features unlocked!" : "Basic features with limited usage."}</p>
          {!upgraded && (
            <button onClick={() => setShowUpgrade(true)} className="bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-neutral-200">
              Upgrade to Pro
            </button>
          )}
        </div>

        <div className="bg-neutral-800 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Payment Methods</h3>
          {upgraded ? (
            <button onClick={() => setShowPayment(true)} className="border border-neutral-600 px-4 py-2 rounded-lg hover:bg-neutral-700">
              + Add Payment Method
            </button>
          ) : (
            <p className="text-neutral-400">Upgrade to add payment methods.</p>
          )}
        </div>
      </div>
    </main>
  );
}

function NavItem({ href, icon, children }: { href: string; icon: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-neutral-800 text-neutral-300 hover:text-white">
      <span>{icon}</span>
      <span>{children}</span>
    </Link>
  );
}