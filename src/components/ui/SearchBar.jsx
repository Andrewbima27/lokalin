import { Search } from "lucide-react";
import Input from "./Input";
import Button from "./Button";

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  label = "Cari produk atau toko",
  placeholder = "Cari sesuatu...",
  className = "",
}) {
  function handleSubmit(e) {
    e.preventDefault();
    onSubmit?.(value.trim());
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full items-end gap-2 ${className}`}
    >
      <Input
        label={label}
        leftIcon={Search}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1"
      />

      <Button type="submit" size="md" className="shrink-0">
        Cari
      </Button>
    </form>
  );
}
