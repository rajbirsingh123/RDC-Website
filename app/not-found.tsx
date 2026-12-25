import type { Metadata } from "next";
import Link from "next/link";
import { TalkBand } from "@/components/ui/TalkBand";
import { PEOPLE } from "@/data/people";

export const metadata: Metadata = {
  title: "Page Not Found | Royal Den Capital",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="disclosures-section">
      <div className="container-xl">
        <div className="section-heading text-center">
          <p className="section-kicker">Page Not Found</p>
          <h1>We could not find that page.</h1>
          <p>The page may have moved, or the link may no longer be available.</p>
          <Link href="/" className="btn btn-primary mt-3">
            Back to Home
          </Link>
        </div>
      </div>
      <TalkBand photo={PEOPLE.advisorSmiling} />
    </main>
  );
}
