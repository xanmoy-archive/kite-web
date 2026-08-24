"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Circle,
  Code2,
  Download,
  GitBranch,
  Menu,
  Monitor,
  Moon,
  Search,
  Send,
  Settings2,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

import Image from "next/image";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/download", label: "Download" },
  { href: "/features", label: "Features" },
  { href: "/about", label: "About" },
];

export function KiteMark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dimensions =
    size === "lg"
      ? "h-20 w-20 rounded-[22px]"
      : size === "sm"
        ? "h-7 w-7 rounded-[8px]"
        : "h-9 w-9 rounded-[11px]";
  return (
    <div
      className={`${dimensions} relative grid shrink-0 place-items-center bg-gradient-to-br from-[#2588F5] to-[#0D5FE8] shadow-[0_8px_30px_rgba(37,136,245,.24)]`}
      aria-label="Kite logo"
    >
      <div className="h-[43%] w-[43%] rotate-45 rounded-[5px] border-[3px] border-white border-l-transparent border-b-transparent" />
      <div className="absolute h-[26%] w-[26%] rotate-45 rounded-[3px] border-[2px] border-white/90" />
    </div>
  );
}

export function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav">
      <div className="shell nav-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image src="/icon.png" alt="Kite logo" width={30} height={30} />
          <span>Kite</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/xanmoy/kite"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={14} />
          </a>
        </nav>
        <div className="nav-actions">
          <Link className="button button-small button-primary" href="/download">
            Download Kite <Download size={14} />
          </Link>
          <a
            className="icon-button"
            href="https://github.com/xanmoy/kite"
            target="_blank"
            rel="noreferrer"
            aria-label="Kite on GitHub"
          >
            <GitBranch size={17} />
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav shell" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
              <ChevronRight size={16} />
            </Link>
          ))}
          <a
            href="https://github.com/xanmoy/kite"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <Link href="/" className="brand">
             <Image src="/icon.png" alt="Kite logo" width={30} height={30} />
            <span>Kite</span>
          </Link>
          <p className="muted footer-copy">
            A lightweight Gmail desktop client.
            <br />
            Built with Rust, Tauri, and care.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <span className="eyebrow">Explore</span>
            <Link href="/features">Features</Link>
            <Link href="/download">Download</Link>
            <Link href="/roadmap">Roadmap</Link>
          </div>
          <div>
            <span className="eyebrow">Project</span>
            <Link href="/about">About Kite</Link>
            <a
              href="https://github.com/xanmoy/kite"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={13} />
            </a>
            <a href="mailto:hello@kite.email">Contact</a>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 Kite</span>
        <span className="mono">OPEN SOURCE / DESKTOP MAIL</span>
      </div>
    </footer>
  );
}

