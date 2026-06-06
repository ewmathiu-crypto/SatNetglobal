export default function SignupPage() {
  return (
    <main className="min-h-screen bg-neutral-900 text-white flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <h1 className="text-3xl font-bold mb-6">Sign Up</h1>
        <form className="space-y-4">
          <div>
            <label className="block mb-2">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-lg bg-neutral-800 text-white"
              required
            />
          </div>
          <div>
            <label className="block mb-2">Password</label>
            <input
              type="password"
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