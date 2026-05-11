import UserForm from "./UserForm";

const UserModal = ({
  isOpen,
  onClose,
  onSave,
  user,
  viewOnly = false,
}) => {
  if (!isOpen) return null;

  const title = viewOnly
    ? "View user"
    : user
    ? "Edit user"
    : "Add user";

  const description = viewOnly
    ? "Review user information in read-only mode."
    : user
    ? "Update user details and save changes."
    : "Fill in the user information to add a new member to the platform.";
  const defaultValues = {
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
      <div
        className="absolute inset-0"
        onClick={onClose}
      />

      <div className="relative w-full max-w-3xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl">
        <div className="bg-amber-50 px-6 py-5 sm:px-8 sm:py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-amber-600 font-semibold">
                {user ? "Edit user" : "New user"}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold !text-black">
                {title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                {description}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm transition hover:bg-slate-100"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {viewOnly ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Name
                </p>
                <p className="mt-3 text-base font-semibold text-slate-900">
                  {user?.name || "-"}
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Email
                </p>
                <p className="mt-3 text-base font-semibold text-slate-900">
                  {user?.email || "-"}
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:col-span-2">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Phone
                </p>
                <p className="mt-3 text-base font-semibold text-slate-900">
                  {user?.phone || "-"}
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:col-span-2">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Company
                </p>
                <p className="mt-3 text-base font-semibold text-slate-900">
                  {user?.company?.name || "N/A"}
                </p>
              </div>

              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <UserForm
              defaultValues={defaultValues}
              onSubmit={(values) => onSave(values)}
              submitLabel={user ? "Update user" : "Save user"}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default UserModal;