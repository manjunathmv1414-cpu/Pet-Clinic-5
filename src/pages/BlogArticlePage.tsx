import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Share2, Check, Mail } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/clinicData';
import { SafeImage } from '../components/SafeImage';
import { AppointmentCtaBand } from '../components/AppointmentCtaBand';
import { NotFoundPage } from './NotFoundPage';

export const BlogArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="bg-[#EBEEEB]">
      {/* Editorial Article Header */}
      <article>
        <header className="pt-10 pb-12 lg:pt-14 lg:pb-16 paw-grid-bg">
          <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 space-y-6">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Pet Health Blog
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#605F5E]">
              <span className="font-semibold text-[#0A2463]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A2463] leading-[1.1]">
              {article.title}
            </h1>

            <p className="text-lg text-[#605F5E] leading-relaxed">{article.excerpt}</p>

            {/* Author & Share Row */}
            <div className="pt-4 border-t border-[#0A2463]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <Link
                  to={`/doctors/${article.authorSlug}`}
                  className="font-display text-base font-bold text-[#0A2463] hover:text-[#01BEFE] transition-colors"
                >
                  {article.authorName}
                </Link>
                <p className="text-xs text-[#605F5E]">{article.authorRole}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#0A2463]/15 text-xs font-semibold text-[#0A2463] hover:border-[#01BEFE] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#01BEFE]" /> : <Share2 className="w-3.5 h-3.5" />}
                  {copied ? 'Link Copied' : 'Copy Share Link'}
                </button>
                <a
                  href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(
                    `Read this veterinary guide from Everwell Veterinary Clinic: ${window.location.href}`
                  )}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#0A2463]/15 text-xs font-semibold text-[#0A2463] hover:border-[#01BEFE] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email Guide
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image & Body Content */}
        <div className="bg-white py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 space-y-12">
            <div className="overflow-hidden rounded-[28px] aspect-[16/10] bg-[#0A2463]">
              <SafeImage
                src={article.image}
                alt={article.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-10 max-w-3xl">
              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2463]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-base sm:text-[17px] text-[#605F5E] leading-[1.75]">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {/* Key Takeaways Box */}
            <aside className="rounded-3xl bg-[#0A2463] text-white p-8 sm:p-10 space-y-4 max-w-3xl">
              <p className="text-xs font-semibold text-[#FFD166] uppercase tracking-wider">
                Clinical Takeaways for Pet Parents
              </p>
              <ul className="space-y-3 text-[15px] text-[#EBEEEB]/90">
                {article.keyTakeaways.map((tip) => (
                  <li key={tip} className="flex items-start gap-3">
                    <span
                      className="w-2 h-2 rounded-full bg-[#01BEFE] mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 bg-[#EBEEEB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2463]">
              Related Veterinary Guides
            </h2>
            <Link
              to="/blog"
              className="text-sm font-semibold text-[#0A2463] hover:text-[#01BEFE] transition-colors"
            >
              All Articles
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                to={`/blog/${rel.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-[#0A2463]/10 hover:border-[#01BEFE] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#0A2463] overflow-hidden">
                  <SafeImage
                    src={rel.image}
                    alt={rel.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <p className="text-xs text-[#605F5E]">
                    {rel.category} · {rel.readTime}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0A2463] group-hover:text-[#01BEFE] transition-colors leading-snug">
                    {rel.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCtaBand
        headline="Have Questions About Your Pet's Health?"
        description="Book a dedicated consultation with our veterinary doctors to discuss tailored preventive or medical care."
      />
    </div>
  );
};
