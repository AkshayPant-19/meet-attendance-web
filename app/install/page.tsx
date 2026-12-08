import Link from "next/link";

export const metadata = { title: "Install — Web Attendance" };

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://dicemeet-attendance.vercel.app";

function FirefoxLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <radialGradient id="ff1" cx="30%" cy="30%" r="90%">
          <stop offset="0%" stopColor="#ffd36a" />
          <stop offset="45%" stopColor="#ff7a1a" />
          <stop offset="100%" stopColor="#e23b6d" />
        </radialGradient>
        <radialGradient id="ff2" cx="70%" cy="30%" r="90%">
          <stop offset="0%" stopColor="#7ad7ff" />
          <stop offset="100%" stopColor="#4f46e5" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#ff1)" />
      <path
        d="M20.8 9.1c-.5-1.9-1.7-3.5-3.3-4.5.6 1 .9 2 .8 3.2-1-1.7-2.8-2.9-4.9-3.1 2 .8 3.4 2.7 3.6 5-.9-1.1-2.2-1.8-3.7-1.8-2.8 0-5 2.2-5 5 0 2.6 2 4.8 4.6 5 2.2.2 4.2-1 5.2-2.9.3-.6.5-1.3.5-2 0-.5-.1-1.1-.3-1.6.7.6 1.2 1.4 1.4 2.3.3-.7.5-1.5.5-2.3 0-.8-.2-1.6-.4-2.3z"
        fill="url(#ff2)"
        opacity="0.95"
      />
      <circle cx="12" cy="13.2" r="3.2" fill="#fff3d6" />
    </svg>
  );
}

export default function InstallPage() {
  return (
    <div className="container" style={{ maxWidth: 820 }}>
      <h1 style={{ marginTop: 24 }}>Install the extension</h1>
      <p className="muted">
        The extension is a Chrome Manifest V3 add-on. It runs entirely in your
        browser; nothing is uploaded unless you enable sync.
      </p>

      <div
        className="card stack"
        style={{ marginTop: 8, borderColor: "rgba(34, 197, 94, 0.5)" }}
      >
        <div className="row" style={{ alignItems: "center", gap: 10 }}>
          <FirefoxLogo />
          <div>
            <h3 style={{ margin: 0 }}>Download for Firefox</h3>
            <p className="muted" style={{ margin: 0 }}>
              Install the signed add-on from Firefox Add-ons — no developer mode
              required.
            </p>
          </div>
        </div>
        <div className="row" style={{ marginTop: 4, flexWrap: "wrap" }}>
          <a
            className="btn primary"
            href="https://addons.mozilla.org/en-US/firefox/addon/meeting-attendance/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get it on Firefox Add-ons
          </a>
          <Link className="btn" href="/firefox">
            Install guide
          </Link>
        </div>
        <p className="muted" style={{ margin: 0, fontSize: 12, wordBreak: "break-all" }}>
          <a
            href="https://addons.mozilla.org/en-US/firefox/addon/meeting-attendance/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://addons.mozilla.org/en-US/firefox/addon/meeting-attendance/
          </a>
        </p>
      </div>

      <div
        className="card stack"
        style={{ marginTop: 16, borderColor: "var(--primary)", textAlign: "center" }}
      >
        <h3 style={{ margin: 0 }}>Download for Chrome / Edge / Brave</h3>
        <p className="muted" style={{ margin: 0 }}>
          Download the ZIP, then load the extracted folder into your browser.
        </p>
        <div style={{ marginTop: 4 }}>
          <a
            className="btn primary"
            href="/web-attendance-extension.zip"
            download="web-attendance-extension.zip"
            style={{ fontSize: 15, padding: "12px 22px" }}
          >
            Download extension (.zip)
          </a>
        </div>
        <p className="muted" style={{ margin: 0, fontSize: 12 }}>
          34 KB — contains <code>manifest.json</code>, <code>content.js</code>,{" "}
          <code>core.js</code>, popup &amp; docs
        </p>
      </div>

      <div className="card stack" style={{ marginTop: 16 }}>
        <h3>1. Load the extension (Chrome / Edge / Brave)</h3>
        <ol className="muted" style={{ paddingLeft: 18 }}>
          <li>
            Click the download button above and <b>extract</b> the ZIP
            (right-click → &quot;Extract All&quot;). You should see a folder
            containing <code>manifest.json</code>.
          </li>
          <li>
            Open <code>chrome://extensions</code> in Chrome (or Edge / Brave).
          </li>
          <li>
            Turn on <b>Developer mode</b> (top-right).
          </li>
          <li>
            Click <b>Load unpacked</b> and select the extracted folder (the one
            containing <code>manifest.json</code>).
          </li>
        </ol>
      </div>

      <div className="card stack" style={{ marginTop: 16 }}>
        <h3>2. Auto-install on Windows (optional)</h3>
        <p className="muted">
          Prefer a script? Paste this into <b>PowerShell</b> — it downloads the
          extension and extracts it to a <code>web-attendance</code> folder in
          your current directory:
        </p>
        <pre>
          <code>{`irm ${SITE_URL}/install.ps1 | iex`}</code>
        </pre>
        <p className="muted" style={{ fontSize: 12 }}>
          Then follow step 1 (Load unpacked) and select the printed folder path.
          The script only downloads and unpacks files — nothing is executed.
        </p>
      </div>

      <div className="card stack" style={{ marginTop: 16 }}>
        <h3>3. Use it in a class</h3>
        <ol className="muted" style={{ paddingLeft: 18 }}>
          <li>Join your class (Meet / Zoom / Teams / Webex).</li>
          <li>
            Press <b>Ctrl+M</b> to open the panel, and open the app&apos;s{" "}
            <b>Participants/People panel</b>.
          </li>
          <li>Save your student list and click <b>Start monitoring</b>.</li>
          <li>Export a CSV — or click <b>Sync to server</b> — at the end of class.</li>
        </ol>
      </div>

      <div className="card stack" style={{ marginTop: 16 }}>
        <h3>4. Sync to your dashboard (optional)</h3>
        <p className="muted">
          Set your server URL + API token in the extension <b>popup</b>, then use{" "}
          <b>Sync to server</b> inside a meeting. Create the token on the{" "}
          <Link href="/dashboard/sync">Sync page</Link> after you log in.
        </p>
        <div className="row">
          <Link className="btn primary" href="/signup">
            Create an account
          </Link>
          <Link className="btn" href="/login">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}