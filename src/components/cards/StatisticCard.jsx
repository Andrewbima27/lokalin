
const tones = {
  green: "bg-[#E8F4EB] text-[#246B4B]",
  orange: "bg-[#FFF4DF] text-[#A66A12]",
  blue: "bg-blue-50 text-blue-700",
  purple: "bg-purple-50 text-purple-700",
};

const trendStyles = {
  positive: "text-[#246B4B]",
  negative: "text-red-600",
  neutral: "text-[#68756D]",
};

export default function StatisticCard({
  label,
  value,
  icon: Icon,
  helperText,
  trendText,
  trendTone = "neutral",
  tone = "green",
  className = "",
}) {
  return (
    <article className={`
      rounded-2xl border border-[#E5EBE6]
      bg-white p-5 transition-shadow
      hover:shadow-sm
      ${className}
    `}>

      <div className="flex items-start justify-between gap-3">

        <div className="min-w-0">

          <p className="text-sm font-medium text-[#68756D]">
            {label}
          </p>

          <h3 className="
            mt-3 font-heading text-2xl
            font-bold text-[#202A24]
            break-words
          ">
            {value ?? "Belum tersedia"}
          </h3>

        </div>

        {Icon && (
          <div className={`
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl
            ${tones[tone] || tones.green}
          `}>
            <Icon size={21} aria-hidden="true" />
          </div>
        )}

      </div>

      {(helperText || trendText) && (
        <div className="mt-4 border-t border-[#E5EBE6] pt-3">

          {helperText && (
            <p className="text-xs text-[#68756D]">
              {helperText}
            </p>
          )}

          {trendText && (
            <p className={`
              mt-1 text-xs font-semibold
              ${trendStyles[trendTone] || trendStyles.neutral}
            `}>
              {trendText}
            </p>
          )}

        </div>
      )}

    </article>
  );
}
