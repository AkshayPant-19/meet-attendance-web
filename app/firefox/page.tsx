import Link from "next/link";

export const metadata = { title: "Firefox Add-on — Web Attendance" };

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://dicemeet-attendance.vercel.app";
const FIREFOX_STORE_URL =
  process.env.NEXT_PUBLIC_FIREFOX_STORE_URL ||
  "https://addons.mozilla.org/firefox/addon/meet-attendance/";

export default function FirefoxPage() {
  return (
    <div className="container" style={{ maxWidth: 820 }}>
      <section className="hero" style={{ paddingBottom: 8 }}>
        <span className="badge present">Firefox Add-on</span>
        <h1 style={{ marginTop: 12 }}>Web Attendance for Firefox</h1>
        <p className="lead">
          Install the add-on from Firefox Add-ons, then use this website to
          review sessions, manage your roster and keep a permanent record of
          attendance.
        </p>
      </section>

      <div
        className="card stack"
        style={{
          marginTop: 8,
          borderColor: "var(--primary)",
          textAlign: "center",
        }}
      >
        <h3 style={{ margin: 0 }}>Get it from Firefox Add-ons</h3>
        <p className="muted" style={{ margin: 0 }}>
          Signed and reviewed by Mozilla. Installs in one click — no developer
          mode or unpacked folder needed.
        </p>
        <div style={{ marginTop: 4 }}>
          <a
            className="btn primary"
            href={FIREFOX_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 15, padding: "12px 22px" }}
          >
            Add to Firefox
          </a>
        </div>
        <p className="muted" style={{ margin: 0, fontSize: 12 }}>
          Manifest V2 · Firefox 109+ · Google Meet, Zoom, Teams &amp; Webex
        </p>
      </div>

      <div
        className="card stack"
        style={{ marginTop: 16, borderColor: "rgba(34, 197, 94, 0.5)" }}
      >
        <h3 style={{ margin: 0 }}>After it installs, open the website</h3>
        <p className="muted" style={{ margin: 0 }}>
          The add-on tracks attendance inside your browser. Open the dashboard to
          save sessions, edit your student list and sync classes to your account.
        </p>
        <div className="row" style={{ marginTop: 4 }}>
          <a
            className="btn primary"
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open {SITE_URL}
          </a>
          <Link className="btn" href="/signup">
            Create an account
          </Link>
          <Link className="btn" href="/login">
            Log in
          </Link>
        </div>
        <p className="muted" style={{ margin: 0, fontSize: 12 }}>
          Bookmark <code>{SITE_URL}</code> — that is the website for the
          extension.
        </p>
      </div>

      <div className="card stack" style={{ marginTop: 16 }}>
        <h3>Install steps</h3>
        <ol className="muted" style={{ paddingLeft: 18, margin: 0 }}>
          <li>
            Click <b>Add to Firefox</b> above and confirm <b>Add</b> in the
            Firefox prompt.
          </li>
          <li>
            Click the <b>Web Attendance</b> icon in the toolbar (pin it from the
            extensions menu if hidden).
          </li>
          <li>
            Open the website ({SITE_URL}) and create an account or log in.
          </li>
          <li>
            Join a class, press <b>Ctrl+M</b>, open the app&apos;s People panel
            and click <b>Start monitoring</b>.
          </li>
        </ol>
      </div>

      <div className="card stack" style={{ marginTop: 16 }}>
        <h3>Testing the developer build</h3>
        <p className="muted">
          Before the store listing is approved, you can load the unpacked build
          temporarily:
        </p>
        <ol className="muted" style={{ paddingLeft: 18, margin: 0 }}>
          <li>
            Open <code>about:debugging#/runtime/this-firefox</code>.
          </li>
          <li>
            Click <b>Load Temporary Add-on…</b>.
          </li>
          <li>
            Select <code>manifest.json</code> from the <code>Web Attendance</code>{" "}
            folder.
          </li>
        </ol>
        <p className="muted" style={{ fontSize: 12, margin: 0 }}>
          Temporary add-ons are removed when Firefox closes. Use the store build
          for normal use.
        </p>
      </div>
    </div>
  );
}
