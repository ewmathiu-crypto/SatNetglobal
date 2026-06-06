import Link from "next/link";

export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-neutral-900 text-white flex">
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
            <ToggleItem>Enable email notifications</ToggleItem>
            <ToggleItem>Enable push notifications</ToggleItem>
          </SettingsSection>
          <SettingsSection title="Privacy">
            <ToggleItem>Public profile</ToggleItem>
            <ToggleItem>Show activity status</ToggleItem>
          </SettingsSection>
          <SettingsSection title="Account">
            <button className="text-red-400 hover:text-red-300">Delete Account</button>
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

function ToggleItem({ children }: { children: React.ReactNode }) {
  return (
    <label className="flex items-center justify-between p-3 bg-neutral-700 rounded-lg cursor-pointer">
      <span>{children}</span>
      <input type="checkbox" className="toggle" defaultChecked />
    </label>
  );
}