import Link from "next/link";
import { LANGUAGES } from "@/lib/languages";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo" aria-label="Lingora home">
              <span className="logo-mark" aria-hidden="true">L</span>
              Lingora
            </Link>
            <p className="footer-note">
              Free beginner lessons for Japanese, English, Mandarin Chinese,
              and Italian. Your progress is stored only in your browser — no
              account, no tracking.
            </p>
          </div>
          <nav aria-label="Languages">
            <h3>Learn</h3>
            <ul>
              {LANGUAGES.map((lang) => (
                <li key={lang.slug}>
                  <Link href={`/learn/${lang.slug}`}>Learn {lang.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Practice">
            <h3>Practice</h3>
            <ul>
              <li><Link href="/flashcards">Flashcards</Link></li>
              <li><Link href="/quiz">Quizzes</Link></li>
              <li><Link href="/phrasebook">Phrasebooks</Link></li>
              <li><Link href="/progress">Your progress</Link></li>
            </ul>
          </nav>
          <nav aria-label="Phrasebooks">
            <h3>Phrasebooks</h3>
            <ul>
              {LANGUAGES.map((lang) => (
                <li key={lang.slug}>
                  <Link href={`/phrasebook/${lang.slug}`}>
                    {lang.name} phrases
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>Made for curious minds · Progress stays in your browser</p>
          <p className="footer-scripts" aria-hidden="true">
            <span>あ</span>
            <span>你好</span>
            <span>Ciao!</span>
            <span>Hello</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
