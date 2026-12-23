import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { cn } from "../lib/cn";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  className?: string;
}

export function SearchField({
  value,
  onChange,
  placeholder,
  ariaLabel,
  className,
}: SearchFieldProps) {
  return (
    <div className={cn("group relative w-full", className)}>
      <HugeiconsIcon
        icon={Search01Icon}
        size={17}
        strokeWidth={1.8}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-3 transition-colors duration-150 group-focus-within:text-accent"
        aria-hidden="true"
      />
      <input
        type="search"
        name="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoComplete="off"
        spellCheck={false}
        className="field pl-10 pr-10"
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-control text-ink-3 transition-colors duration-150 hover:bg-accent-soft hover:text-accent"
        >
          <HugeiconsIcon
            icon={Cancel01Icon}
            size={16}
            strokeWidth={1.9}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}
