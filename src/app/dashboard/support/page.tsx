import Link from "next/link";

export default function SupportPage() {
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
          <h2 className="text-3xl font-bold">Support</h2>
          <Link href="/" className="text-neutral-400 hover:text-white">Sign Out</Link>
        </div>

        <div className="space-y-6">
          <div className="bg-neutral-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">FAQ</h3>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#" className="hover:text-white">How do I reset my password?</a></li>
              <li><a href="#" className="hover:text-white">How do I upgrade my plan?</a></li>
            </ul>
          </div>
          <div className="bg-neutral-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Contact Us</h3>
            <p className="text-neutral-400">support@example.com</p>
          </div>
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