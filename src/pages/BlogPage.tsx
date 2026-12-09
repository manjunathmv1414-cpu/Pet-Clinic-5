import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES, BLOG_CATEGORIES, type BlogCategory } from '../data/clinicData';
import { SafeImage } from '../components/SafeImage';
import { AppointmentCtaBand } from '../components/AppointmentCtaBand';

const ARTICLES_PER_PAGE = 4;

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.authorName.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const featuredArticle =
    selectedCategory === 'All' && !searchQuery.trim()
      ? BLOG_ARTICLES.find((a) => a.featured) || BLOG_ARTICLES[0]
      : null;

  const listArticles = featuredArticle
    ? filteredArticles.filter((a) => a.slug !== featuredArticle.slug)
    : filteredArticles;

  const totalPages = Math.max(1, Math.ceil(listArticles.length / ARTICLES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArticles = listArticles.slice(
    (safePage - 1) * ARTICLES_PER_PAGE,
    safePage * ARTICLES_PER_PAGE
  );

  const handleCategoryChange = (cat: 'All' | BlogCategory) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="bg-[#EBEEEB]">
      {/* Page Hero + Search */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 paw-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-medium text-[#605F5E]">
                Pet Health Blog · Veterinary Education Library
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#0A2463] leading-[1.06]">
                Better Pet Care Starts with Better Knowledge.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <label htmlFor="blog-search" className="sr-only">
                Search pet health articles
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#605F5E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="blog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search topics, symptoms, or doctor guides..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-[#0A2463]/15 text-sm text-[#0A2463] placeholder:text-[#605F5E]/70 focus:border-[#01BEFE] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Interactive category filter controls */}
          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-[#0A2463] text-white'
                  : 'bg-white text-[#0A2463] hover:bg-[#01BEFE]/20'
              }`}
            >
              All Topics
            </button>
            {BLOG_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-[#0A2463] text-white'
                    : 'bg-white text-[#0A2463] hover:bg-[#01BEFE]/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-12 bg-white border-b border-[#0A2463]/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <Link
              to={`/blog/${featuredArticle.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[28px] bg-[#EBEEEB] p-6 sm:p-8 lg:p-10"
            >
              <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[16/10] bg-[#0A2463]">
                <SafeImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#605F5E]">
                  <span className="text-[#FB3640] font-semibold">Featured Guide</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0A2463] font-semibold">{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A2463] group-hover:text-[#01BEFE] transition-colors leading-tight">
                  {featuredArticle.title}
                </h2>
                <p className="text-base text-[#605F5E] leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#0A2463]">
                    {featuredArticle.authorName}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2463] group-hover:text-[#01BEFE] transition-colors">
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Latest Articles List & Pagination */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          {paginatedArticles.length === 0 ? (
            <div className="rounded-3xl bg-[#EBEEEB] p-12 text-center space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0A2463]">
                No articles matched your search
              </h2>
              <p className="text-sm text-[#605F5E]">
                Try a broader pet health keyword or clear your selected category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#0A2463] text-white font-display text-sm font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {paginatedArticles.map((article) => (
                  <Link
                    key={article.slug}
                    to={`/blog/${article.slug}`}
                    className="group flex flex-col space-y-4"
                  >
                    <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-[#0A2463]">
                      <SafeImage
                        src={article.image}
                        alt={article.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                      />
                    </div>
                    <div className="space-y-2.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#605F5E]">
                        <span className="font-semibold text-[#0A2463]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#0A2463] group-hover:text-[#01BEFE] transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-[15px] text-[#605F5E] leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#0A2463]/10 flex items-center justify-between text-sm">
                      <span className="font-medium text-[#0A2463]">{article.authorName}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#FB3640]">
                        Read More
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Clean Pagination Controls */}
              {totalPages > 1 && (
                <nav
                  aria-label="Blog pagination"
                  className="mt-14 pt-8 border-t border-[#0A2463]/12 flex items-center justify-between"
                >
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="px-5 py-2.5 rounded-xl border border-[#0A2463]/15 text-sm font-semibold text-[#0A2463] disabled:opacity-40 hover:border-[#01BEFE] transition-colors"
                  >
                    Previous
                  </button>
                  <div className="flex items-center gap-2 tabular-nums">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-10 h-10 rounded-xl font-display text-sm font-semibold transition-colors ${
                          pageNum === safePage
                            ? 'bg-[#0A2463] text-white'
                            : 'bg-[#EBEEEB] text-[#0A2463] hover:bg-[#01BEFE]/25'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="px-5 py-2.5 rounded-xl border border-[#0A2463]/15 text-sm font-semibold text-[#0A2463] disabled:opacity-40 hover:border-[#01BEFE] transition-colors"
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      <AppointmentCtaBand />
    </div>
  );
};
