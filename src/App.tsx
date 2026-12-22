import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Play,
  X,
} from 'lucide-react';
import {
  BakeryPosPreview,
  KhataPreview,
  WebDashboardPreview,
} from './components/BuildPreviews';

// Site configuration — update links, demo URLs, and contact details here.
const SITE_CONFIG = {
  name: 'Faizan Yasir',
  role: 'Freelance Full Stack Developer',
  location: 'Pakistan',
  timezone: 'PKT (UTC+5)',
  email: 'faizanyasir091@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/faizan-yasir-107521398/',
  githubUrl: 'https://github.com/Faizan895-crypto',
  whatsappNumber: '',
  whatsappPrefill: 'Hi Faizan, I have a short brief for a paid white-label test task.',
  demos: {
    khataApp: '', // Paste your 40s Customer Ledger demo video URL here
    bakeryPos: '', // Paste your POS Billing demo video URL here
    webDashboards: '', // Paste your Web Dashboards demo URL here
  },
} as const;

const CORE_STACK = [
  'Android',
  'Kotlin',
  'Flutter',
  'Firebase',
  'Python',
  'JavaScript',
  'Web Development',
] as const;

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Send a Short Brief',
    description: 'Share what the app or site should do, the platform, and your deadline.',
  },
  {
    number: '02',
    title: 'Fixed Quote Same Day',
    description:
      'First paid test task is $50–$150 fixed price (50% upfront, 50% on delivery). Larger projects quoted by scope.',
  },
  {
    number: '03',
    title: 'Clean Handoff',
    description:
      'Working build and clean source code delivered after final payment. You keep the client.',
  },
] as const;

interface DemoModalState {
  title: string;
  description: string;
  url: string;
}

function getEmbedInfo(rawUrl: string): { type: 'iframe' | 'video' | 'external'; src: string } | null {
  const url = rawUrl.trim();
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1);
      if (id) return { type: 'iframe', src: `https://www.youtube.com/embed/${id}` };
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = parsed.searchParams.get('v');
      if (id) return { type: 'iframe', src: `https://www.youtube.com/embed/${id}` };
      if (parsed.pathname.startsWith('/embed/')) return { type: 'iframe', src: url };
    }
    if (host === 'loom.com' && parsed.pathname.includes('/share/')) {
      const id = parsed.pathname.split('/share/')[1]?.split('/')[0];
      if (id) return { type: 'iframe', src: `https://www.loom.com/embed/${id}` };
    }
    if (/\.(mp4|webm|ogg)$/i.test(parsed.pathname)) {
      return { type: 'video', src: url };
    }
    return { type: 'external', src: url };
  } catch {
    return null;
  }
}

