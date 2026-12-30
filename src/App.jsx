import { useState, useEffect } from 'react';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ErrorBoundary from './components/common/ErrorBoundary';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import Blog from './pages/Blog.jsx';
import BlogPost from './pages/BlogPost.jsx';
import { BLOG_POSTS, BLOG_SLUGS, getPost } from './data/blog.js';
import ServicePage from './pages/ServicePage.jsx';
import NotFound from './pages/NotFound.jsx';
import { SERVICES, HOME_FAQS } from './data/services.js';

const SERVICE_SLUGS = Object.keys(SERVICES);
const VALID_TABS = ['about', 'projects', 'services', 'contact', 'blog', ...SERVICE_SLUGS, ...BLOG_SLUGS];
const TAB_PATHS = {
  home: '/', about: '/about', projects: '/projects', services: '/services',
  contact: '/contact', blog: '/blog',
  'technical-seo': '/services/technical-seo',
  'web-development': '/services/web-development',
  'core-web-vitals': '/services/core-web-vitals',
  ...Object.fromEntries(BLOG_POSTS.map((post) => [post.slug, `/blog/${post.slug}`])),
};

function getTabFromPath(pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (clean === '') return 'home';
  if (VALID_TABS.includes(clean)) return clean;
  if (clean.startsWith('services/')) {
    const slug = clean.slice('services/'.length);
    if (SERVICE_SLUGS.includes(slug)) return slug;
  }
  if (clean.startsWith('blog/')) {
    const slug = clean.slice('blog/'.length);
    if (BLOG_SLUGS.includes(slug)) return slug;
  }
  return 'notfound';
}

const SEO_DATA = {
  home: { title: 'Zahid Hussain | Technical SEO & Full-Stack Web Developer', desc: 'Technical SEO, Core Web Vitals and WordPress/MERN web development for B2B and dental businesses in the USA, UK, UAE and Canada. Start with a free RankReady audit.', keywords: 'Technical SEO, Core Web Vitals, Full-Stack Web Developer, WordPress, MERN, Website Audit' },
  about: { title: 'About Zahid Hussain | Technical SEO Consultant & Web Developer, Karachi', desc: 'Meet Zahid Hussain, technical SEO consultant and full-stack web developer in Karachi, Pakistan, helping B2B and dental businesses in the USA, UK, UAE and Canada.', keywords: 'About Zahid Hussain, Technical SEO Consultant, Web Developer Karachi' },
  projects: { title: 'Web Development & Technical SEO Projects | Zahid Hussain', desc: 'Selected web development and technical SEO projects: B2B export websites, clinic software, SEO tools and business web applications by Zahid Hussain.', keywords: 'Web Development Projects, Technical SEO Projects, Portfolio, Case Studies' },
  services: { title: 'Technical SEO, Core Web Vitals & Web Development Services | Zahid Hussain', desc: 'Technical SEO audits and fixes, Core Web Vitals optimisation, and WordPress/MERN web development for B2B and dental businesses. Free audit to start.', keywords: 'Technical SEO Services, Core Web Vitals Service, Web Development Services' },
  contact: { title: 'Contact Zahid Hussain | Technical SEO & Web Development', desc: 'Contact Zahid Hussain for technical SEO, Core Web Vitals fixes and web development. WhatsApp, email, or start with a free RankReady audit.', keywords: 'Contact Zahid Hussain, Hire Technical SEO Specialist, Hire Web Developer' },
  blog: { title: 'Technical SEO & Web Development Articles | Zahid Hussain', desc: 'Practical articles on technical SEO, Core Web Vitals, indexing and web development for B2B and dental website owners.', keywords: 'Technical SEO Articles, Core Web Vitals Guide, Web Development Blog' },
  'technical-seo': { title: 'Technical SEO Services for B2B & Dental Websites | Zahid Hussain', desc: 'Technical SEO audit and fix service: indexing, sitemaps, canonicals, schema and Search Console errors fixed in priority order. Free RankReady audit to start.', keywords: 'Technical SEO Services, Technical SEO Audit, Indexing Fixes, Search Console' },
  'web-development': { title: 'WordPress & MERN Web Development Services | Fast, SEO-Ready Sites', desc: 'WordPress, Elementor, WooCommerce and React/Node.js web development with technical SEO and Core Web Vitals built in from day one.', keywords: 'Web Development Services, WordPress Development, MERN Development, Landing Pages' },
  'core-web-vitals': { title: 'Core Web Vitals Fix Service | Faster LCP, INP & CLS', desc: 'Core Web Vitals fix service for WordPress and Elementor sites: LCP, INP and CLS bottlenecks found, fixed and verified with before/after measurements.', keywords: 'Core Web Vitals Fix, LCP Optimization, PageSpeed, WordPress Speed Optimization' },
  notfound: { title: 'Page Not Found | Zahid Hussain', desc: 'The page you are looking for does not exist or has moved.', keywords: '' },
};

