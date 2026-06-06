"use client";
import Link from "next/link";
import { useState } from "react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    publicProfile: false,
    activityStatus: true
  });
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = () => {
    alert("Account deleted. You have been signed out.");
    window.location.href = "/";
  };

  return (
    <main className="min-h-screen bg-neutral-900 text-white flex">
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-neutral-800 p-6 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4 text-red-400">Delete Account?</h3>
            <p className="text-neutral-400 mb-4">This action cannot be undone. All your data will be permanently deleted.</p>
            <div className="flex gap-2">
              <button onClick={() => setShowConfirm(false)} className="flex-1 border border-neutral-600 py-2 rounded-lg">
                Cancel
              </button>
              <button onClick={handleDelete} className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold">
                Delete Account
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
          <h2 className="text-3xl font-bold">Settings</h2>
          <Link href="/" className="text-neutral-400 hover:text-white">Sign Out</Link>
        </div>

        <div className="space-y-6">
          <SettingsSection title="Notifications">
            <ToggleItem checked={settings.emailNotifications} onChange={() => setSettings(s => ({ ...s, emailNotifications: !s.emailNotifications }))}>
              Enable email notifications
            </ToggleItem>
            <ToggleItem checked={settings.pushNotifications} onChange={() => setSettings(s => ({ ...s, pushNotifications: !s.pushNotifications }))}>
              Enable push notifications
            </ToggleItem>
          </SettingsSection>
          <SettingsSection title="Privacy">
            <ToggleItem checked={settings.publicProfile} onChange={() => setSettings(s => ({ ...s, publicProfile: !s.publicProfile }))}>
              Public profile
            </ToggleItem>
            <ToggleItem checked={settings.activityStatus} onChange={() => setSettings(s => ({ ...s, activityStatus: !s.activityStatus }))}>
              Show activity status
            </ToggleItem>
          </SettingsSection>
          <SettingsSection title="Account">
            <button onClick={() => setShowConfirm(true)} className="text-red-400 hover:text-red-300">
              Delete Account
            </button>
          </SettingsSection>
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

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-neutral-800 p-6 rounded-lg">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function ToggleItem({ children, checked, onChange }: { 
  children: React.ReactNode; 
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center justify-between p-3 bg-neutral-700 rounded-lg cursor-pointer">
      <span>{children}</span>
      <input type="checkbox" checked={checked} onChange={onChange} className="toggle" />
    </label>
  );
}