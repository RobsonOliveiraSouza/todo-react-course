function Button({ variant = "primary", children, ...props }) {
  const base =
    "px-4 py-2 rounded-md font-medium transition-colors duration-200 focus:outline-none";

  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    secondary: "bg-slate-200 text-slate-700 hover:bg-slate-300",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };

  return (
    <button {...props} className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  );
}

export default Button;
