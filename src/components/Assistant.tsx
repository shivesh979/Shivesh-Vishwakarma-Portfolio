import { useNavigate } from "@tanstack/react-router";
import { CornerDownLeft, Eraser, Sparkles } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { resolveIntent, suggestedPrompts, type Answer } from "@/lib/assistant";
import { scrollToId } from "@/lib/scroll";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/** One line in the log. `role` drives alignment, never styling by index. */
type Entry =
  { id: number; role: "user"; text: string } | { id: number; role: "assistant"; answer: Answer };

let sequence = 0;

/**
 * Deterministic "composing" delay. Long enough to read as a lookup, short
 * enough that it never feels like a fake network call. A repeat question
 * answers faster, the way a real cache would.
 */
function composingDelay(query: string, seen: Set<string>) {
  return seen.has(query) ? 120 : 320 + Math.min(340, query.length * 12);
}

const greeting: Answer = {
  lead: `Ask me about ${profile.name}'s work. I answer from the verified records on this page — skills, projects, internships, research and contact details.`,
  rows: [
    {
      label: "Projects",
      value: "Churn prediction · AI workspace · Face recognition",
      href: "#projects",
    },
    { label: "Focus", value: "Full stack + ML + Generative AI + Agentic AI", href: "#skills" },
  ],
  follow: [],
};

function initialEntries(): Entry[] {
  return [{ id: sequence++, role: "assistant", answer: greeting }];
}

function AnswerRows({ answer }: { answer: Answer }) {
  const navigate = useNavigate();
  if (answer.rows.length === 0) return null;

  return (
    <dl className="mt-3 grid gap-px overflow-hidden rounded-md border border-border bg-border">
      {answer.rows.map((row) => {
        const body = (
          <>
            <dt className="meta pt-px leading-tight">{row.label}</dt>
            <dd className="mt-1 text-[12.5px] leading-relaxed break-words text-foreground/90">
              {row.value}
            </dd>
          </>
        );

        return row.href ? (
          <div key={`${row.label}-${row.value}`} className="bg-surface-2">
            <button
              type="button"
              onClick={() => {
                if (row.href?.startsWith("/")) {
                  void navigate({ to: row.href });
                  return;
                }
                scrollToId(row.href ?? "");
              }}
              className="group/row block w-full px-3 py-2.5 text-left transition-colors duration-200 hover:bg-surface-3 focus-visible:bg-surface-3"
            >
              <span className="flex items-start justify-between gap-3">
                <span className="min-w-0 flex-1">{body}</span>
                {row.href.startsWith("/") ? (
                  <span aria-hidden className="meta mt-px shrink-0 text-signal/70">
                    {row.hrefLabel ?? "case →"}
                  </span>
                ) : (
                  <span
                    aria-hidden
                    className="meta mt-px shrink-0 text-faint transition-colors duration-200 group-hover/row:text-signal"
                  >
                    {row.hrefLabel ?? "jump →"}
                  </span>
                )}
              </span>
            </button>
          </div>
        ) : (
          <div key={`${row.label}-${row.value}`} className="bg-surface-2 px-3 py-2.5">
            {body}
          </div>
        );
      })}
    </dl>
  );
}

