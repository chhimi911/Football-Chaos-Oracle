import { forwardRef } from "react";
import type { PredictionResult } from "@/lib/types";

type PredictionCardProps = {
  result: PredictionResult;
};

const AGED_LABELS = {
  unset: "",
  "aged-well": "Aged Well ✓",
  "aged-terribly": "Aged Terribly ✕",
};

export const PredictionCard = forwardRef<HTMLDivElement, PredictionCardProps>(
  function PredictionCard({ result }, ref) {
    return (
      <div
        ref={ref}
        className="receipt-edge mx-auto w-full max-w-[560px] bg-[#fffdf5] px-5 py-8 text-[#151515] shadow-[10px_10px_0_#3157d5] sm:px-8 sm:py-10"
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-black pb-4">
          <div>
            <p className="display-type text-3xl leading-none sm:text-4xl">
              Football
              <br />
              Chaos Oracle
            </p>
            <p className="mt-2 text-[10px] font-black uppercase tracking-[0.22em]">
              Match receipt / {result.id}
            </p>
          </div>
          <div className="text-right">
            <span aria-hidden="true" className="text-4xl sm:text-5xl">
              {result.oracleType.emoji}
            </span>
            <p className="mt-1 max-w-28 text-[10px] font-black uppercase leading-tight">
              {result.oracleType.name}
            </p>
          </div>
        </div>

        {result.groupName ? (
          <p className="mt-4 text-center text-[11px] font-black uppercase tracking-[0.16em] text-[#3157d5]">
            Prepared for {result.groupName}
          </p>
        ) : null}

        <div className="py-6 text-center">
          <p className="text-xs font-black uppercase tracking-[0.16em]">
            {result.teamA} vs {result.teamB}
          </p>
          <p className="display-type mt-2 text-5xl leading-none sm:text-7xl">
            {result.scoreA}–{result.scoreB}
          </p>
          <p className="mt-3 text-sm font-black uppercase">
            The oracle picks{" "}
            <span className="bg-[#c9ff35] px-1">{result.winner}</span>
          </p>
        </div>

        <dl className="border-y-2 border-dashed border-black py-5 text-sm">
          <div className="grid gap-1 sm:grid-cols-[118px_1fr] sm:gap-4">
            <dt className="text-[10px] font-black uppercase tracking-[0.13em]">
              Chaos event
            </dt>
            <dd className="font-bold leading-snug">{result.chaosEvent}</dd>
          </div>
          <div className="mt-4 grid gap-1 sm:grid-cols-[118px_1fr] sm:gap-4">
            <dt className="text-[10px] font-black uppercase tracking-[0.13em]">
              Losing excuse
            </dt>
            <dd className="font-bold leading-snug">“{result.losingExcuse}”</dd>
          </div>
        </dl>

        <div className="py-5">
          <div className="flex items-end justify-between gap-4">
            <p className="text-[10px] font-black uppercase tracking-[0.13em]">
              Confidence
            </p>
            <p className="text-right text-sm font-black">
              {result.confidence}% {result.confidenceLabel}
            </p>
          </div>
          <div
            className="mt-2 h-5 border-2 border-black bg-white p-0.5"
            role="meter"
            aria-label={`Oracle confidence: ${result.confidence}% ${result.confidenceLabel}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={result.confidence}
          >
            <div
              className="h-full bg-[#ff6f61]"
              style={{ width: `${result.confidence}%` }}
            />
          </div>
        </div>

        <blockquote className="border-l-8 border-[#3157d5] bg-[#c9ff35] px-4 py-3 text-lg font-black leading-tight">
          “{result.oracleQuote}”
        </blockquote>

        <div className="mt-5 flex min-h-8 items-end justify-between gap-3">
          <p className="max-w-64 text-[9px] font-bold uppercase leading-tight tracking-[0.08em]">
            For fun only. Not real odds. Unofficial fan-made game.
          </p>
          {result.agedStatus !== "unset" ? (
            <p
              className={`rotate-[-3deg] border-2 border-black px-2 py-1 text-xs font-black uppercase ${
                result.agedStatus === "aged-well"
                  ? "bg-[#c9ff35]"
                  : "bg-[#ff6f61]"
              }`}
            >
              {AGED_LABELS[result.agedStatus]}
            </p>
          ) : null}
        </div>
      </div>
    );
  },
);
