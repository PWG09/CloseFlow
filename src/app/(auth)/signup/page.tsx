import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white text-sm font-bold">
            CF
          </span>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            Start your free trial
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Demo mode — nothing you type here is sent or saved
          </p>
        </div>

        <form action="/today" className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div>
            <label htmlFor="business-name" className="block text-sm font-medium text-slate-700 mb-1">
              Business name
            </label>
            <input id="business-name"
              type="text"
              placeholder="Premier Auto Detailing"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="industry" className="block text-sm font-medium text-slate-700 mb-1">
              Industry
            </label>
            <select id="industry" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
              <option>Auto detailing</option>
              <option>HVAC</option>
              <option>Plumbing</option>
              <option>Roofing</option>
              <option>Landscaping</option>
              <option>Cleaning</option>
              <option>Other home services</option>
            </select>
          </div>
          <div>
            <label htmlFor="work-email" className="block text-sm font-medium text-slate-700 mb-1">
              Work email
            </label>
            <input id="work-email"
              type="email"
              placeholder="you@business.com"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
              Password
            </label>
            <input id="password"
              type="password"
              placeholder="Min. 8 characters"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button className="flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition">
            Open the demo
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-700">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
