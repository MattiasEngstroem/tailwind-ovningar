type ButtonProps = {
  label: string;
  variant?: "primary" | "secondary" | "danger";
};

export function Button({ label, variant = "primary" }: ButtonProps) {
  const variants = {
    primary: "bg-blue-400 text-white hover:bg-blue-800",
    secondary: "bg-white text-blue-500 border-2 border-blue-500",
    danger: "bg-red-200 text-white hover:bg-red-700",
  };
  return (
    <button className={`px-4 py-2 rounded-md font-bold ${variants[variant]}`}>
      {label}
    </button>
  );
}
