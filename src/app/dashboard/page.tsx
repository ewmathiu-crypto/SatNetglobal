import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-neutral-900 text-white">
      <nav className="border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">AppLogo</h1>
          <Link href="/" className="text-neutral-400 hover:text-white">
            Sign Out
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-2">Welcome to Your Dashboard</h2>
        <p className="text-neutral-400 mb-8">Manage your account and settings here.</p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-neutral-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Quick Stats</h3>
            <p className="text-neutral-400">Your usage statistics will appear here.</p>
          </div>
          <div className="bg-neutral-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Recent Activity</h3>
            <p className="text-neutral-400">No recent activity to display.</p>
          </div>
        </div>
      </div>
    </main>
  );
}