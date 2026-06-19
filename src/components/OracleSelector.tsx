import { ORACLES } from "@/lib/oracleData";

type OracleSelectorProps = {
  selectedId: string;
  error?: string;
  onSelect: (id: string) => void;
};

export function OracleSelector({
  selectedId,
  error,
  onSelect,
}: OracleSelectorProps) {
  return (
    <fieldset aria-describedby={error ? "oracle-error" : undefined}>
      <legend className="field-label">Choose your oracle</legend>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {ORACLES.map((oracle) => {
          const selected = selectedId === oracle.id;

          return (
            <button
              key={oracle.id}
              type="button"
              aria-pressed={selected}
              className={`oracle-option min-h-32 border-2 border-black p-4 text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#3157d5] ${
                selected
                  ? "oracle-option-selected translate-x-[-2px] translate-y-[-2px] bg-[#c9ff35] shadow-[5px_5px_0_#151515]"
                  : "bg-[#f8f2e3]"
              }`}
              onClick={() => onSelect(oracle.id)}
            >
              <span aria-hidden="true" className="block text-3xl leading-none">
                {oracle.emoji}
              </span>
              <span className="mt-3 block text-[0.8rem] font-black uppercase leading-[1.08]">
                {oracle.name}
              </span>
              <span className="mt-2 block text-xs font-medium leading-snug text-[#68665d]">
                {oracle.description}
              </span>
            </button>
          );
        })}
      </div>
      {error ? (
        <p id="oracle-error" className="mt-2 text-sm font-bold text-red-800">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
