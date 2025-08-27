function Input({ ...props }) {
  return (
    <input
      {...props}
      className="w-full border border-slate-300 outline-indigo-500 px-4 py-2 rounded-md focus:ring-2 focus:ring-indigo-200"
    />
  );
}

export default Input;
