import type { Metadata } from "next";
import Link from "next/link";
import { RevealMain } from "@/components/ui/RevealMain";
import { JsonLd } from "@/components/seo/JsonLd";
import { KNOWLEDGE_HUB_ARTICLES } from "@/data/knowledgeHubArticles";
import { DEFAULT_OG_IMAGE, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo/site";
import { BannerVideo } from "@/components/ui/BannerVideo";
import { FacePhoto } from "@/components/ui/FacePhoto";
import { PEOPLE } from "@/data/people";

const DESCRIPTION =
  "In-depth guides on Canadian mortgages: the stress test, CMHC insurance, first-time buyer programs, renewals, HELOCs, and self-employed qualification.";

export const metadata: Metadata = {
  title: "Knowledge Hub — Mortgage Articles & Guides | Royal Den Capital",
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/knowledge-hub/") },
  openGraph: { title: "Knowledge Hub — Mortgage Articles & Guides | Royal Den Capital", description: DESCRIPTION, url: absoluteUrl("/knowledge-hub/"), images: [DEFAULT_OG_IMAGE] },
  twitter: { title: "Knowledge Hub — Mortgage Articles & Guides | Royal Den Capital", description: DESCRIPTION, images: [DEFAULT_OG_IMAGE] },
};

export default function KnowledgeHubIndexPage() {
  const articles = [...KNOWLEDGE_HUB_ARTICLES].sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Knowledge Hub", path: "/knowledge-hub/" }])} />
      <RevealMain id="knowledge-hub-index">
        <section className="page-hero knowledge-hero">
          <BannerVideo name="team-planning" />
          <div className="container-xl text-center">
            <h1>Knowledge Hub</h1>
            <p className="hero-lead mx-auto">
              Short guides to Canadian mortgages. Pick a topic to start.
            </p>
          </div>
        </section>

        <section className="knowledge-section">
          <div className="container-xl">
            <div className="kh-index-grid">
              {articles.map((article) => (
                <Link className="kh-index-card" href={`/knowledge-hub/${article.slug}/`} key={article.slug}>
                  <span className="kh-index-category">{article.category}</span>
                  <h2>{article.title}</h2>
                  <span className="kh-index-meta">{article.readTime}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="business-support knowledge-cta">
          <div className="container-xl">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <h2>Need a Term Explained?</h2>
                <p>
                  Look it up in our Mortgage Glossary, or follow the step-by-step mortgage guide.
                </p>
                <Link className="btn btn-gold btn-lg" href="/mortgage-glossary/">
                  Open the Mortgage Glossary
                </Link>
              </div>
              <div className="col-lg-5">
                <FacePhoto photo={PEOPLE.advisorClient} />
              </div>
            </div>
          </div>
        </section>
      </RevealMain>
    </>
  );
}