for (const post of BLOG_POSTS) {
  SEO_DATA[post.slug] = { title: post.seoTitle, desc: post.metaDescription, keywords: post.keywords };
}

function faqSchema(faqs) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
}

function pageSchema(tab) {
  const graphs = [];
  if (tab === 'home') graphs.push(faqSchema(HOME_FAQS));
  if (SERVICE_SLUGS.includes(tab)) {
    const s = SERVICES[tab];
    graphs.push({ '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, provider: { '@id': 'https://zahidhussainofficial.com/#person' }, areaServed: ['US', 'GB', 'AE', 'CA'], url: `https://zahidhussainofficial.com${TAB_PATHS[tab]}`, description: SEO_DATA[tab].desc });
    graphs.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zahidhussainofficial.com/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://zahidhussainofficial.com/services' },
      { '@type': 'ListItem', position: 3, name: s.name, item: `https://zahidhussainofficial.com${TAB_PATHS[tab]}` },
    ] });
    graphs.push(faqSchema(s.faqs));
  }
  if (BLOG_SLUGS.includes(tab)) {
    const post = getPost(tab);
    const url = `https://zahidhussainofficial.com${TAB_PATHS[tab]}`;
    graphs.push({ '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.metaDescription, image: `https://zahidhussainofficial.com${post.heroImage}`, datePublished: post.datePublished, dateModified: post.datePublished, author: { '@id': 'https://zahidhussainofficial.com/#person' }, publisher: { '@id': 'https://zahidhussainofficial.com/#person' }, mainEntityOfPage: url, url });
    graphs.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zahidhussainofficial.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://zahidhussainofficial.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ] });
    graphs.push(faqSchema(post.faqs));
  }
  return graphs;
}

export default function App() {
  const [activeTab, setActiveTabState] = useState(() => getTabFromPath(window.location.pathname));
  const setActiveTab = (tab) => {
    const normalized = tab === 'home' || VALID_TABS.includes(tab) ? tab : 'home';
    setActiveTabState(normalized);
    const targetPath = TAB_PATHS[normalized] || '/';
    if (window.location.pathname !== targetPath) window.history.pushState({ tab: normalized }, '', targetPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  useEffect(() => {
    const handlePopState = () => setActiveTabState(getTabFromPath(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  useEffect(() => {
    const seo = SEO_DATA[activeTab] || SEO_DATA.home;
    const path = TAB_PATHS[activeTab] || window.location.pathname;
    const fullUrl = `https://zahidhussainofficial.com${path}`;
    document.title = seo.title;
    const setMeta = (selector, value) => { const el = document.querySelector(selector); if (el) el.setAttribute('content', value); };
    setMeta('meta[name="title"]', seo.title);
    setMeta('meta[name="description"]', seo.desc);
    setMeta('meta[name="keywords"]', seo.keywords);
    setMeta('meta[name="robots"]', activeTab === 'notfound' ? 'noindex, follow' : 'index, follow');
    setMeta('meta[property="og:url"]', fullUrl);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.desc);
    setMeta('meta[property="twitter:url"]', fullUrl);
    setMeta('meta[property="twitter:title"]', seo.title);
    setMeta('meta[property="twitter:description"]', seo.desc);
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute('href', fullUrl);
    document.querySelectorAll('script[data-page-schema]').forEach((el) => el.remove());
    pageSchema(activeTab).forEach((graph) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-page-schema', 'true');
      script.textContent = JSON.stringify(graph);
      document.head.appendChild(script);
    });
  }, [activeTab]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#060012] text-slate-100 flex flex-col font-sans selection:bg-[#f9570c] selection:text-white">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-grow">
          {activeTab === 'home' && <Home setActiveTab={setActiveTab} />}
          {activeTab === 'about' && <About setActiveTab={setActiveTab} />}
          {activeTab === 'projects' && <Projects setActiveTab={setActiveTab} />}
          {activeTab === 'services' && <Services setActiveTab={setActiveTab} />}
          {activeTab === 'contact' && <Contact setActiveTab={setActiveTab} />}
          {activeTab === 'blog' && <Blog setActiveTab={setActiveTab} />}
          {BLOG_SLUGS.includes(activeTab) && <BlogPost slug={activeTab} setActiveTab={setActiveTab} />}
          {SERVICE_SLUGS.includes(activeTab) && <ServicePage slug={activeTab} setActiveTab={setActiveTab} />}
          {activeTab === 'notfound' && <NotFound setActiveTab={setActiveTab} />}
        </main>
        <Footer setActiveTab={setActiveTab} />
      </div>
    </ErrorBoundary>
  );
}
