import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="container">
      <div className="page-head" style={{ textAlign: "center", paddingBottom: "4rem" }}>
        <p className="muted" style={{ fontWeight: 700, letterSpacing: "0.12em" }}>
          404
        </p>
        <h1>This page wandered off.</h1>
        <p className="lede" style={{ marginInline: "auto" }}>
          The page you are looking for does not exist — but four languages are
          waiting for you back home.
        </p>
        <p style={{ marginTop: "1.75rem" }}>
          <Link href="/" className="btn">
            Back to Lingora home
          </Link>
        </p>
      </div>
    </div>
  );
}
