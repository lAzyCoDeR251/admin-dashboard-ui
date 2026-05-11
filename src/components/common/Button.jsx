const Button = ({
  children,
  loading,
  className = "",
  ...props
}) => {
  return (
    <button
      disabled={loading}
      className={`
        w-full rounded-xl bg-blue-600 px-4 py-3
        font-semibold text-white transition
        hover:bg-blue-700 disabled:opacity-70
        ${className}
      `}
      {...props}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
};

export default Button;