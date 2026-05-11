import DashboardLayout from "../layouts/DashboardLayout";

const stats = [
  { label: "Active users", value: "1,248", hint: "+18% this month" },
  { label: "New signups", value: "84", hint: "+24% from last week" },
  { label: "Open tickets", value: "12", hint: "Stable" },
  { label: "Server uptime", value: "99.98%", hint: "All systems nominal" },
];

const DashboardPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6 mb-10">
        <section className="rounded-[32px] border border-orange-100 bg-white/95 p-8 shadow-[0_24px_80px_-48px_rgba(251,191,36,0.45)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-amber-600 font-semibold">
                Welcome back
              </p>
              <h1 className="mt-3 text-3xl font-extrabold !text-stone-400 md:text-4xl">
                Admin dashboard overview
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                Monitor your users, activity, and system health at a glance. Everything you need for managing the app is available here.
              </p>
            </div>
            <div className="rounded-3xl bg-amber-500/10 px-4 py-3 text-sm font-semibold text-amber-700 sm:px-5 sm:py-4">
              <p>Next release</p>
              <p className="mt-1 text-base font-bold text-slate-900">Performance analytics & team settings</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-stone-400 font-semibold">
                {item.label}
              </p>
              <p className="mt-4 text-3xl font-extrabold text-slate-900">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-slate-500">{item.hint}</p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold !text-stone-400">Quick actions</h2>
              <p className="mt-2 text-sm text-slate-600">Jump into the most common admin tasks.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-2xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600">
                Add user
              </button>
              <button className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                Review reports
              </button>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;