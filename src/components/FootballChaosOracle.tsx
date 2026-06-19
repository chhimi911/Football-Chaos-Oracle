"use client";

import { useRef, useState } from "react";
import { HowBuilt } from "@/components/HowBuilt";
import { OracleSelector } from "@/components/OracleSelector";
import { PredictionCard } from "@/components/PredictionCard";
import { copyText } from "@/lib/copyText";
import { downloadCardAsPng } from "@/lib/exportCard";
import {
  generatePrediction,
  predictionToText,
} from "@/lib/generatePrediction";
import type { AgedStatus, PredictionInput, PredictionResult } from "@/lib/types";
import {
  hasValidationErrors,
  validatePredictionInput,
  type ValidationErrors,
} from "@/lib/validation";

const INITIAL_INPUT: PredictionInput = {
  teamA: "",
  teamB: "",
  groupName: "",
  oracleTypeId: "duck",
};

type Notice = {
  tone: "success" | "error";
  text: string;
} | null;

export function FootballChaosOracle() {
  const [input, setInput] = useState<PredictionInput>(INITIAL_INPUT);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [isExporting, setIsExporting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  function updateInput(field: keyof PredictionInput, value: string) {
    setInput((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setNotice(null);
  }

  function createPrediction() {
    const nextErrors = validatePredictionInput(input);
    setErrors(nextErrors);
    setNotice(null);

    if (hasValidationErrors(nextErrors)) {
      return;
    }

    setResult(generatePrediction(input));
    window.setTimeout(() => {
      document
        .getElementById("prediction-heading")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }

  function setAgedStatus(status: AgedStatus) {
    setResult((current) =>
      current
        ? {
            ...current,
            agedStatus: current.agedStatus === status ? "unset" : status,
          }
        : current,
    );
  }

  async function copyPrediction() {
    if (!result) return;

    try {
      await copyText(predictionToText(result));
      setNotice({ tone: "success", text: "Prediction copied to clipboard." });
    } catch {
      setNotice({
        tone: "error",
        text: "Copy failed. Your browser may be blocking clipboard access.",
      });
    }
  }

  async function downloadPrediction() {
    if (!result || !cardRef.current) return;

    setIsExporting(true);
    setNotice(null);

    try {
      await downloadCardAsPng(cardRef.current, result.id);
      setNotice({ tone: "success", text: "PNG download started." });
    } catch {
      setNotice({
        tone: "error",
        text: "PNG export failed. Try again after the card fully loads.",
      });
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <main className="paper-noise min-h-screen">
      <header className="border-b-2 border-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#generator"
            className="display-type text-xl leading-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#3157d5]"
          >
            Football Chaos Oracle
          </a>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hidden h-8 w-1.5 bg-[#3157d5] sm:block"
            />
            <p className="max-w-52 text-right text-[11px] font-black uppercase leading-[1.2] tracking-[0.1em]">
              Unofficial fan-made game
              <br />
              For entertainment only
            </p>
          </div>
        </div>
      </header>

      <section
        id="generator"
        aria-labelledby="page-title"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      >
        <div className="mb-14 max-w-4xl lg:mb-16">
          <h1
            id="page-title"
            className="display-type max-w-5xl text-[clamp(3.45rem,9vw,8.25rem)] leading-[0.8]"
          >
            Football
            <br />
            <span className="text-[#3157d5]">Chaos</span> Oracle
          </h1>
          <p className="mt-7 max-w-[42rem] text-base font-bold leading-relaxed sm:text-lg">
            Enter two teams, choose an unreliable expert, and receive a match
            prediction engineered for maximum group-chat drama.
          </p>
        </div>

        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:items-start lg:gap-16">
          <form
            className="h-auto min-h-0 overflow-visible border-2 border-black bg-[#f3efdf] p-5 ink-shadow sm:p-7 lg:p-8"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              createPrediction();
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="team-a">
                  Team A
                </label>
                <input
                  id="team-a"
                  className="text-input"
                  maxLength={30}
                  placeholder="e.g. Harbor City"
                  value={input.teamA}
                  aria-invalid={Boolean(errors.teamA)}
                  aria-describedby={errors.teamA ? "team-a-error" : undefined}
                  onChange={(event) => updateInput("teamA", event.target.value)}
                />
                {errors.teamA ? (
                  <p
                    id="team-a-error"
                    className="mt-2 text-sm font-bold text-red-800"
                  >
                    {errors.teamA}
                  </p>
                ) : null}
              </div>
              <div>
                <label className="field-label" htmlFor="team-b">
                  Team B
                </label>
                <input
                  id="team-b"
                  className="text-input"
                  maxLength={30}
                  placeholder="e.g. Mountain United"
                  value={input.teamB}
                  aria-invalid={Boolean(errors.teamB)}
                  aria-describedby={errors.teamB ? "team-b-error" : undefined}
                  onChange={(event) => updateInput("teamB", event.target.value)}
                />
                {errors.teamB ? (
                  <p
                    id="team-b-error"
                    className="mt-2 text-sm font-bold text-red-800"
                  >
                    {errors.teamB}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label className="field-label" htmlFor="group-name">
                Group or user name{" "}
                <span className="normal-case tracking-normal text-[#68665d]">
                  (optional)
                </span>
              </label>
              <input
                id="group-name"
                className="text-input"
                maxLength={40}
                placeholder="e.g. Sunday Match Chat"
                value={input.groupName}
                aria-invalid={Boolean(errors.groupName)}
                aria-describedby={
                  errors.groupName ? "group-name-error" : undefined
                }
                onChange={(event) =>
                  updateInput("groupName", event.target.value)
                }
              />
              {errors.groupName ? (
                <p
                  id="group-name-error"
                  className="mt-2 text-sm font-bold text-red-800"
                >
                  {errors.groupName}
                </p>
              ) : null}
            </div>

            <div className="mt-7">
              <OracleSelector
                selectedId={input.oracleTypeId}
                error={errors.oracleTypeId}
                onSelect={(id) => updateInput("oracleTypeId", id)}
              />
            </div>

            <button
              type="submit"
              className="oracle-cta display-type mt-8 flex min-h-16 w-full items-center justify-center gap-3 border-2 border-black bg-[#c9ff35] px-5 py-4 text-3xl ink-shadow-small focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#3157d5]"
            >
              <span>Ask the Oracle</span>
              <span aria-hidden="true" className="oracle-cta-arrow">
                →
              </span>
            </button>
          </form>

          <section
            aria-labelledby="prediction-heading"
            className="min-w-0 lg:pt-1"
          >
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h2
                  id="prediction-heading"
                  className="display-type text-4xl leading-none sm:text-5xl"
                >
                  Match receipt
                </h2>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.09em] text-[#68665d]">
                  Screenshot it. Share it. Deny it later.
                </p>
              </div>
            </div>

            {result ? (
              <>
                <PredictionCard ref={cardRef} result={result} />
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <button
                    type="button"
                    className="action-button"
                    onClick={createPrediction}
                  >
                    Regenerate
                  </button>
                  <button
                    type="button"
                    className="action-button"
                    onClick={copyPrediction}
                  >
                    Copy text
                  </button>
                  <button
                    type="button"
                    className="action-button col-span-2 !bg-[#3157d5] !text-white sm:col-span-1"
                    disabled={isExporting}
                    onClick={downloadPrediction}
                  >
                    {isExporting ? "Exporting…" : "Download PNG"}
                  </button>
                  <button
                    type="button"
                    aria-pressed={result.agedStatus === "aged-well"}
                    className={`action-button ${
                      result.agedStatus === "aged-well" ? "!bg-[#c9ff35]" : ""
                    }`}
                    onClick={() => setAgedStatus("aged-well")}
                  >
                    Aged Well
                  </button>
                  <button
                    type="button"
                    aria-pressed={result.agedStatus === "aged-terribly"}
                    className={`action-button ${
                      result.agedStatus === "aged-terribly"
                        ? "!bg-[#ff6f61]"
                        : ""
                    }`}
                    onClick={() => setAgedStatus("aged-terribly")}
                  >
                    Aged Terribly
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-receipt relative flex min-h-[420px] overflow-hidden border-2 border-dashed border-black bg-[#fffdf5] p-6 shadow-[8px_8px_0_#3157d5] sm:min-h-[500px] sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-6 top-7 opacity-[0.09] sm:inset-x-10 sm:top-9"
                >
                  <div className="flex items-start justify-between border-b-2 border-dashed border-black pb-5">
                    <p className="display-type text-3xl leading-none">
                      Football
                      <br />
                      Chaos Oracle
                    </p>
                    <span className="text-4xl">🦆</span>
                  </div>
                  <div className="py-8 text-center">
                    <p className="text-xs font-black uppercase tracking-[0.16em]">
                      Team A vs Team B
                    </p>
                    <p className="display-type mt-2 text-6xl">?–?</p>
                  </div>
                  <div className="space-y-5 border-y-2 border-dashed border-black py-6">
                    <div className="h-3 w-4/5 bg-black" />
                    <div className="h-3 w-3/5 bg-black" />
                  </div>
                </div>
                <div className="relative z-10 m-auto max-w-sm border-2 border-black bg-[#f3efdf]/95 px-6 py-7 text-center shadow-[5px_5px_0_#151515]">
                  <span aria-hidden="true" className="text-5xl">
                    🧾
                  </span>
                  <p className="display-type mt-4 text-4xl leading-none">
                    The receipt printer is waiting
                  </p>
                  <p className="mx-auto mt-4 max-w-xs text-sm font-bold leading-relaxed text-[#68665d]">
                    Add two different teams, pick an oracle, and press the big
                    lime button. No football knowledge required.
                  </p>
                </div>
              </div>
            )}

            <div aria-live="polite" className="min-h-10 pt-4">
              {notice ? (
                <p
                  className={`border-2 border-black px-3 py-2 text-sm font-bold ${
                    notice.tone === "success"
                      ? "bg-[#c9ff35]"
                      : "bg-[#ff6f61]"
                  }`}
                >
                  {notice.text}
                </p>
              ) : null}
            </div>
          </section>
        </div>
      </section>

      <HowBuilt />

      <footer className="border-t-2 border-black bg-[#151515] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 text-xs font-bold sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Football Chaos Oracle</p>
          <p className="max-w-2xl sm:text-right">
            Unofficial fan-made game. For entertainment only. Not affiliated
            with tournament organizers, broadcasters, sponsors, or teams.
          </p>
        </div>
      </footer>
    </main>
  );
}
