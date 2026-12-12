
const statusConfig = {
  open: { label: "Buka", color: "bg-white text-primary", dot: "bg-primary" },
  closed: { label: "Tutup", color: "bg-white text-red-700", dot: "bg-red-700" },
  unknown: { label: "Stok belum diketahui", color: "bg-gray-100 text-gray-600", dot: "bg-gray-500" },
  available: {
    label: "Tersedia",
    color: "bg-[#E8F4EB] text-[#246B4B]",
    dot: "bg-[#246B4B]",
  },
  "low-stock": {
    label: "Stok menipis",
    color: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  "out-of-stock": {
    label: "Stok habis",
    color: "bg-red-50 text-red-700",
    dot: "bg-red-500",
  },
  pending: {
    label: "Menunggu",
    color: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  processing: {
    label: "Diproses",
    color: "bg-blue-50 text-blue-700",
    dot: "bg-blue-500",
  },
  ready: {
    label: "Siap diambil",
    color: "bg-purple-50 text-purple-700",
    dot: "bg-purple-500",
  },
  completed: {
    label: "Selesai",
    color: "bg-[#E8F4EB] text-[#246B4B]",
    dot: "bg-[#246B4B]",
  },
  cancelled: {
    label: "Dibatalkan",
    color: "bg-red-50 text-red-700",
    dot: "bg-red-500",
  },
  paid: {
    label: "Dibayar",
    color: "bg-[#E8F4EB] text-[#246B4B]",
    dot: "bg-[#246B4B]",
  },
  unpaid: {
    label: "Belum dibayar",
    color: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
};

export default function StatusBadge({
  status,
  label,
  size = "md",
}) {
  const normalizedStatus = String(status || "")
    .toLowerCase()
    .replace(/_/g, "-");

  const config = statusConfig[normalizedStatus] || {
    label: "Tidak diketahui",
    color: "bg-gray-100 text-gray-600",
    dot: "bg-gray-500",
  };

  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-2.5 py-1.5 text-xs",
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        rounded-full font-semibold max-w-full
        ${config.color}
        ${sizes[size] || sizes.md}
      `}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${config.dot}`}
      />

      {label || config.label}
    </span>
  );
}
