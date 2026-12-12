export default function StatisticCard({ label, value, icon: Icon }) {
  return (
    <article>
      <p className="flex items-center gap-2 text-sm">
        {Icon && <Icon size={18} aria-hidden="true"/>}
        {label}
      </p>
      <strong className="mt-2 block text-2xl tracking-tight tabular-nums sm:text-3xl">
        {value ?? "Belum tersedia"}
      </strong>
    </article>
  );
}
