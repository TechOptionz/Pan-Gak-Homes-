"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
  type DragEvent,
} from "react";
import { sendQuoteRequest } from "@/app/actions/send-quote";
import { site, telHref } from "@/config/site";
import { quoteServiceOptions } from "@/content/services";
import {
  bestTimes,
  contactPrefs,
  emptyQuote,
  fieldStep,
  propertyTypes,
  timings,
  validateField,
  validateQuote,
  type QuoteErrors,
  type QuoteField,
  type QuoteRequest,
} from "@/lib/quote";
import { cx, DESKTOP_QUERY } from "@/lib/ui";
import { Arrow } from "./icons";

type Props = {
  /** Prefix for field ids, so the page form and the drawer form never clash. */
  idPrefix: string;
  /** Service to preselect, e.g. "Decking". */
  service?: string;
  /** Read ?service= from the address bar on mount (the /quote page). */
  readQuery?: boolean;
  /** Changes each time the drawer opens: the form returns to step 1 and takes `service`. */
  openRun?: number;
  /** Called once the request has been accepted. */
  onSent?: () => void;
  /** Called when the visitor follows "Back to the homepage". */
  onLeave?: () => void;
  /** The scrolling box to return to the top of when the step changes (the drawer). */
  scrollBox?: () => HTMLElement | null;
};

type Step = 1 | 2 | 3;

/* Order in which errors are listed and focused. */
const noSubscribe = () => () => {};

const FIELDS: QuoteField[] = ["services", "name", "email", "phone"];

/**
 * The quote form: three steps. On desktop all three are on one page; below
 * 900px one step shows at a time with Back and Continue (CSS, driven by
 * data-step). Validation runs on the client and again in the server action.
 */
