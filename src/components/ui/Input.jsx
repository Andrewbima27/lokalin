
import { useId } from "react";

export default function Input({
  label,
  error,
  helperText,
  leftIcon: LeftIcon,
  className = "",
  inputClassName = "",
  id,
  required = false,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;

  const descriptionId = `${inputId}-description`;

  return (
    <div className={`w-full ${className}`}>

      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-semibold text-[#202A24]"
        >
          {label}

          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <div className="relative">

        {LeftIcon && (
          <LeftIcon
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#68756D]"
          />
        )}

        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error || helperText ? descriptionId : undefined
          }
          required={required}
          className={`
            h-11 w-full rounded-[10px]
            border bg-white px-4
            text-sm text-[#202A24]
            placeholder:text-[#A0AAA3]
            outline-none transition
            focus:border-[#246B4B]
            focus:ring-2 focus:ring-[#246B4B]/10
            disabled:cursor-not-allowed disabled:bg-[#F7F5EF]
            ${LeftIcon ? "pl-10" : ""}
            ${error ? "border-red-500 focus:border-red-500" : "border-[#E5EBE6]"}
            ${inputClassName}
          `}
          {...props}
        />

      </div>

      {(error || helperText) && (
        <p
          id={descriptionId}
          className={`mt-1.5 text-xs ${
            error ? "text-red-500" : "text-[#68756D]"
          }`}
        >
          {error || helperText}
        </p>
      )}

    </div>
  );
}
