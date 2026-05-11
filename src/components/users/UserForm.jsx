import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "../../validations/userSchema";

const UserForm = ({
  defaultValues,
  onSubmit,
  submitLabel = "Save user",
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm({
    resolver: zodResolver(userSchema),
    defaultValues,
    mode: "onTouched",
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
      noValidate
    >
      {isSubmitted && Object.keys(errors).length > 0 && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Please fix the highlighted fields before continuing.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">
            Name
          </span>
          <input
            {...register("name")}
            placeholder="Jane Doe"
            aria-invalid={errors.name ? "true" : "false"}
            className={`w-full rounded-3xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-2 ${
              errors.name
                ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-200"
                : "border-slate-200 bg-slate-50 focus:border-amber-300 focus:ring-amber-200"
            }`}
          />
          {errors.name && (
            <p className="text-sm text-red-600">
              {errors.name.message}
            </p>
          )}
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">
            Email
          </span>
          <input
            {...register("email")}
            placeholder="jane@example.com"
            aria-invalid={errors.email ? "true" : "false"}
            className={`w-full rounded-3xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-200"
                : "border-slate-200 bg-slate-50 focus:border-amber-300 focus:ring-amber-200"
            }`}
          />
          {errors.email && (
            <p className="text-sm text-red-600">
              {errors.email.message}
            </p>
          )}
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-semibold text-slate-700">
          Phone
        </span>
        <input
          {...register("phone")}
          placeholder="0123456789"
          aria-invalid={errors.phone ? "true" : "false"}
          className={`w-full rounded-3xl border px-4 py-3 text-sm transition focus:outline-none focus:ring-2 ${
            errors.phone
              ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-200"
              : "border-slate-200 bg-slate-50 focus:border-amber-300 focus:ring-amber-200"
          }`}
        />
        {errors.phone && (
          <p className="text-sm text-red-600">
            {errors.phone.message}
          </p>
        )}
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center lg:mt-5 rounded-3xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default UserForm;