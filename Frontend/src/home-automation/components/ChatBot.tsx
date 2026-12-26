'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SITE, waLink } from '../lib/site';

/* A scripted assistant: the visitor picks a topic, answers a few fixed questions,
   checks the answers in a small form, and sends them to Trinetra on WhatsApp. */

type QType = 'text' | 'phone' | 'choice' | 'multi';
type Q = {
  id: string;
  label: string; // used in the review form and the WhatsApp message
  ask: string; // what the bot says; {name} becomes the visitor's first name
  type: QType;
  options?: string[];
  optional?: boolean;
  placeholder?: string;
};
type Flow = { id: string; menu: string; intro: string; heading: string; questions: Q[] };
type Msg = { id: number; from: 'bot' | 'user'; text: string; time: string };
type Phase = 'idle' | 'menu' | 'ask' | 'review' | 'sent';

const NAME: Q = { id: 'name', label: 'Name', ask: 'May I have your name?', type: 'text', placeholder: 'Your name' };
const PHONE: Q = {
  id: 'phone',
  label: 'Mobile',
  ask: 'Thanks, {name}. What mobile number should our team use?',
  type: 'phone',
  placeholder: '10-digit mobile number',
};
const PROPERTY: Q = {
  id: 'property',
  label: 'Property',
  ask: 'What kind of property is it?',
  type: 'choice',
  options: ['Apartment', 'Villa / Bungalow', 'Office', 'Shop / Showroom'],
};
const STAGE: Q = {
  id: 'stage',
  label: 'Stage',
  ask: 'Where is the property right now?',
  type: 'choice',
  options: ['Under construction', 'Interiors in progress', 'Ready, living in it'],
};
const AREA: Q = {
  id: 'area',
  label: 'Area / city',
  ask: 'Which area or city is it in?',
  type: 'text',
  options: ['Rajkot'],
  placeholder: 'Area or city',
};

function buildFlows(products: string[]): Flow[] {
  return [
    {
      id: 'demo',
      menu: 'Schedule a demo',
      intro: "Let's set up your demo. Just a few quick questions.",
      heading: "I'd like to book a home automation demo.",
      questions: [
        PROPERTY,
        STAGE,
        AREA,
        { id: 'when', label: 'Preferred time', ask: 'When suits you best?', type: 'choice', options: ['Weekday morning', 'Weekday evening', 'Weekend', 'Any time'] },
        NAME,
        PHONE,
      ],
    },
    {
      id: 'callback',
      menu: 'Request a call back',
      intro: 'Sure, our team will call you back.',
      heading: 'Please call me back about home automation.',
      questions: [
        NAME,
        PHONE,
        { id: 'when', label: 'Best time to call', ask: 'When is the best time to call?', type: 'choice', options: ['As soon as possible', 'Morning', 'Afternoon', 'Evening'] },
      ],
    },
    {
      id: 'estimate',
      menu: 'Get a price estimate',
      intro: 'Every home is different, so a few details help us give you a realistic range.',
      heading: "I'd like a price estimate for home automation.",
      questions: [
        PROPERTY,
        { id: 'size', label: 'Size', ask: 'How big is it?', type: 'choice', options: ['1-2 BHK', '3 BHK', '4 BHK or more', 'Bungalow / villa'] },
        {
          id: 'automate',
          label: 'Wants to automate',
          ask: 'What would you like to automate? Pick as many as you like.',
          type: 'multi',
          options: ['Lighting', 'Curtains', 'Door lock', 'Video doorbell', 'Motion / gas sensors', 'Touch panels', 'Whole home'],
        },
        STAGE,
        NAME,
        PHONE,
      ],
    },
    {
      id: 'product',
      menu: 'Ask about a product',
      intro: 'Happy to help.',
      heading: 'I have a question about a product.',
      questions: [
        { id: 'product', label: 'Product', ask: 'Which product are you interested in?', type: 'choice', options: [...products, 'Something else'] },
        { id: 'message', label: 'Question', ask: 'What would you like to know about it?', type: 'text', optional: true, placeholder: 'Your question' },
        NAME,
        PHONE,
      ],
    },
    {
      id: 'question',
      menu: 'Something else',
      intro: 'Sure.',
      heading: 'I have a question about home automation.',
      questions: [
        { id: 'message', label: 'Question', ask: 'What would you like to know?', type: 'text', placeholder: 'Your question' },
        NAME,
        PHONE,
      ],
    },
  ];
}

