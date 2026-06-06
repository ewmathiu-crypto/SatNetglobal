import Link from "next/link";

export default function IntegrationsPage() {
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
          <h2 className="text-3xl font-bold">Integrations</h2>
          <Link href="/" className="text-neutral-400 hover:text-white">Sign Out</Link>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <IntegrationCard name="Slack" icon="💬" connected={false} />
          <IntegrationCard name="GitHub" icon="🐙" connected={false} />
          <IntegrationCard name="Google Drive" icon="📊" connected={false} />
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

function IntegrationCard({ name, icon, connected }: { name: string; icon: string; connected: boolean }) {
  return (
    <div className="bg-neutral-800 p-6 rounded-lg flex justify-between items-center">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <span className="font-semibold">{name}</span>
      </div>
      <button className={`px-4 py-1 rounded-lg text-sm ${connected ? 'bg-neutral-700' : 'bg-white text-black'}`}>
        {connected ? 'Connected' : 'Connect'}
      </button>
    </div>
  );
}