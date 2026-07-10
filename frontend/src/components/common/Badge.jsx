const variants = {
  success: "bg-green-100 text-green-700",

  danger: "bg-red-100 text-red-700",

  warning: "bg-amber-100 text-amber-700",

  info: "bg-blue-100 text-blue-700",
};

const Badge = ({
  children,
  variant = "info",
}) => {
  return (
    <span
      className={`
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        ${variants[variant]}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;