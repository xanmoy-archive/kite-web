import {
  ArrowUpRight,
  Bell,
  Command,
  Monitor,
  Package,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { PageFrame, SubpageHero } from "@/components/kite-site";

const features = [
  {
    number: "01",
    icon: Monitor,
    title: "Desktop-first experience",
    text: "A focused window for Gmail that feels like a real desktop application instead of another browser tab.",
    status: "AVAILABLE",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Persistent Gmail sessions",
    text: "Sign in once and keep your Gmail workspace ready when you return.",
    status: "AVAILABLE",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Native application shell",
    text: "Built with Tauri and Rust for a lightweight application that stays close to the operating system.",
    status: "AVAILABLE",
  },
  {
    number: "04",
    icon: Command,
    title: "Keyboard-friendly workflow",
    text: "A foundation for shortcuts and faster navigation, designed to keep common actions close at hand.",
    status: "EVOLVING",
  },
  {
    number: "05",
    icon: Package,
    title: "Cross-platform packaging",
    text: "Native packages are produced for Linux, Windows, and macOS through an automated release pipeline.",
    status: "AVAILABLE",
  },
  {
    number: "06",
    icon: Bell,
    title: "Native desktop integration",
    text: "System tray support, notifications, startup behavior, and deeper OS integration are part of the next stage of Kite.",
    status: "COMING SOON",
  },
];

export default function FeaturesPage() {
  return (
    <PageFrame>
      <SubpageHero
        eyebrow="Features"
        title="Built for the"
        emphasis="desktop."
        text="Kite keeps Gmail at the center while giving it a lightweight native home on your computer."
      />

      <section className="section subpage-content shell">
        {/* Feature grid */}

        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="why-card feature-card" key={feature.number}>
                <div className="feature-card-header">
                  <span className="feature-number">
                    {feature.number}
                  </span>

                  <span
                    className={`feature-status ${
                      feature.status === "AVAILABLE"
                        ? "feature-status-available"
                        : feature.status === "EVOLVING"
                          ? "feature-status-evolving"
                          : "feature-status-coming"
                    }`}
                  >
                    {feature.status}
                  </span>
                </div>

                <div className="feature-icon">
                  <Icon size={19} strokeWidth={1.8} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.text}</p>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}

        <section className="feature-cta">
          <div>
            <span className="eyebrow">Ready to fly?</span>

            <h2>Put Gmail on your desktop.</h2>

            <p>
              Download the latest Kite release and give your inbox a proper
              desktop home.
            </p>
          </div>

          <a className="button button-primary" href="/download">
            Download Kite
            <ArrowUpRight size={15} />
          </a>
        </section>
      </section>
    </PageFrame>
  );
}