export default function App() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeDemo, setActiveDemo] = useState<DemoModalState | null>(null);

  const sanitizedWhatsapp = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = sanitizedWhatsapp
    ? `https://wa.me/${sanitizedWhatsapp}?text=${encodeURIComponent(SITE_CONFIG.whatsappPrefill)}`
    : '';

  useEffect(() => {
    if (!activeDemo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDemo(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDemo]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE_CONFIG.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  function renderDemoAction(
    label: string,
    title: string,
    description: string,
    rawUrl: string,
    useExternalIcon = false
  ) {
    const embed = getEmbedInfo(rawUrl);

    if (embed && embed.type === 'external') {
      return (
        <a
          href={embed.src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#2B374B] bg-[#161F30] px-4 py-2 text-sm font-medium text-[#F9FAFB] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-[#60A5FA]/60 hover:bg-[#1C283D] hover:shadow-[0_8px_20px_-6px_rgba(96,165,250,0.28)] active:scale-95"
        >
          <span>{label}</span>
          {useExternalIcon ? (
            <ExternalLink className="h-4 w-4 text-[#60A5FA]" />
          ) : (
            <Play className="h-3.5 w-3.5 text-[#60A5FA]" />
          )}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => setActiveDemo({ title, description, url: rawUrl })}
        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#2B374B] bg-[#161F30] px-4 py-2 text-sm font-medium text-[#F9FAFB] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-[#60A5FA]/60 hover:bg-[#1C283D] hover:shadow-[0_8px_20px_-6px_rgba(96,165,250,0.28)] active:scale-95"
      >
        {useExternalIcon ? (
          <>
            <span>{label}</span>
            <ExternalLink className="h-4 w-4 text-[#60A5FA]" />
          </>
        ) : (
          <>
            <Play className="h-3.5 w-3.5 text-[#60A5FA]" />
            <span>{label}</span>
          </>
        )}
      </button>
    );
  }

  const activeEmbed = activeDemo ? getEmbedInfo(activeDemo.url) : null;

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#F9FAFB]">
      {/* 1. Minimal Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#1F2937] bg-[#0B0F17]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className="cursor-pointer whitespace-nowrap shrink-0 text-base font-semibold tracking-tight text-[#F9FAFB] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:text-[#60A5FA] active:scale-95"
          >
            {SITE_CONFIG.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#9CA3AF] md:flex"
          >
            <a
              href="#demos"
              className="cursor-pointer whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:text-[#F9FAFB] active:scale-95"
            >
              Demos
            </a>
            <a
              href="#how-it-works"
              className="cursor-pointer whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:text-[#F9FAFB] active:scale-95"
            >
              How It Works
            </a>
            <a
              href="#about"
              className="cursor-pointer whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:text-[#F9FAFB] active:scale-95"
            >
              About
            </a>
            <a
              href="#contact"
              className="cursor-pointer whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:text-[#F9FAFB] active:scale-95"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-4 lg:flex">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer whitespace-nowrap shrink-0 text-sm font-medium text-[#9CA3AF] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:text-[#F9FAFB]"
              >
                GitHub
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer whitespace-nowrap shrink-0 text-sm font-medium text-[#9CA3AF] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:text-[#F9FAFB]"
              >
                LinkedIn
              </a>
            </div>

            <a
              href="#contact"
              className="inline-flex min-h-[40px] cursor-pointer items-center whitespace-nowrap shrink-0 rounded-lg bg-[#60A5FA] px-4 py-2 text-sm font-semibold text-[#0B0F17] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-[#93C5FD] hover:shadow-[0_10px_24px_-8px_rgba(96,165,250,0.45)] active:scale-95"
            >
              Book a Paid Test Task
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* 2. Hero Section */}
        <section className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1F2937] bg-[#111827] px-3.5 py-1.5 text-xs font-medium text-[#E5E7EB] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-[#60A5FA]/50">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-400"
              />
              <span>Available for White-Label Agency Work</span>
            </div>

            <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[#F9FAFB] sm:text-5xl lg:text-6xl">
              You keep the client.
              <br />
              I build the code.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              Freelance full stack developer building Android apps, Firebase backends,
              and web dashboards quietly behind the scenes for small agencies.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#demos"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#60A5FA] px-6 py-2.5 text-sm font-semibold text-[#0B0F17] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-[#93C5FD] hover:shadow-[0_10px_24px_-8px_rgba(96,165,250,0.45)] active:scale-95"
              >
                View Recent Builds
              </a>
              <button
                type="button"
                onClick={() =>
                  setActiveDemo({
                    title: 'Customer Ledger App — 40s Walkthrough',
                    description:
                      'Offline-first Android ledger with local storage, real-time Firebase sync, and instant cash-in/due tracking.',
                    url: SITE_CONFIG.demos.khataApp,
                  })
                }
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#2B374B] bg-[#161F30] px-6 py-2.5 text-sm font-medium text-[#F9FAFB] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-[#60A5FA]/60 hover:bg-[#1C283D] hover:shadow-[0_10px_24px_-10px_rgba(96,165,250,0.22)] active:scale-95"
              >
                <Play className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>Watch 40s Demo</span>
              </button>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#1F2937] bg-[#111827] px-6 py-2.5 text-sm font-medium text-[#F9FAFB] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-[#60A5FA]/60 hover:bg-[#151E2E] hover:shadow-[0_10px_24px_-10px_rgba(96,165,250,0.22)] active:scale-95"
              >
                <span>Message on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 text-[#9CA3AF]" />
              </a>
            </div>
          </div>
        </section>

        {/* 3. Bento Grid Showcase */}
        <section id="demos" className="scroll-mt-20 pb-16 sm:pb-24">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#60A5FA]">
                WHITE-LABEL DEV
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F9FAFB] sm:text-3xl">
                Recent Builds
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 py-2 lg:grid-cols-3">
            {/* Card 1: Customer Ledger App — spans 2 columns */}
            <article className="relative flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#60A5FA]/60 hover:shadow-[0_14px_35px_-10px_rgba(96,165,250,0.22)] lg:col-span-2">
              <div>
                <div className="mb-5">
                  <KhataPreview />
                </div>

                <span className="inline-flex rounded-md border border-[#263244] bg-[#0B0F17] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#60A5FA]">
                  Concept build
                </span>
                <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#F9FAFB]">
                  Customer Ledger App
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                  Small shops lose track of paper credit logs → Built an offline-first Android ledger → Local storage, real-time Firebase sync, and instant cash-in/due tracking.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2937] pt-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#9CA3AF]">
                  <span>Android</span>
                  <span aria-hidden="true" className="text-[#374151]">·</span>
                  <span>Kotlin</span>
                  <span aria-hidden="true" className="text-[#374151]">·</span>
                  <span>Firebase</span>
                </div>

                {renderDemoAction(
                  'Watch 40s Demo',
                  'Customer Ledger App',
                  'Small shops lose track of paper credit logs → Built an offline-first Android ledger → Local storage, real-time Firebase sync, and instant cash-in/due tracking.',
                  SITE_CONFIG.demos.khataApp,
                  false
                )}
              </div>
            </article>

            {/* Card 2: Core Stack — spans 1 column */}
            <article className="relative flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#60A5FA]/60 hover:shadow-[0_14px_35px_-10px_rgba(96,165,250,0.22)]">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#6B7280]">TECH STACK</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#F9FAFB]">
                  Core Stack
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  Tools I use day-to-day for mobile apps, cloud sync, and web builds.
                </p>
                <p className="mt-6 rounded-lg border border-[#1F2937] bg-[#0B0F17] px-3.5 py-2.5 text-xs text-[#9CA3AF]">
  <span className="font-medium text-[#E5E7EB]">Typical delivery:</span> 3 to 7 days for small builds.
</p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#1F2937] bg-[#0B0F17] px-3 py-1.5 font-mono text-xs font-medium text-[#E5E7EB] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-[#60A5FA]/60 hover:text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-[#1F2937] pt-4 font-mono text-xs text-[#9CA3AF]">
                Built for agencies: your brand, your client, my code stays invisible.
              </div>
            </article>

            {/* Card 3: POS Billing & Inventory Suite — spans 1 column */}
            <article className="relative flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#60A5FA]/60 hover:shadow-[0_14px_35px_-10px_rgba(96,165,250,0.22)]">
              <div>
                <div className="mb-5">
                  <BakeryPosPreview />
                </div>

                <span className="inline-flex rounded-md border border-[#263244] bg-[#0B0F17] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#60A5FA]">
                  Concept build
                </span>
                <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#F9FAFB]">
                  POS Billing & Inventory Suite
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  Counters need fast billing without cloud lag → Built a desktop POS and billing workflow → Itemized entry, auto totals, and instant receipt generation.
                </p>
              </div>

              <div className="mt-6 flex flex-col items-start gap-4 border-t border-[#1F2937] pt-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#9CA3AF]">
                  <span>Javascript</span>
                  <span aria-hidden="true" className="text-[#374151]">·</span>
                  <span>SQLite</span>
                  <span aria-hidden="true" className="text-[#374151]">·</span>
                  <span>POS</span>
                </div>

                {renderDemoAction(
                  'Watch Demo',
                  'POS Billing & Inventory Suite',
                  'Counters need fast billing without cloud lag → Built a desktop POS and billing workflow → Itemized entry, auto totals, and instant receipt generation.',
                  SITE_CONFIG.demos.bakeryPos,
                  false
                )}
              </div>
            </article>

            {/* Card 4: Responsive Web Dashboards & Tools — spans 2 columns */}
            <article className="relative flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#111827] p-6 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#60A5FA]/60 hover:shadow-[0_14px_35px_-10px_rgba(96,165,250,0.22)] lg:col-span-2">
              <div>
                <div className="mb-5">
                  <WebDashboardPreview />
                </div>

                <span className="inline-flex rounded-md border border-[#263244] bg-[#0B0F17] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#60A5FA]">
                  Concept build
                </span>
                <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#F9FAFB]">
                  Responsive Web Dashboards & Tools
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                  Owners need one clean view of daily sales and dues → Built a dark-mode admin dashboard → KPI summaries, live rate panels, and invoice status tracking.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F2937] pt-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#9CA3AF]">
                  <span>JavaScript</span>
                  <span aria-hidden="true" className="text-[#374151]">·</span>
                  <span>Web Development</span>
                  <span aria-hidden="true" className="text-[#374151]">·</span>
                  <span>Firebase</span>
                </div>

                {renderDemoAction(
                  'View Demo',
                  'Responsive Web Dashboards & Tools',
                  'Owners need one clean view of daily sales and dues → Built a dark-mode admin dashboard → KPI summaries, live rate panels, and invoice status tracking.',
                  SITE_CONFIG.demos.webDashboards,
                  true
                )}
              </div>
            </article>
          </div>
        </section>

        {/* 4. How White-Label Works */}
        <section id="how-it-works" className="scroll-mt-20 pb-16 sm:pb-24">
          <div className="mb-6">
            <p className="font-mono text-xs tracking-wider text-[#60A5FA]">
              WORKFLOW
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F9FAFB] sm:text-3xl">
              How White-Label Works
            </h2>
          </div>

          <ol className="divide-y divide-[#1F2937] border-y border-[#1F2937]">
            {WORKFLOW_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-10"
              >
                <span className="shrink-0 font-mono text-sm font-medium text-[#60A5FA]">
                  Step {step.number}
                </span>
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-6">
                  <h3 className="min-w-[200px] text-lg font-semibold tracking-tight text-[#F9FAFB]">
                    {step.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-[#9CA3AF]">
  <span className="font-medium text-[#F9FAFB]">What you get:</span> Working build, clean source code, a short README, and 7 days of free bug fixes after delivery.
</p>
        </section>

        {/* 5. About Section */}
        <section id="about" className="scroll-mt-20 pb-16 sm:pb-24">
          <div className="flex flex-col items-start gap-6 rounded-2xl border border-[#1F2937] bg-[#111827] p-6 sm:flex-row sm:items-center sm:p-8">
            <img
              src="/me.jpeg"
              alt="Faizan Yasir"
              className="h-20 w-20 shrink-0 rounded-xl border border-[#2B374B] object-cover object-top"
            />
            <div>
              <p className="font-mono text-xs tracking-wider text-[#60A5FA]">ABOUT</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#F9FAFB]">
                {SITE_CONFIG.name}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:text-[15px]">
                Solo full-stack developer working behind the scenes for agencies using Android, Kotlin, Flutter, Firebase, Python, and JavaScript. Based in {SITE_CONFIG.location} ({SITE_CONFIG.timezone}) · Replies within 24 hours.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Direct Contact Section */}
        <section id="contact" className="scroll-mt-20 pb-14">
          <div className="rounded-2xl border border-[#1F2937] bg-[#111827] p-6 sm:p-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-wider text-[#60A5FA]">
                CONTACT
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F9FAFB] sm:text-3xl">
                Need overflow dev help?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                No unpaid samples—just send a short brief for a small paid test task.
              </p>
            </div>

            <div
              className={`mt-8 grid grid-cols-1 gap-4 py-2 ${
                whatsappUrl ? 'md:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {/* Email Card */}
              <div className="relative flex flex-col justify-between gap-4 rounded-xl border border-[#1F2937] bg-[#0B0F17] p-5 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#60A5FA]/60 hover:shadow-[0_14px_35px_-10px_rgba(96,165,250,0.22)]">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group block cursor-pointer focus-visible:outline-none"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#9CA3AF]">
                      <Mail className="h-3.5 w-3.5 text-[#60A5FA]" />
                      Email
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#6B7280] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F9FAFB]" />
                  </div>
                  <p className="mt-3 break-all text-sm font-medium text-[#F9FAFB] group-hover:text-[#60A5FA] sm:text-[15px]">
                    {SITE_CONFIG.email}
                  </p>
                </a>

                <div className="flex items-center gap-2.5 border-t border-[#1F2937] pt-3.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#263244] bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#E5E7EB] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-[#60A5FA]/60 hover:text-white active:scale-95"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex min-h-[36px] cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#60A5FA] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:text-[#93C5FD] active:scale-95"
                  >
                    Open Mail App
                  </a>
                </div>
              </div>

              {/* LinkedIn Card */}
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex cursor-pointer flex-col justify-between gap-4 rounded-xl border border-[#1F2937] bg-[#0B0F17] p-5 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#60A5FA]/60 hover:shadow-[0_14px_35px_-10px_rgba(96,165,250,0.22)] active:scale-[0.99]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#9CA3AF]">LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4 text-[#6B7280] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F9FAFB]" />
                  </div>
                  <p className="mt-3 text-sm font-medium text-[#F9FAFB] group-hover:text-[#60A5FA] sm:text-[15px]">
                    Message {SITE_CONFIG.name}
                  </p>
                </div>

                <div className="border-t border-[#1F2937] pt-3.5 font-mono text-xs text-[#6B7280]">
                  View Profile
                </div>
              </a>

              {/* WhatsApp Card */}
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex cursor-pointer flex-col justify-between gap-4 rounded-xl border border-[#1F2937] bg-[#0B0F17] p-5 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#60A5FA]/60 hover:shadow-[0_14px_35px_-10px_rgba(96,165,250,0.22)] active:scale-[0.99]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-[#9CA3AF]">
                        <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                        WhatsApp
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#6B7280] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F9FAFB]" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-[#F9FAFB] group-hover:text-[#60A5FA] sm:text-[15px]">
                      Send a Quick Message
                    </p>
                  </div>

                  <div className="border-t border-[#1F2937] pt-3.5 font-mono text-xs text-[#6B7280]">
                    +{sanitizedWhatsapp}
                  </div>
                </a>
              )}
            </div>
          </div>

          <footer className="mt-10 border-t border-[#1F2937] py-6 text-center text-xs text-[#6B7280]">
            {SITE_CONFIG.name} • {SITE_CONFIG.role} • {SITE_CONFIG.location}
          </footer>
        </section>
      </main>

      {/* Demo Video / Preview Modal */}
      {activeDemo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveDemo(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-[#1F2937] bg-[#111827] p-5 sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1F2937] pb-4">
              <div>
                <h3
                  id="demo-modal-title"
                  className="text-lg font-semibold tracking-tight text-[#F9FAFB]"
                >
                  {activeDemo.title}
                </h3>
                <p className="mt-1 text-sm text-[#9CA3AF]">{activeDemo.description}</p>
              </div>
              <button
                type="button"
                aria-label="Close demo preview"
                onClick={() => setActiveDemo(null)}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#1F2937] bg-[#0B0F17] text-[#9CA3AF] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-[#60A5FA]/60 hover:text-[#F9FAFB] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              {activeEmbed?.type === 'iframe' ? (
                <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F17]">
                  <iframe
                    src={activeEmbed.src}
                    title={activeDemo.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : activeEmbed?.type === 'video' ? (
                <video
                  src={activeEmbed.src}
                  controls
                  className="aspect-video w-full rounded-xl border border-[#1F2937] bg-[#0B0F17]"
                />
              ) : (
                <div className="rounded-xl border border-[#1F2937] bg-[#0B0F17] px-6 py-10 text-center">
                  <p className="font-mono text-xs text-[#60A5FA]">DEMO LINK ON REQUEST</p>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#9CA3AF]">
                    Ask me directly for the private walkthrough clip and I will send it right over.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `Demo request: ${activeDemo.title}`
                      )}`}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-[#60A5FA] px-4 py-2 text-sm font-semibold text-[#0B0F17] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:bg-[#93C5FD] hover:shadow-[0_10px_24px_-8px_rgba(96,165,250,0.45)] active:scale-95"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Request via Email</span>
                    </a>
                    <a
                      href={SITE_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#263244] bg-[#111827] px-4 py-2 text-sm font-medium text-[#F9FAFB] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 hover:border-[#60A5FA]/60 active:scale-95"
                    >
                      <span>Message on LinkedIn</span>
                      <ArrowUpRight className="h-4 w-4 text-[#9CA3AF]" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