/** Accepts "98765 43210", "+91 98765-43210", "09876543210". Returns "+91 98765 43210" or null. */
function normalisePhone(v: string) {
  let d = v.replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : null;
}

const now = () => new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });

function compose(flow: Flow, a: Record<string, string>) {
  const lines = [`Hi Trinetra, ${flow.heading}`, ''];
  for (const q of flow.questions) {
    const v = a[q.id]?.trim();
    if (v) lines.push(`*${q.label}:* ${v}`);
  }
  lines.push('', '(Sent from the website chat)');
  return lines.join('\n');
}

export default function ChatBot({ products }: { products: string[] }) {
  const flows = useMemo(() => buildFlows(products), [products]);
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const [flow, setFlow] = useState<Flow | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [formError, setFormError] = useState('');

  const seq = useRef(0);
  const timers = useRef<number[]>([]);
  const started = useRef(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const q = flow && phase === 'ask' ? flow.questions[step] : null;

  const push = (from: Msg['from'], text: string) =>
    setMsgs((m) => [...m, { id: ++seq.current, from, text, time: now() }]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  /** Bot "types" each line in turn, then hands control back. */
  const say = (lines: string[], then: Phase) => {
    setPhase('idle');
    setTyping(true);
    let delay = 0;
    lines.forEach((line, i) => {
      delay += 500 + Math.min(line.length * 9, 600);
      timers.current.push(
        window.setTimeout(() => {
          push('bot', line);
          if (i === lines.length - 1) {
            setTyping(false);
            setPhase(then);
          }
        }, delay),
      );
    });
  };

  const askText = (question: Q, a: Record<string, string>) => {
    const first = (a.name ?? '').trim().split(/\s+/)[0];
    return question.ask.replace('{name}', first || 'there');
  };

  const showMenu = (greeting: string[]) => {
    setFlow(null);
    setStep(0);
    setPicked([]);
    say(greeting, 'menu');
  };

  const openChat = () => {
    setOpen(true);
    setTeaser(false);
    try {
      sessionStorage.setItem('tn-chat-seen', '1');
    } catch {}
    if (!started.current) {
      started.current = true;
      showMenu(['Hi, welcome to Trinetra Home Automation.', 'How can I help you today?']);
    }
  };

  const startFlow = (f: Flow, firstAnswer?: string) => {
    setFlow(f);
    setPicked([]);
    setFormError('');
    if (firstAnswer !== undefined) {
      const a = { [f.questions[0].id]: firstAnswer };
      push('user', firstAnswer);
      setAnswers(a);
      setStep(1);
      say(['Thanks, our team can help with that.', askText(f.questions[1], a)], 'ask');
    } else {
      push('user', f.menu);
      setAnswers({});
      setStep(0);
      say([f.intro, askText(f.questions[0], {})], 'ask');
    }
  };

  const answer = (raw: string, shown?: string) => {
    if (!flow || !q) return;
    let value = raw.trim();
    if (!value && !q.optional) return;
    push('user', shown ?? (value || 'Skip'));
    setInput('');
    setPicked([]);

    if (q.type === 'phone') {
      const p = normalisePhone(value);
      if (!p) return say(['Please enter a valid 10-digit mobile number.'], 'ask');
      value = p;
    }
    if (q.id === 'name' && value.length < 2) return say(['Could you tell me your full name?'], 'ask');

    const a = { ...answers, [q.id]: value };
    setAnswers(a);
    const next = step + 1;
    if (next < flow.questions.length) {
      setStep(next);
      say([askText(flow.questions[next], a)], 'ask');
    } else {
      say(["Here's your request. Change anything you like, then send it to us on WhatsApp."], 'review');
    }
  };

  const onComposer = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || typing) return;
    if (phase === 'menu') {
      setInput('');
      const other = flows.find((f) => f.id === 'question')!;
      return startFlow(other, text);
    }
    if (phase === 'ask' && q) {
      if (q.type === 'multi') return answer([...picked, text].join(', '));
      answer(text);
    }
  };

  const home = () => {
    if (!started.current) return;
    clearTimers();
    setInput('');
    setFormError('');
    showMenu(['What else can I help you with?']);
  };

  const phoneOk = !!normalisePhone(answers.phone ?? '');
  const nameOk = (answers.name ?? '').trim().length >= 2;
  const waHref = flow ? waLink(compose(flow, { ...answers, phone: normalisePhone(answers.phone ?? '') ?? answers.phone ?? '' })) : '#';

  const onSend = (e: React.MouseEvent) => {
    if (!flow) return;
    if (!nameOk || !phoneOk) {
      e.preventDefault();
      setFormError(!nameOk ? 'Please add your name.' : 'Please enter a valid 10-digit mobile number.');
      return;
    }
    setFormError('');
    const summary = flow.questions
      .map((x) => (answers[x.id]?.trim() ? `${x.label}: ${x.id === 'phone' ? normalisePhone(answers.phone) : answers[x.id].trim()}` : ''))
      .filter(Boolean)
      .join('\n');
    push('user', `Sent on WhatsApp\n${summary}`);
    say(['WhatsApp is open with your details. Press send there and our Rajkot team will get back to you.'], 'sent');
  };

  // Gentle nudge once per visit, if the visitor hasn't opened the chat.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('tn-chat-seen') === '1';
    } catch {}
    if (seen) return;
    const show = window.setTimeout(() => setTeaser(true), 9000);
    const hide = window.setTimeout(() => setTeaser(false), 24000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing, phase]);

  useEffect(() => {
    if (open && phase === 'ask' && q && (q.type === 'text' || q.type === 'phone')) inputRef.current?.focus();
  }, [open, phase, q]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const composerEnabled = !typing && (phase === 'menu' || phase === 'ask');
  const placeholder =
    phase === 'ask' && q
      ? q.type === 'multi'
        ? 'Or type something else'
        : q.placeholder ?? 'Type your answer'
      : phase === 'menu'
        ? 'Type your question'
        : phase === 'review'
          ? 'Check the form above'
          : 'Type your message';

  return (
    <>
      {/* Launcher */}
      <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-[45] sm:right-5 flex flex-col items-end gap-3">
        {teaser && !open && (
          <div className="chat-pop relative max-w-[250px] rounded-2xl rounded-br-md bg-white py-3 pl-4 pr-9 text-sm leading-snug text-navy-950 shadow-xl shadow-black/30">
            <button type="button" onClick={openChat} className="text-left">
              Planning a smart home? <span className="font-semibold text-brand-700">Ask us anything.</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTeaser(false);
                try {
                  sessionStorage.setItem('tn-chat-seen', '1');
                } catch {}
              }}
              aria-label="Dismiss"
              className="absolute right-2 top-2 rounded-full p-1 text-navy-950/40 hover:text-navy-950"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => (open ? setOpen(false) : openChat())}
          aria-label={open ? 'Close chat' : 'Chat with Trinetra'}
          aria-expanded={open}
          aria-controls="tn-chat"
          className={`relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy-950 shadow-xl shadow-black/40 transition hover:scale-105 ${open ? 'max-sm:hidden' : ''}`}
        >
          {open ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <>
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h-1A.5.5 0 0 1 4 15.5z" strokeLinejoin="round" />
                <path d="M8.5 9.5h.01M12 9.5h.01M15.5 9.5h.01" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
              <span className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
            </>
          )}
        </button>
      </div>

      {/* Panel */}
      {open && (
        <div
          id="tn-chat"
          role="dialog"
          aria-label="Trinetra chat"
          data-lenis-prevent
          style={{ colorScheme: 'light' }}
          className="chat-pop fixed inset-x-0 top-0 z-[70] flex h-dvh flex-col overflow-hidden bg-white text-navy-950 shadow-2xl shadow-black/50 sm:inset-auto sm:top-auto sm:bottom-24 sm:right-5 sm:h-[min(640px,calc(100svh-8rem))] sm:w-[390px] sm:rounded-[26px]"
        >
          <header className="flex items-center gap-3 bg-navy-950 px-5 pb-4 pt-[max(1rem,env(safe-area-inset-top))] text-white sm:pt-4">
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={SITE.favicon} alt="" className="h-7 w-7 object-contain" width={28} height={28} />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-navy-950 bg-emerald-400" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-tight">Trinetra Smart Home</p>
              <p className="truncate text-xs text-white/65">Ask us anything about your smart home</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <div ref={listRef} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-white px-4 py-5" aria-live="polite">
            {msgs.map((m) =>
              m.from === 'bot' ? (
                <div key={m.id} className="flex items-end gap-2">
                  <Avatar />
                  <div>
                    <p className="max-w-[260px] rounded-2xl rounded-bl-md bg-stone-100 px-4 py-2.5 text-[15px] leading-snug">{m.text}</p>
                    <p className="mt-1 pl-1 text-[11px] text-navy-950/40">{m.time}</p>
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex flex-col items-end">
                  <p className="max-w-[270px] whitespace-pre-line rounded-2xl rounded-br-md bg-navy-900 px-4 py-2.5 text-[15px] leading-snug text-white">{m.text}</p>
                  <p className="mt-1 pr-1 text-[11px] text-navy-950/40">{m.time}</p>
                </div>
              ),
            )}

            {typing && (
              <div className="flex items-end gap-2">
                <Avatar />
                <p className="flex gap-1 rounded-2xl rounded-bl-md bg-stone-100 px-4 py-3.5" aria-label="Typing">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="chat-dot h-1.5 w-1.5 rounded-full bg-navy-950/45" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </p>
              </div>
            )}

            {phase === 'menu' && (
              <div className="ml-10 overflow-hidden rounded-2xl border border-navy-950/10 bg-white shadow-sm">
                {flows.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => startFlow(f)}
                    className="block w-full border-b border-navy-950/10 px-4 py-3 text-left text-[15px] font-semibold text-brand-700 transition hover:bg-stone-50"
                  >
                    {f.menu}
                  </button>
                ))}
                <a
                  href="#evening"
                  onClick={() => setOpen(false)}
                  className="block border-b border-navy-950/10 px-4 py-3 text-[15px] font-semibold text-brand-700 transition hover:bg-stone-50"
                >
                  Take the smart home tour
                </a>
                <a
                  href={waLink('Hi Trinetra, I would like to know more about home automation.')}
                  target="_blank"
                  rel="noopener"
                  className="block px-4 py-3 text-[15px] font-semibold text-emerald-700 transition hover:bg-stone-50"
                >
                  Chat with us on WhatsApp
                </a>
              </div>
            )}

            {phase === 'ask' && q && (q.options?.length || q.optional) ? (
              <div className="ml-10 flex flex-wrap gap-2">
                {q.options?.map((o) => {
                  const on = picked.includes(o);
                  return (
                    <button
                      key={o}
                      type="button"
                      aria-pressed={q.type === 'multi' ? on : undefined}
                      onClick={() => (q.type === 'multi' ? setPicked((p) => (on ? p.filter((x) => x !== o) : [...p, o])) : answer(o))}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                        on ? 'border-navy-900 bg-navy-900 text-white' : 'border-navy-950/15 bg-white text-navy-950 hover:border-navy-900'
                      }`}
                    >
                      {q.type === 'multi' && on ? '✓ ' : ''}
                      {o}
                    </button>
                  );
                })}
                {q.type === 'multi' && (
                  <button
                    type="button"
                    disabled={!picked.length}
                    onClick={() => answer(picked.join(', '))}
                    className="rounded-full bg-brand-700 px-5 py-2 text-sm font-semibold text-white transition enabled:hover:bg-navy-900 disabled:opacity-40"
                  >
                    Done
                  </button>
                )}
                {q.optional && (
                  <button type="button" onClick={() => answer('')} className="rounded-full px-4 py-2 text-sm font-medium text-navy-950/55 hover:text-navy-950">
                    Skip
                  </button>
                )}
              </div>
            ) : null}

            {phase === 'review' && flow && (
              <div className="ml-10 rounded-2xl border border-navy-950/10 bg-stone-50 p-4">
                <p className="font-serif text-lg leading-tight">{flow.menu}</p>
                <div className="mt-3 space-y-3">
                  {flow.questions.map((x) => (
                    <label key={x.id} className="block">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy-950/50">{x.label}</span>
                      {x.type === 'choice' ? (
                        <select
                          value={answers[x.id] ?? ''}
                          onChange={(e) => setAnswers((a) => ({ ...a, [x.id]: e.target.value }))}
                          className="mt-1 block w-full rounded-xl border border-navy-950/15 bg-white px-3 py-2 text-base outline-none sm:text-sm focus:border-brand-700"
                        >
                          {[...new Set([...(x.options ?? []), answers[x.id] ?? ''])].filter(Boolean).map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={x.type === 'phone' ? 'tel' : 'text'}
                          inputMode={x.type === 'phone' ? 'tel' : undefined}
                          value={answers[x.id] ?? ''}
                          placeholder={x.optional ? 'Optional' : x.placeholder}
                          onChange={(e) => setAnswers((a) => ({ ...a, [x.id]: e.target.value }))}
                          className="mt-1 block w-full rounded-xl border border-navy-950/15 bg-white px-3 py-2 text-base outline-none sm:text-sm focus:border-brand-700"
                        />
                      )}
                    </label>
                  ))}
                </div>
                {formError && <p className="mt-3 text-sm text-red-600">{formError}</p>}
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener"
                  onClick={onSend}
                  className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1ebe5b]"
                >
                  <WaIcon /> Send on WhatsApp
                </a>
                <button type="button" onClick={home} className="mt-2 w-full py-1 text-xs text-navy-950/50 hover:text-navy-950">
                  Start over
                </button>
              </div>
            )}

            {phase === 'sent' && (
              <div className="ml-10 flex flex-wrap gap-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener"
                  className="rounded-full border border-navy-950/15 px-4 py-2 text-sm font-medium hover:border-navy-900"
                >
                  Open WhatsApp again
                </a>
                <button type="button" onClick={home} className="rounded-full border border-navy-950/15 px-4 py-2 text-sm font-medium hover:border-navy-900">
                  Something else
                </button>
              </div>
            )}
          </div>

          <form onSubmit={onComposer} className="flex items-center gap-2 border-t border-navy-950/10 bg-white px-3 py-3">
            <button
              type="button"
              onClick={home}
              aria-label="Main menu"
              className="rounded-full p-2 text-navy-950/55 transition hover:bg-stone-100 hover:text-navy-950"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>
                <path d="M12 3 2.5 11.2l1.3 1.5L5 11.7V20h5.5v-5.5h3V20H19v-8.3l1.2 1 1.3-1.5z" />
              </svg>
            </button>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={!composerEnabled}
              type={q?.type === 'phone' ? 'tel' : 'text'}
              inputMode={q?.type === 'phone' ? 'tel' : undefined}
              autoComplete={q?.type === 'phone' ? 'tel' : q?.id === 'name' ? 'name' : 'off'}
              placeholder={placeholder}
              aria-label="Your message"
              className="min-w-0 flex-1 rounded-full border border-navy-950/15 bg-white px-4 py-2.5 text-base outline-none sm:text-[15px] placeholder:text-navy-950/40 focus:border-brand-700 disabled:bg-stone-50"
            />
            <button
              type="submit"
              disabled={!composerEnabled || !input.trim()}
              aria-label="Send"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white transition enabled:hover:bg-brand-700 disabled:opacity-30"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                <path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z" />
              </svg>
            </button>
          </form>
          <p className="bg-white pb-[max(0.5rem,env(safe-area-inset-bottom))] text-center text-[11px] text-navy-950/40">Your details go only to Trinetra, on WhatsApp.</p>
        </div>
      )}
    </>
  );
}

function Avatar() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-950">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={SITE.favicon} alt="" className="h-5 w-5 object-contain" width={20} height={20} />
    </span>
  );
}

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.04 21.5h-.01a9.47 9.47 0 0 1-4.83-1.32l-.35-.21-3.59.94.96-3.5-.23-.36a9.45 9.45 0 0 1-1.45-5.05c0-5.23 4.26-9.48 9.5-9.48 2.54 0 4.92.99 6.71 2.78a9.42 9.42 0 0 1 2.78 6.71c0 5.23-4.26 9.49-9.49 9.49m8.08-17.57A11.35 11.35 0 0 0 12.04.6C5.74.6.62 5.72.62 12.01c0 2.01.52 3.97 1.52 5.7L.52 23.6l6.04-1.58a11.4 11.4 0 0 0 5.47 1.39h.01c6.3 0 11.42-5.12 11.42-11.41 0-3.05-1.19-5.92-3.34-8.07" />
    </svg>
  );
}
