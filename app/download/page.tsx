import {
  Apple,
  Check,
  Download,
  ExternalLink,
  GitBranch,
  Monitor,
  Package,
  Terminal,
} from "lucide-react";
import Link from "next/link";

import { PageFrame, SubpageHero } from "@/components/kite-site";
import CopyCommand from "@/components/copy-command";

const GITHUB_REPO = "xanmoy/kite";

const RPM_SETUP = `curl -1sLf \\
  'https://dl.cloudsmith.io/public/xanmoy/kite/setup.rpm.sh' \\
  | sudo -E bash`;

const RPM_INSTALL = "sudo dnf install kite";

const DEB_SETUP = `curl -1sLf \\
  'https://dl.cloudsmith.io/public/xanmoy/kite/setup.deb.sh' \\
  | sudo -E bash`;

const DEB_UPDATE = "sudo apt update";

const DEB_INSTALL = "sudo apt install kite";

type GitHubAsset = {
  name: string;
  browser_download_url: string;
};

type GitHubRelease = {
  tag_name: string;
  name: string;
  html_url: string;
  assets: GitHubAsset[];
};

async function getLatestRelease(): Promise<GitHubRelease> {
  const response = await fetch(
    `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`,
    {
      next: {
        revalidate: 300,
      },
      headers: {
        Accept: "application/vnd.github+json",
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch the latest Kite release.");
  }

  return response.json();
}

function findAsset(
  assets: GitHubAsset[],
  patterns: string[],
): GitHubAsset | undefined {
  return assets.find((asset) =>
    patterns.some((pattern) =>
      asset.name.toLowerCase().includes(pattern.toLowerCase()),
    ),
  );
}

function CommandRow({ command }: { command: string }) {
  return (
    <div className="command-row">
      <div className="command-content">
        <span className="command-prompt">$</span>

        <code>{command}</code>
      </div>

      <CopyCommand command={command} />
    </div>
  );
}

function DownloadCard({
  icon,
  title,
  description,
  asset,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  asset?: GitHubAsset;
}) {
  if (!asset) {
    return (
      <div className="platform-card platform-card-disabled">
        <div className="platform-card-icon">{icon}</div>

        <div className="platform-card-info">
          <strong>{title}</strong>
          <span>{description}</span>
          <small>Not included in this release</small>
        </div>
      </div>
    );
  }

  return (
    <a
      className="platform-card platform-card-link"
      href={asset.browser_download_url}
      download
    >
      <div className="platform-card-icon">{icon}</div>

      <div className="platform-card-info">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      <Download className="platform-download-icon" size={16} />
    </a>
  );
}

export default async function DownloadPage() {
  const release = await getLatestRelease();

  const version = release.tag_name.replace(/^v/, "");

  const deb = findAsset(release.assets, [
    `.deb`,
  ]);

  const rpm = findAsset(release.assets, [
    `.rpm`,
  ]);

  const msi = findAsset(release.assets, [
    `.msi`,
  ]);

  const macArm = findAsset(release.assets, [
    "aarch64.dmg",
    "arm64.dmg",
  ]);

  const macIntel = findAsset(release.assets, [
    "x64.dmg",
    "x86_64.dmg",
    "intel.dmg",
  ]);

  return (
    <PageFrame>
      <SubpageHero
        eyebrow="Download Kite"
        title="Kite,"
        emphasis="ready for your desktop."
        text="Install Kite on Linux today, or download the latest desktop release for Windows and macOS."
      />

      <section className="section subpage-content shell">
        {/* ------------------------------------------------------------ */}
        {/* Latest release */}
        {/* ------------------------------------------------------------ */}

        <section className="release-card featured-release">
          <div className="release-header">
            <div className="release-info">
              <span className="eyebrow">Latest release</span>

              <div className="release-title-row">
                <h2>Kite {version}</h2>

                <span className="release-badge">
                  <Check size={13} />
                  Latest
                </span>
              </div>

              <p>
                The latest Kite desktop release, built automatically with
                GitHub Actions and distributed through Cloudsmith and GitHub
                Releases.
              </p>
            </div>

            <div className="release-buttons">
              <a
                className="button button-primary"
                href={release.html_url}
                target="_blank"
                rel="noreferrer"
              >
                <Download size={16} />
                All downloads
              </a>

              <a
                className="button button-secondary"
                href={release.html_url}
                target="_blank"
                rel="noreferrer"
              >
                <GitBranch size={16} />
                Release notes
              </a>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Linux */}
        {/* ------------------------------------------------------------ */}

        <section className="download-section">
          <div className="section-heading">
            <div className="platform-icon">
              <Terminal size={19} />
            </div>

            <div>
              <span className="eyebrow">Linux</span>

              <h2>Install Kite on Linux</h2>

              <p>
                Use your distribution&apos;s package manager or download a
                package directly.
              </p>
            </div>
          </div>

          <div className="download-grid">
            {/* DNF */}

            <article className="download-card">
              <div className="download-card-top">
                <div className="download-card-icon">
                  <Terminal size={17} />
                </div>

                <div>
                  <span className="eyebrow">Fedora / RPM</span>
                  <h3>DNF</h3>
                </div>
              </div>

              <p>
                Recommended for Fedora and compatible RPM-based Linux
                distributions.
              </p>

              <div className="command-list">
                <CommandRow command={RPM_SETUP} />
                <CommandRow command={RPM_INSTALL} />
              </div>
            </article>

            {/* APT */}

            <article className="download-card">
              <div className="download-card-top">
                <div className="download-card-icon">
                  <Package size={17} />
                </div>

                <div>
                  <span className="eyebrow">Debian / Ubuntu</span>
                  <h3>APT</h3>
                </div>
              </div>

              <p>
                Install Kite through the official Debian package repository.
              </p>

              <div className="command-list">
                <CommandRow command={DEB_SETUP} />
                <CommandRow command={DEB_UPDATE} />
                <CommandRow command={DEB_INSTALL} />
              </div>
            </article>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Direct downloads */}
        {/* ------------------------------------------------------------ */}

        <section className="download-section">
          <div className="section-heading">
            <div className="platform-icon">
              <Download size={19} />
            </div>

            <div>
              <span className="eyebrow">Direct downloads</span>

              <h2>Download Kite</h2>

              <p>
                Download the installer for your operating system. These links
                always point to the latest published release.
              </p>
            </div>
          </div>

          <div className="platform-list">
            <DownloadCard
              icon={<Package size={19} />}
              title="Linux"
              description="Debian / Ubuntu · .deb"
              asset={deb}
            />

            <DownloadCard
              icon={<Terminal size={19} />}
              title="Linux"
              description="Fedora / RPM · .rpm"
              asset={rpm}
            />

            <DownloadCard
              icon={<Monitor size={19} />}
              title="Windows"
              description="x64 · .msi"
              asset={msi}
            />

            <DownloadCard
              icon={<Apple size={19} />}
              title="macOS"
              description="Apple Silicon · ARM64 · .dmg"
              asset={macArm}
            />

            <DownloadCard
              icon={<Apple size={19} />}
              title="macOS"
              description="Intel · x86_64 · .dmg"
              asset={macIntel}
            />
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Linux ecosystem */}
        {/* ------------------------------------------------------------ */}

        <section className="download-section">
          <div className="section-heading">
            <div className="platform-icon">
              <Package size={19} />
            </div>

            <div>
              <span className="eyebrow">Linux ecosystem</span>

              <h2>More ways to install</h2>

              <p>
                Additional distribution channels are being prepared.
              </p>
            </div>
          </div>

          <div className="ecosystem-grid">
            {/* Flatpak */}

            <article className="download-card ecosystem-card">
              <span className="status-pill status-development">
                In development
              </span>

              <h3>Flatpak</h3>

              <p>
                A sandboxed Linux package is being prepared for Flatpak and
                eventually Flathub.
              </p>

              <code className="inline-code">
                com.xanmoy.Kite
              </code>
            </article>

            {/* Snap */}

            <article className="download-card ecosystem-card">
              <span className="status-pill status-planned">
                Planned
              </span>

              <h3>Snap</h3>

              <p>
                Snap Store distribution is planned for a future release.
              </p>
            </article>

            {/* Cloudsmith */}

            <article className="download-card ecosystem-card">
              <span className="status-pill status-info">
                Available
              </span>

              <h3>Cloudsmith</h3>

              <p>
                Official RPM and DEB repositories for package-manager
                installation.
              </p>

              <a
                className="text-link"
                href="https://cloudsmith.io/~xanmoy/repos/kite/packages/"
                target="_blank"
                rel="noreferrer"
              >
                View packages
                <ExternalLink size={13} />
              </a>
            </article>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Open source */}
        {/* ------------------------------------------------------------ */}

        <section className="release-card download-github">
          <div>
            <span className="eyebrow">Open source</span>

            <h2>Built in the open.</h2>

            <p>
              Source code, releases, issues, and development progress are
              available on GitHub.
            </p>
          </div>

          <a
            className="button button-secondary"
            href={`https://github.com/${GITHUB_REPO}`}
            target="_blank"
            rel="noreferrer"
          >
            <GitBranch size={16} />
            View on GitHub
            <ExternalLink size={14} />
          </a>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* Footer */}
        {/* ------------------------------------------------------------ */}

        <div className="download-footer">
          <span>Need development instructions?</span>

          <Link className="text-link" href="/about">
            Learn more about Kite
          </Link>
        </div>
      </section>
    </PageFrame>
  );
}