function MailPreview() {
  const rows = [
    ["Avery Chen", "A small update on the launch plan", "10:42 AM", "AC"],
    ["Kite contributors", "Welcome to the flight deck", "9:18 AM", "KC"],
    ["Mina Patel", "Re: design review notes", "Yesterday", "MP"],
    ["GitHub", "Your weekly activity report", "Yesterday", "GH"],
    ["Noah Williams", "The thing we talked about", "Mon", "NW"],
  ];
  return (
    <div className="mail-window">
      <div className="window-bar">
        <div className="window-dots">
          <i />
          <i />
          <i />
        </div>
        <div className="window-title">
           <Image src="/icon.png" alt="Kite logo" width={30} height={30} /> Kite <span>/ Inbox</span>
        </div>
        <div className="window-tools">
          <Search size={15} />
          <Settings2 size={15} />
        </div>
      </div>
      <div className="mail-layout">
        <aside className="mail-sidebar">
          <button className="compose">
            <Send size={14} /> Compose
          </button>
          <div className="mail-nav active">
            <span>Inbox</span>
            <b>12</b>
          </div>
          <div className="mail-nav">Starred</div>
          <div className="mail-nav">Snoozed</div>
          <div className="mail-nav">Sent</div>
          <div className="mail-nav">
            Drafts <b>2</b>
          </div>
          <div className="mail-label">Labels</div>
          <div className="mail-nav">
            <Circle className="dot blue" size={8} fill="currentColor" /> Work
          </div>
          <div className="mail-nav">
            <Circle className="dot green" size={8} fill="currentColor" />{" "}
            Personal
          </div>
          <div className="account">
            <div className="avatar">JD</div>
            <span>jordan@kite.email</span>
            <ChevronRight size={13} />
          </div>
        </aside>
        <section className="mail-list">
          <div className="mail-list-head">
            <div>
              <span className="eyebrow">Inbox</span>
              <h3>Good afternoon, Jordan.</h3>
            </div>
            <button className="plain-button">
              <Moon size={14} /> Focus mode
            </button>
          </div>
          <div className="mail-search">
            <Search size={14} />
            <span>Search mail</span>
            <kbd>⌘ K</kbd>
          </div>
          {rows.map((row, i) => (
            <div
              className={`mail-row ${i === 0 ? "selected" : ""}`}
              key={row[0]}
            >
              <div className="avatar row-avatar">{row[3]}</div>
              <div className="mail-row-copy">
                <strong>{row[0]}</strong>
                <span>{row[1]}</span>
              </div>
              <time>{row[2]}</time>
            </div>
          ))}
        </section>
        <section className="mail-message">
          <div className="message-head">
            <div className="avatar">AC</div>
            <div>
              <strong>Avery Chen</strong>
              <span>to me · 10:42 AM</span>
            </div>
            <button className="plain-button">
              <ArrowUpRight size={15} />
            </button>
          </div>
          <h2>A small update on the launch plan</h2>
          <p>Hey Jordan,</p>
          <p>
            Sharing a quick update before we head into the final stretch. The
            new desktop build is feeling fast, focused, and ready for more
            hands.
          </p>
          <p>
            Would love your eyes on the latest notes when you have a moment.
          </p>
          <p>— Avery</p>
          <div className="message-actions">
            <button className="button button-small button-primary">
              <Send size={13} /> Reply
            </button>
            <button className="plain-button">Forward</button>
          </div>
        </section>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero shell">
      <div className="hero-copy">
        <div className="pill">
          <span className="status-dot" /> Open source <span>•</span> Rust{" "}
          <span>•</span> Tauri
        </div>
        <h1>
          Kite for Gmail.
          <br />
          <em>Your mail. Your desktop.</em>
        </h1>
        <p>
          Kite brings Gmail into a focused desktop application without
          rebuilding the web experience or shipping an entire browser.
        </p>
        <div className="hero-actions">
          <Link href="/download" className="button button-primary">
            Download Kite <Download size={16} />
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="button button-secondary"
          >
            <GitBranch size={16} /> View on GitHub
          </a>
        </div>
        <div className="platforms">
          <Monitor size={14} /> Linux <span>•</span> Windows <span>•</span>{" "}
          macOS
        </div>
      </div>
      <div className="hero-mark hero-mark-desktop">
        <div className="hero-halo" />

        <Image src="/icon.png" alt="Kite Hero" width={200} height={200} />

        <span className="mono">KITE / 01</span>
      </div>
    </section>
  );
}

export function ProductPreview() {
  return (
    <section className="preview-section shell">
      <div className="section-kicker">
        <span className="eyebrow">A calmer place for mail</span>
        <span className="mono">CONCEPT PREVIEW</span>
      </div>
      <MailPreview />
    </section>
  );
}