export function Assistant() {
  const [entries, setEntries] = useState<Entry[]>(initialEntries);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const reduced = usePrefersReducedMotion();
  const seen = useRef(new Set<string>());

  const logRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timers = useRef<number[]>([]);
  const inputId = useId();

  // Keep the newest message in view without yanking the page on every keystroke.
  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    log.scrollTo({ top: log.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [entries, thinking, reduced]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      for (const id of pending) window.clearTimeout(id);
    };
  }, []);

  const ask = useCallback(
    (raw: string) => {
      const query = raw.trim();
      if (!query || thinking) return;

      const key = query.toLowerCase();
      // Resolve the delay before remembering the query, so only genuine
      // repeats get the fast path.
      const delay = composingDelay(key, seen.current);
      seen.current.add(key);

      setEntries((current) => [...current, { id: sequence++, role: "user", text: query }]);
      setDraft("");

      if (reduced) {
        setEntries((current) => [
          ...current,
          { id: sequence++, role: "assistant", answer: resolveIntent(key) },
        ]);
        return;
      }

      setThinking(true);

      timers.current.push(
        window.setTimeout(() => {
          setThinking(false);
          setEntries((current) => [
            ...current,
            { id: sequence++, role: "assistant", answer: resolveIntent(key) },
          ]);
        }, delay),
      );
    },
    [reduced, thinking],
  );

  return (
    <Section
      id="assistant"
      index="06"
      eyebrow="Assistant"
      title="Ask this portfolio anything."
      description="A retrieval interface over the same records you are reading. It matches your question to a verified fact set on this page — it is not connected to a language model, and it will say so rather than guess."
      className="grain"
    >
      <Reveal>
        <div className="surface-panel bracket overflow-hidden rounded-lg">
          {/* ------------------------------------------------------ console head */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-md border border-signal/40 bg-signal/10"
              >
                <Sparkles className="size-4 text-signal" />
              </span>
              <div className="min-w-0">
                <p className="meta-signal">Shivesh AI</p>
                <p className="mt-1 truncate text-[12.5px] text-muted-foreground">
                  Portfolio intelligence assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="meta hidden items-center gap-1.5 sm:inline-flex">
                <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-signal" />
                local index
              </span>
              <button
                type="button"
                onClick={() => {
                  for (const id of timers.current) window.clearTimeout(id);
                  setThinking(false);
                  setEntries(initialEntries());
                  setDraft("");
                  inputRef.current?.focus();
                }}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-border px-2.5 font-mono text-[10px] tracking-[0.14em] text-faint uppercase transition-colors duration-200 hover:border-border-strong hover:text-muted-foreground"
              >
                <Eraser aria-hidden className="size-3" /> Reset
              </button>
            </div>
          </div>

          {/* ---------------------------------------------------------------- log */}
          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-label="Assistant conversation"
            aria-atomic="false"
            className="log-scroll h-[24rem] space-y-4 px-4 py-5 sm:h-[27rem] sm:px-5"
          >
            {entries.map((entry) =>
              entry.role === "user" ? (
                <div key={entry.id} className="flex justify-end">
                  <p className="max-w-[85%] rounded-md border border-border-strong bg-surface-3 px-3 py-2 text-right text-[12.5px] leading-relaxed">
                    {entry.text}
                  </p>
                </div>
              ) : (
                <div key={entry.id} className="boot-in">
                  <div className="flex items-center gap-2">
                    <span aria-hidden className="size-1.5 shrink-0 bg-signal" />
                    <span className="meta-signal">assistant</span>
                  </div>

                  <div className="mt-2 max-w-2xl">
                    <Typewriter text={entry.answer.lead} />
                    <AnswerRows answer={entry.answer} />
                  </div>

                  {entry.answer.follow.length > 0 ? (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {entry.answer.follow.map((prompt) => (
                        <li key={prompt}>
                          <button type="button" onClick={() => ask(prompt)} className="prompt-chip">
                            {prompt}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ),
            )}

            {thinking ? (
              <div className="flex items-center gap-2.5">
                <span className="meta-signal">assistant</span>
                <span aria-hidden className="resolve-bar h-[2px] w-24 rounded-full bg-surface-3" />
                <span className="meta">retrieving…</span>
              </div>
            ) : null}
          </div>

          {/* ------------------------------------------------------------- prompts */}
          <div className="border-t border-border px-4 py-3 sm:px-5">
            <p className="meta" id={`${inputId}-prompts`}>
              Suggested questions
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-labelledby={`${inputId}-prompts`}>
              {suggestedPrompts.map((prompt) => (
                <li key={prompt}>
                  <button type="button" onClick={() => ask(prompt)} className="prompt-chip">
                    {prompt}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* --------------------------------------------------------------- input */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              ask(draft);
            }}
            className="flex items-center gap-2 border-t border-border px-3 py-3 sm:px-4"
          >
            <label htmlFor={inputId} className="hide-target">
              Ask about Shivesh Vishwakarma&rsquo;s portfolio
            </label>
            <span aria-hidden className="meta shrink-0 pl-1">
              &gt;
            </span>
            <input
              ref={inputRef}
              id={inputId}
              name="question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              autoComplete="off"
              spellCheck={false}
              maxLength={160}
              placeholder="Ask about skills, projects, experience, research…"
              aria-describedby={`${inputId}-note`}
              className="min-h-10 min-w-0 flex-1 bg-transparent font-mono text-[12.5px] text-foreground outline-none placeholder:text-faint"
            />
            <button
              type="submit"
              disabled={draft.trim().length === 0}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-md border border-border-strong px-3 font-mono text-[10.5px] tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-200 hover:border-signal hover:text-signal disabled:cursor-not-allowed disabled:border-border disabled:text-faint disabled:hover:text-faint"
            >
              Ask
              <CornerDownLeft aria-hidden className="size-3" />
            </button>
          </form>

          {/* ------------------------------------------------------------- honesty */}
          <p
            id={`${inputId}-note`}
            className="border-t border-border px-4 py-2.5 font-mono text-[10px] leading-relaxed text-faint sm:px-5"
          >
            Runs entirely in your browser against this page&rsquo;s static records. No API key, no
            network call, no language model — unmatched questions fall back to a real answer instead
            of a generated one.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

/**
 * Word-by-word reveal.
 *
 * Words are split once and revealed on a timer so the cadence stays readable
 * regardless of string length — a per-character frame loop either blurs long
 * sentences or crawls through short ones. The paragraph is a single live
 * region with `aria-live="off"`, and the whole sentence is exposed to assistive
 * tech via the visually hidden full text, so a screen reader announces it once
 * instead of tracking every tick.
 */
const WORD_INTERVAL = 26;

function Typewriter({ text }: { text: string }) {
  const reduced = usePrefersReducedMotion();
  const words = useMemo(() => text.split(" "), [text]);
  const [shown, setShown] = useState(() => (reduced ? words.length : 0));

  useEffect(() => {
    if (reduced) {
      setShown(words.length);
      return;
    }

    setShown(0);
    let index = 0;
    const id = window.setInterval(() => {
      index += 1;
      setShown(index);
      if (index >= words.length) window.clearInterval(id);
    }, WORD_INTERVAL);

    return () => window.clearInterval(id);
  }, [words, reduced]);

  const complete = shown >= words.length;

  return (
    <p className="text-[13px] leading-relaxed text-foreground">
      <span aria-hidden className={complete ? undefined : "sr-only"}>
        {text}
      </span>
      <span aria-hidden={!complete} className={complete ? "sr-only" : undefined}>
        {words.slice(0, shown).join(" ")}
        {complete ? null : <span className="caret ml-px" />}
      </span>
    </p>
  );
}
