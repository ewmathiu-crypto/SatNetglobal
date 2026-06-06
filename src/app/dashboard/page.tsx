import Link from "next/link";

export default function DashboardPage() {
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
          <h2 className="text-3xl font-bold">Dashboard</h2>
          <Link href="/" className="text-neutral-400 hover:text-white">Sign Out</Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Users" value="0" icon="👥" />
          <StatCard title="Projects" value="0" icon="📁" />
          <StatCard title="Tasks" value="0" icon="✅" />
        </div>

        <div className="bg-neutral-800 rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
          <p className="text-neutral-400">No recent activity. Start by creating your first project.</p>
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

function StatCard({ title, value, icon }: { title: string; value: string; icon: string }) {
  return (
    <div className="bg-neutral-800 p-6 rounded-lg">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-neutral-400">{title}</div>
    </div>
  );
}