import DashboardLayout from "../layouts/DashboardLayout";

const ComingSoonPage = ({ title, description }) => {
  return (
    <DashboardLayout>
      <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-2xl rounded-[32px] border border-orange-100 bg-white/90 p-10 text-center shadow-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-600 font-semibold">
            Coming soon
          </p>

          <h1 className="mt-5 text-4xl font-black !text-black sm:text-5xl">
            {title}
          </h1>

          <p className="mt-4 text-base leading-7 text-slate-600">
            {description}
          </p>

          <div className="mt-8 rounded-3xl bg-amber-50 p-6 text-left text-sm text-slate-700">
            <p className="font-semibold text-slate-900">What to expect</p>
            <ul className="mt-3 space-y-2 list-disc pl-5">
              <li>Fresh dashboard reports and analytics.</li>
              <li>Flexible settings and team management tools.</li>
              <li>Improved filters, charts, and access controls.</li>
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ComingSoonPage;