const why = [
  {
    icon: Zap,
    title: "Focused",
    text: "A dedicated application window for your mail, and nothing else competing for attention.",
  },
  {
    icon: Sparkles,
    title: "Lightweight",
    text: "Built with Rust and Tauri instead of shipping an entire Chromium runtime.",
  },
  {
    icon: Monitor,
    title: "Persistent",
    text: "Keep your Google session available in a dedicated desktop environment.",
  },
  {
    icon: Code2,
    title: "Open source",
    text: "Kite is built in the open and available for everyone to inspect.",
  },
];
export function WhyKite() {
  return (
    <section className="section shell">
      <div className="section-heading">
        <span className="eyebrow">Why Kite</span>
        <h2>Built for the desktop.</h2>
        <p>A better home for the mail you already use.</p>
      </div>
      <div className="why-grid">
        {why.map((item) => {
          const Icon = item.icon;
          return (
            <article className="why-card" key={item.title}>
              <div className="feature-icon">
                <Icon size={17} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function FeaturesGrid() {
  const items = [
    "Desktop-first experience",
    "Persistent Gmail sessions",
    "Native application shell",
    "Google authentication",
    "Keyboard-friendly workflow",
    "Cross-platform packaging",
    "Rust native layer",
    "Lightweight Tauri architecture",
  ];
  return (
    <section className="section section-border shell">
      <div className="section-heading row-heading">
        <div>
          <span className="eyebrow">The essentials</span>
          <h2>
            Everything you need.
            <br />
            <em>Nothing you don&apos;t.</em>
          </h2>
        </div>
        <Link href="/features" className="text-link">
          Explore features <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="feature-grid">
        {items.map((item, i) => (
          <div className="feature-item" key={item}>
            <span className="feature-number">0{i + 1}</span>
            <span>{item}</span>
            <Check size={15} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function TechSection() {
  return (
    <section className="section tech-section">
      <div className="shell tech-layout">
        <div className="section-heading">
          <span className="eyebrow">Under the hood</span>
          <h2>
            Built with technology
            <br />
            <em>we trust.</em>
          </h2>
          <p>
            Small, native, and familiar. Kite keeps the stack close to the metal
            without making the experience feel complicated.
          </p>
        </div>
        <div className="architecture">
          <div className="arch-node primary">
             <Image src="/icon.png" alt="Kite logo" width={30} height={30} />
            <span>Kite</span>
          </div>
          <ChevronRight className="arch-arrow" />
          <div className="arch-node">
            <span className="mono">T</span>
            <span>Tauri 2</span>
          </div>
          <ChevronRight className="arch-arrow" />
          <div className="arch-node">
            <span className="mono">R</span>
            <span>React + TypeScript</span>
          </div>
          <ChevronRight className="arch-arrow" />
          <div className="arch-node">
            <span className="mono">RS</span>
            <span>Rust</span>
          </div>
          <ChevronRight className="arch-arrow" />
          <div className="arch-node">
            <span className="mono">G</span>
            <span>Google Services</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OpenSourceCTA() {
  return (
    <section className="open-source shell">
      <div className="open-source-inner">
        <div>
          <span className="eyebrow">Built in the open</span>
          <h2>
            Good software should be
            <br />
            <em>easy to understand.</em>
          </h2>
          <p>
            Read the code, follow along, or help shape what comes next. Kite is
            open source from the first line.
          </p>
        </div>
        <a
          href="https://github.com/xanmoy/kite"
          target="_blank"
          rel="noreferrer"
          className="button button-primary"
        >
          Visit GitHub <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

export function StatusSection() {
  return (
    <section className="section shell status-section">
      <div className="section-heading">
        <span className="eyebrow">Project status</span>

        <h2>Built. Shipping. Evolving.</h2>

        <p>
          Kite is already a working desktop application, with releases
          distributed across multiple platforms and more desktop features
          coming next.
        </p>
      </div>

      <div className="status-grid">
        <div className="status-card">
          <div className="status-label">
            <span className="status-dot" /> Current
          </div>

          <h3>Gmail desktop client</h3>

          <p>
            A lightweight native desktop shell for Gmail, built with Rust and
            Tauri and designed to feel at home on your desktop.
          </p>

          <span className="mono status-tag">SHIPPING</span>
        </div>

        <div className="status-card">
          <div className="status-label">
            <Circle size={9} /> Next
          </div>

          <h3>Native desktop experience</h3>

          <p>
            System tray support, native notifications, better account
            handling, shortcuts, and deeper operating-system integration.
          </p>

          <span className="mono status-tag">IN DEVELOPMENT</span>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="final-cta shell">
      <KiteMark size="md" />
      <h2>Make space for what matters.</h2>
      <p>A lighter way to use Gmail on your desktop.</p>
      <Link href="/download" className="button button-primary">
        Get Kite <Download size={16} />
      </Link>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <ProductPreview />
        <WhyKite />
        <FeaturesGrid />
        <TechSection />
        <OpenSourceCTA />
        <StatusSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export function SubpageHero({
  eyebrow,
  title,
  emphasis,
  text,
}: {
  eyebrow: string;
  title: string;
  emphasis: string;
  text: string;
}) {
  return (
    <section className="subpage-hero shell">
      <span className="eyebrow">{eyebrow}</span>
      <h1>
        {title}
        <br />
        <em>{emphasis}</em>
      </h1>
      <p>{text}</p>
    </section>
  );
}

export function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteNav />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export { MailPreview };
