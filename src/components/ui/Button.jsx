const variants = {
  primary:
    "bg-[#246B4B] text-white hover:bg-[#1B543A] active:bg-[#174B38]",

  secondary:
    "bg-[#E8F4EB] text-[#246B4B] hover:bg-[#DCEDE0] active:bg-[#D0E5D6]",

  outline:
    "border border-[#E5EBE6] bg-white text-[#202A24] hover:bg-[#F7F5EF] active:bg-[#ECEFEA]",

  ghost:
    "bg-transparent text-[#246B4B] hover:bg-[#E8F4EB] active:bg-[#DCEDE0]",

  danger:
    "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
};

const sizes = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-[10px]
        font-semibold
        transition-colors duration-200
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#246B4B]
        focus-visible:ring-offset-2
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
