import { ChevronDown } from "./icons.tsx";

export interface FilterState {
  type: string;
  brand: string;
  body: string;
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-1 flex-col gap-1.5">
      <span className="text-[11px] font-medium tracking-[0.18em] text-night/55 uppercase">
        {label}
      </span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none border border-night/15 bg-paper px-4 py-3 pr-10 text-sm text-ink outline-none transition-colors focus:border-night/40"
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-night/50" />
      </div>
    </label>
  );
}

export function Filters({
  state,
  onChange,
  onReset,
  types,
  brands,
  bodies,
}: {
  state: FilterState;
  onChange: (s: FilterState) => void;
  onReset: () => void;
  types: string[];
  brands: string[];
  bodies: string[];
}) {
  return (
    <div className="bg-gold/90 p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <Select
          label="Тип"
          value={state.type}
          options={types}
          onChange={(v) => onChange({ ...state, type: v })}
        />
        <Select
          label="Марка"
          value={state.brand}
          options={brands}
          onChange={(v) => onChange({ ...state, brand: v })}
        />
        <Select
          label="Кузов"
          value={state.body}
          options={bodies}
          onChange={(v) => onChange({ ...state, body: v })}
        />
        <button
          type="button"
          onClick={onReset}
          className="py-3 text-sm font-medium text-night/70 underline-offset-4 transition-colors hover:text-night hover:underline"
        >
          Сбросить
        </button>
      </div>
    </div>
  );
}
