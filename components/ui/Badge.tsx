interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline";
}

export default function Badge({ children, variant = "default" }: BadgeProps) {
  const styles =
    variant === "outline"
      ? "border border-gray-300 text-gray-600"
      : "bg-brand-tint text-brand-dark";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles}`}
    >
      {children}
    </span>
  );
}
