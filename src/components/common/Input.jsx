const Input = ({
  label,
  error,
  type = "text",
  className = "",
  ...props
}) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type={type}
        className={`
          w-full rounded-xl border border-slate-300
          px-4 py-3 outline-none transition
          focus:border-blue-500 focus:ring-4 focus:ring-blue-100
          ${className}
        `}
        {...props}
      />

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;