export function QuoteForm({
  idPrefix,
  service,
  readQuery,
  openRun,
  onSent,
  onLeave,
  scrollBox,
}: Props) {
  const [v, setV] = useState<QuoteRequest>(() => ({
    ...emptyQuote,
    services: service ? [service] : [],
  }));
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const [step, setStep] = useState<Step>(1);
  const [sent, setSent] = useState<QuoteRequest | null>(null);
  const [over, setOver] = useState(false);
  const [pending, start] = useTransition();

  const root = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const id = (name: string) => `${idPrefix}-${name}`;

  /* Preselect the service named in ?service= when the page is opened directly.
     The address is read after hydration, so the server and first client
     render agree. */
  const query = useSyncExternalStore(
    noSubscribe,
    () => (readQuery ? window.location.search : ""),
    () => "",
  );
  const [seenQuery, setSeenQuery] = useState("");
  if (query !== seenQuery) {
    setSeenQuery(query);
    const q = new URLSearchParams(query).get("service");
    if (q && quoteServiceOptions.includes(q) && !v.services.includes(q)) {
      setV((p) => ({ ...p, services: [...p.services, q] }));
    }
  }

  /* Each time the drawer opens: back to step 1, and a service named by the
     link that opened it replaces the selection. Other values are kept. */
  const [seenRun, setSeenRun] = useState(openRun);
  if (openRun !== seenRun) {
    setSeenRun(openRun);
    setStep(1);
    if (service) setV((p) => ({ ...p, services: [service] }));
  }

  useEffect(() => {
    if (sent) done.current?.focus();
  }, [sent]);

  useEffect(() => {
    if (showSummary) summary.current?.focus();
  }, [showSummary]);

  const set = <K extends keyof QuoteRequest>(key: K, value: QuoteRequest[K]) =>
    setV((p) => ({ ...p, [key]: value }));

  const clearError = (field: QuoteField) =>
    setErrors((p) => {
      if (!p[field]) return p;
      const next = { ...p };
      delete next[field];
      return next;
    });

  const toggleService = (name: string) => {
    setV((p) => ({
      ...p,
      services: p.services.includes(name)
        ? p.services.filter((s) => s !== name)
        : [...p.services, name],
    }));
    clearError("services");
  };

  /* Single-choice chips: pressing the active one clears it. */
  const pick = (key: "propertyType" | "timing" | "preferredContact" | "bestTime", value: string) =>
    setV((p) => ({ ...p, [key]: p[key] === value ? "" : value }));

  const blur = (field: QuoteField) => {
    const msg = validateField(field, v);
    setErrors((p) => {
      const next = { ...p };
      if (msg) next[field] = msg;
      else delete next[field];
      return next;
    });
  };

  const toTop = () => {
    const box = scrollBox?.();
    if (box) box.scrollTop = 0;
    else root.current?.scrollIntoView({ block: "start" });
  };

  const go = (dir: 1 | -1) => {
    if (dir === 1 && step === 1) {
      const msg = validateField("services", v);
      if (msg) {
        setErrors((p) => ({ ...p, services: msg }));
        return;
      }
    }
    setStep((s) => Math.min(3, Math.max(1, s + dir)) as Step);
    toTop();
  };

  const addFiles = (list: FileList | null) => {
    if (!list || !list.length) return;
    setFiles((p) => {
      const have = new Set(p.map((f) => `${f.name}:${f.size}`));
      return [...p, ...Array.from(list).filter((f) => !have.has(`${f.name}:${f.size}`))];
    });
  };

  const onDrop = (ev: DragEvent<HTMLDivElement>) => {
    ev.preventDefault();
    setOver(false);
    addFiles(ev.dataTransfer.files);
  };

  const focusField = (field: QuoteField) => {
    const isPhone = !window.matchMedia(DESKTOP_QUERY).matches;
    if (isPhone) setStep(fieldStep[field]);
    // Wait for the step to be shown before moving focus into it.
    requestAnimationFrame(() => {
      const el = document.getElementById(field === "services" ? id("svc-0") : id(field));
      el?.focus();
      el?.scrollIntoView({ block: "center" });
    });
  };

  const submit = () => {
    const payload: QuoteRequest = {
      ...v,
      files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })),
    };
    const found = validateQuote(payload);
    setErrors(found);
    setFailed(null);
    if (Object.keys(found).length) {
      setShowSummary(true);
      const first = FIELDS.find((f) => found[f]);
      if (first && !window.matchMedia(DESKTOP_QUERY).matches) setStep(fieldStep[first]);
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setShowSummary(false);
    start(async () => {
      try {
        const res = await sendQuoteRequest(payload);
        if (res.ok) {
          setSent(payload);
          onSent?.();
          toTop();
        } else {
          setErrors(res.errors);
          setShowSummary(true);
          setFailed(res.message ?? null);
        }
      } catch {
        setFailed("failed");
        setShowSummary(true);
      }
    });
  };

  const listed = FIELDS.filter((f) => errors[f]);

  if (sent) {
    const rows: [string, string][] = (
      [
        ["Services", sent.services.join(", ")],
        ["Property type", sent.propertyType],
        ["Location", sent.location],
        ["Timing", sent.timing],
        ["Description", sent.description],
        ["Plans or photographs", sent.files.map((f) => f.name).join(", ")],
        ["Full name", sent.name],
        ["Email", sent.email],
        ["Phone", sent.phone],
        ["Preferred contact", sent.preferredContact],
        ["Best time", sent.bestTime],
      ] as [string, string][]
    ).filter(([, value]) => value.trim());

    return (
      <div className="qform sent" ref={root}>
        <div className="qdone" tabIndex={-1} ref={done} role="status">
          <h2 className="se h1">
            <span className="ln">
              <span>Thank you.</span>
            </span>
            <span className="ln">
              <span>We have your request.</span>
            </span>
          </h2>
          <div className="qd">
            <div>
              <p className="bl q1">We will read it and reply with the next step.</p>
              <p className="bl q2">
                If it is urgent, call <a href={telHref}>{site.phone}</a>.
              </p>
              <div className="hr" />
              <div className="lb">What you sent</div>
              <div className="qsum b">
                <dl>
                  {rows.map(([label, value]) => (
                    <div key={label} style={{ display: "contents" }}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="qback">
                <Link className="lk" href="/" onClick={onLeave}>
                  <span>Back to the homepage</span>
                  <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="qform" data-step={step} ref={root}>
      <form
        noValidate
        onSubmit={(ev) => {
          ev.preventDefault();
          submit();
        }}
      >
        {showSummary && (listed.length > 0 || failed) ? (
          <div className="errsum b" role="alert" tabIndex={-1} ref={summary}>
            {listed.length > 0 ? (
              <>
                <strong>Please check the following.</strong>
                <ul>
                  {listed.map((f) => (
                    <li key={f}>
                      <a
                        href={`#${f === "services" ? id("svc-0") : id(f)}`}
                        onClick={(ev) => {
                          ev.preventDefault();
                          focusField(f);
                        }}
                      >
                        {errors[f]}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <strong>
                The request could not be sent. Please try again, or call{" "}
                <a href={telHref}>{site.phone}</a>.
              </strong>
            )}
          </div>
        ) : null}

        <div className="qsteps">
          {/* ---------- Step 1 ---------- */}
          <div className="qrow">
            <div className="qh">
              <div className="lb">Step 1 of 3</div>
              <h3 className="se h3">What do you need?</h3>
            </div>
            <div className="qb">
              <fieldset className="fs" aria-describedby={errors.services ? id("svc-err") : undefined}>
                <legend className="lb">
                  Services <span className="nt">(choose any)</span>
                </legend>
                <div className="chips">
                  {quoteServiceOptions.map((name, i) => (
                    <button
                      key={name}
                      id={id(`svc-${i}`)}
                      type="button"
                      className="chip"
                      aria-pressed={v.services.includes(name)}
                      onClick={() => toggleService(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
                {errors.services ? (
                  <p className="err" id={id("svc-err")} style={{ marginTop: 12 }}>
                    {errors.services}
                  </p>
                ) : null}
              </fieldset>
            </div>
          </div>

          {/* ---------- Step 2 ---------- */}
          <div className="qrow">
            <div className="qh">
              <div className="lb">Step 2 of 3</div>
              <h3 className="se h3">Tell us about the project.</h3>
            </div>
            <div className="qb">
              <fieldset className="fs">
                <legend className="lb">Property type</legend>
                <div className="chips">
                  {propertyTypes.map((name) => (
                    <button
                      key={name}
                      type="button"
                      className="chip"
                      aria-pressed={v.propertyType === name}
                      onClick={() => pick("propertyType", name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="fld">
                <label className="lb" htmlFor={id("loc")}>
                  Location
                </label>
                <input
                  id={id("loc")}
                  type="text"
                  autoComplete="address-level2"
                  aria-describedby={id("loc-hint")}
                  value={v.location}
                  onChange={(ev) => set("location", ev.target.value)}
                />
                <div className="sm" id={id("loc-hint")}>
                  Suburb or postcode
                </div>
              </div>

              <fieldset className="fs">
                <legend className="lb">Timing</legend>
                <div className="chips">
                  {timings.map((name) => (
                    <button
                      key={name}
                      type="button"
                      className="chip"
                      aria-pressed={v.timing === name}
                      onClick={() => pick("timing", name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="fld">
                <label className="lb" htmlFor={id("desc")}>
                  Description
                </label>
                <textarea
                  id={id("desc")}
                  rows={4}
                  aria-describedby={id("desc-hint")}
                  value={v.description}
                  onChange={(ev) => set("description", ev.target.value)}
                />
                <div className="sm" id={id("desc-hint")}>
                  What would you like built, changed or fixed?
                </div>
              </div>

              <div className="fld">
                <div className="lb" id={id("files-label")}>
                  Plans or photographs <span className="nt">(optional)</span>
                </div>
                <div
                  className={cx("up", over && "over")}
                  onDragOver={(ev) => {
                    ev.preventDefault();
                    setOver(true);
                  }}
                  onDragLeave={() => setOver(false)}
                  onDrop={onDrop}
                >
                  <input
                    ref={fileInput}
                    type="file"
                    multiple
                    hidden
                    aria-labelledby={id("files-label")}
                    onChange={(ev) => {
                      addFiles(ev.target.files);
                      ev.target.value = "";
                    }}
                  />
                  <button
                    type="button"
                    className="chip"
                    aria-describedby={id("files-label")}
                    onClick={() => fileInput.current?.click()}
                  >
                    Add files
                  </button>
                  <span className="sm drop">or drop them here</span>
                </div>
                {files.length ? (
                  <ul className="upl sm">
                    {files.map((f) => (
                      <li key={`${f.name}:${f.size}`}>
                        <span>{f.name}</span>
                        <button
                          type="button"
                          onClick={() => setFiles((p) => p.filter((x) => x !== f))}
                          aria-label={`Remove ${f.name}`}
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </div>

          {/* ---------- Step 3 ---------- */}
          <div className="qrow">
            <div className="qh">
              <div className="lb">Step 3 of 3</div>
              <h3 className="se h3">How can we reach you?</h3>
            </div>
            <div className="qb">
              <div className="fld">
                <label className="lb" htmlFor={id("name")}>
                  Full name <span className="nt">(required)</span>
                </label>
                <input
                  id={id("name")}
                  type="text"
                  autoComplete="name"
                  required
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? id("name-err") : undefined}
                  value={v.name}
                  onChange={(ev) => set("name", ev.target.value)}
                  onBlur={() => blur("name")}
                />
                {errors.name ? (
                  <p className="err" id={id("name-err")}>
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="two">
                <div className="fld">
                  <label className="lb" htmlFor={id("email")}>
                    Email <span className="nt">(required)</span>
                  </label>
                  <input
                    id={id("email")}
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? id("email-err") : undefined}
                    value={v.email}
                    onChange={(ev) => set("email", ev.target.value)}
                    onBlur={() => blur("email")}
                  />
                  {errors.email ? (
                    <p className="err" id={id("email-err")}>
                      {errors.email}
                    </p>
                  ) : null}
                </div>
                <div className="fld">
                  <label className="lb" htmlFor={id("phone")}>
                    Phone <span className="nt">(required)</span>
                  </label>
                  <input
                    id={id("phone")}
                    type="tel"
                    autoComplete="tel"
                    required
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={errors.phone ? id("phone-err") : undefined}
                    value={v.phone}
                    onChange={(ev) => set("phone", ev.target.value)}
                    onBlur={() => blur("phone")}
                  />
                  {errors.phone ? (
                    <p className="err" id={id("phone-err")}>
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>

              <fieldset className="fs">
                <legend className="lb">Preferred contact</legend>
                <div className="chips">
                  {contactPrefs.map((name) => (
                    <button
                      key={name}
                      type="button"
                      className="chip"
                      aria-pressed={v.preferredContact === name}
                      onClick={() => pick("preferredContact", name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="fs">
                <legend className="lb">
                  Best time <span className="nt">(optional)</span>
                </legend>
                <div className="chips">
                  {bestTimes.map((name) => (
                    <button
                      key={name}
                      type="button"
                      className="chip"
                      aria-pressed={v.bestTime === name}
                      onClick={() => pick("bestTime", name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </fieldset>

              <p className="sm">
                By sending this request you agree to our <a href="#">Privacy policy</a>.
              </p>
              <div>
                <button type="submit" className="btn" disabled={pending}>
                  {pending ? "Sending" : "Send request"}
                  <Arrow />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="qnav">
          <button type="button" className="lk" data-step-go="-1" onClick={() => go(-1)}>
            <span>Back</span>
          </button>
          <button type="button" className="btn" data-step-go="1" onClick={() => go(1)}>
            Continue
            <Arrow />
          </button>
        </div>
      </form>
    </div>
  );
}
