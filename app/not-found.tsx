import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="container">
      <div className="notfound">
        <div className="meta-chips" aria-hidden="true" style={{ justifyContent: "center" }}>
          <span className="chip" lang="ja">あ</span>
          <span className="chip" lang="zh">你好</span>
          <span className="chip" lang="it">Ciao</span>
        </div>
        <p className="nf-code" aria-hidden="true">
          404
        </p>
        <h1>This page wandered off.</h1>
        <p className="lede">
          The page you are looking for does not exist — but four languages are
          waiting for you back home.
        </p>
        <p>
          <Link href="/" className="btn">
            <Icon name="home" />
            Back to Lingora home
            <Icon name="arrow-right" />
          </Link>
        </p>
      </div>
    </div>
  );
}
