interface AwardProps {
  type: "junior" | "senior";
  size?: "sm" | "md" | "lg";
}

export function Award({ type, size = "md" }: AwardProps) {
  const sizeClasses = {
    sm: "size-6",
    md: "size-10",
    lg: "size-14",
  };

  const centerSizeClasses = {
    sm: "size-3",
    md: "size-5",
    lg: "size-7",
  };

  const centerColor = type === "junior" ? "bg-yellow-400" : "bg-blue-500";

  return (
    <div
      className={`${sizeClasses[size]} rounded-full bg-gray-900 flex items-center justify-center shadow-lg border-2 border-gray-700`}
    >
      <div className={`${centerSizeClasses[size]} rounded-full ${centerColor}`} />
    </div>
  );
}
