// Blog posts for zahidhussainofficial.com
// Add new posts here; listing page, routing, SEO meta and schema pick them up automatically.

export const BLOG_POSTS = [
  {
    slug: 'core-web-vitals-fix-guide',
    title: 'Core Web Vitals Fix Guide: LCP, INP and CLS Explained for Business Owners',
    seoTitle: 'Core Web Vitals Fix Guide: Fix LCP, INP & CLS | Zahid Hussain',
    metaDescription:
      'Core Web Vitals fix guide for B2B and dental website owners: what LCP, INP and CLS mean, why pages fail, and the fixes that actually move the numbers.',
    keywords: 'Core Web Vitals fix, LCP optimization, INP fix, CLS fix, WordPress speed, PageSpeed',
    category: 'Core Web Vitals',
    datePublished: '2026-12-30',
    dateLabel: '30 December 2026',
    readingTime: '8 min read',
    excerpt:
      'Your homepage can look perfect and still lose enquiries before it finishes loading. This guide explains the three Core Web Vitals in plain language — and the practical fixes behind each one.',
    heroImage: '/images/blog/core-web-vitals-fix-guide.webp',
    heroAlt: 'Core Web Vitals fix guide infographic showing LCP, INP and CLS performance gauges',
    faqs: [
      {
        q: 'What are good Core Web Vitals scores?',
        a: 'Google considers LCP good at 2.5 seconds or less, INP good at 200 milliseconds or less, and CLS good at 0.1 or less. These are measured on real visitors over a 28-day window, not just in a one-off lab test, so a single green PageSpeed result is encouraging but not the whole picture.',
      },
      {
        q: 'Why does my site pass on desktop but fail on mobile?',
        a: 'Most business websites are built and checked on a fast office connection and a powerful laptop. Your visitors are often on mid-range phones and mobile data. Slower processors make JavaScript heavier, and slower networks make large hero images and fonts arrive later, so mobile is where LCP and INP problems usually show up first.',
      },
      {
        q: 'Will fixing Core Web Vitals guarantee higher rankings?',
        a: 'No honest specialist can guarantee rankings. Core Web Vitals are one part of Google\u2019s page experience signals, and content relevance still matters more. What fixing them does do is remove a real obstacle: pages that load quickly and respond instantly keep more of the visitors you already earn from search, ads and referrals.',
      },
      {
        q: 'How long does a Core Web Vitals fix usually take?',
        a: 'It depends on what is actually broken. Image and font fixes can show results quickly, while theme-level JavaScript or a slow hosting setup takes longer to untangle. In my fix sprints the work itself typically takes 5\u20137 days, and then Google needs time to collect fresh field data before Search Console reflects the improvement.',
      },
      {
        q: 'Do I need to rebuild my website to pass Core Web Vitals?',
        a: 'Usually not. Most WordPress and Elementor sites I audit fail for fixable reasons: oversized images, too many add-ons loading everywhere, unoptimized fonts, or no caching. A rebuild only makes sense when the theme or builder setup itself is the bottleneck and patching it costs more than starting clean.',
      },
    ],
    blocks: [
      {
        type: 'p',
        text: 'A dental patient searches for an emergency appointment, taps your result, and watches a blank screen for four seconds. She does not think, "this clinic must be busy." She taps back and calls the next clinic. The same thing happens to B2B buyers comparing suppliers on a phone between meetings. The page never got a chance to sell anything, because it never really arrived.',
      },
      {
        type: 'p',
        text: 'That gap between tapping and seeing something useful is exactly what Core Web Vitals measure. They are Google\u2019s three numbers for how a page feels to a real visitor: how fast the main content appears, how quickly the page responds when someone interacts with it, and how much the layout jumps around while loading. This guide explains each one in plain language, why business websites commonly fail them, and the fixes that actually move the numbers — the same order I work through in a fix sprint.',
      },
      { type: 'metrics' },
      { type: 'h2', text: 'First, a quick reality check on the numbers' },
      {
        type: 'p',
        text: 'Google marks LCP as good at 2.5 seconds or less, INP as good at 200 milliseconds or less, and CLS as good at 0.1 or less. Two things about these thresholds surprise most owners. First, they come from real Chrome visitors over the last 28 days, not from a single test you run at your desk. Second, mobile and desktop are judged separately, and mobile is almost always the harder test.',
      },
      {
        type: 'p',
        text: 'So if PageSpeed Insights shows green once but Search Console still reports "poor" URLs, both can be telling the truth. The lab test is a snapshot under controlled conditions; the field data is your actual audience on actual phones. I use the lab test to find causes and the field data to confirm the cure.',
      },
      { type: 'h2', text: 'LCP: how long until the main thing appears' },
      {
        type: 'p',
        text: 'Largest Contentful Paint is the moment the biggest visible element — usually your hero headline, hero image, or a large banner — finishes rendering. For most service businesses, LCP is the number that decides whether a visitor stays or leaves, because until that moment the page feels broken.',
      },
      { type: 'h3', text: 'Why LCP is usually slow' },
      {
        type: 'ul',
        items: [
          'A hero image uploaded straight from a camera or stock site at several megabytes, then shrunk by CSS to fit the screen. The browser still downloads every byte.',
          'A slider or video background in the hero, where the "largest element" keeps changing and nothing settles quickly.',
          'Slow server response (TTFB), so the browser waits before it can even start downloading the page.',
          'Render-blocking CSS and JavaScript from the theme, page builder and a stack of add-ons, all loading before anything can paint.',
          'Web fonts that arrive late, so the headline waits invisible or swaps in after the rest of the page.',
        ],
      },
      { type: 'h3', text: 'Fixes that work' },
      {
        type: 'ul',
        items: [
          'Compress and resize the hero image to the size it is actually displayed at, convert it to WebP, and preload it so the browser fetches it first instead of discovering it late.',
          'Never lazy-load the hero image. Lazy loading is for images below the fold; applying it to the LCP element is one of the most common self-inflicted wounds I see.',
          'Cut the hero down to one clear message and one image. If a slider earns its place commercially, keep it — but know it is usually the first thing I recommend removing.',
          'Turn on full-page caching and, for international audiences, a CDN, so a visitor in London or Dubai is not waiting on a single distant server.',
          'Load only the font weights you use, and use font-display: swap so text appears immediately in a fallback font instead of staying invisible.',
        ],
      },
      {
        type: 'p',
        text: 'Notice what is not on this list: installing another speed plugin and hoping. Caching plugins help, but they cannot shrink a 4 MB hero image for you or undo a slider. LCP fixes are mostly about sending less, earlier.',
      },
      { type: 'h2', text: 'INP: how the page feels when someone taps' },
      {
        type: 'p',
        text: 'Interaction to Next Paint replaced the older FID metric in March 2024, and it is stricter: it looks at how long the page takes to visibly respond to taps, clicks and key presses throughout the visit, not just the first one. When INP is poor, the site feels sticky — you tap the menu or the "Book appointment" button and nothing seems to happen, so you tap again.',
      },
      { type: 'h3', text: 'Why INP is usually poor' },
      {
        type: 'ul',
        items: [
          'Heavy JavaScript from page-builder add-ons, chat widgets, popups, sliders and tracking scripts all competing for the phone\u2019s processor.',
          'Long tasks that block the main thread: while one script runs for half a second, the browser cannot respond to a tap.',
          'Third-party embeds — maps, review widgets, booking iframes — that bring their own scripts and their own delays.',
          'Click handlers that trigger expensive work immediately, like filtering a large list or recalculating a layout on every tap.',
        ],
      },
      { type: 'h3', text: 'Fixes that work' },
      {
        type: 'ul',
        items: [
          'Audit your add-ons honestly. Every Elementor add-on pack, popup tool and widget adds JavaScript to every page, including pages that never use it. Removing what you do not use is the cheapest INP fix there is.',
          'Delay non-essential scripts until after the page is usable, and load chat or review widgets on interaction or after a few seconds instead of immediately.',
          'Replace heavy embeds with lightweight alternatives where possible — for example, a static map image that links to Google Maps instead of a live embedded map on every page.',
          'Break up long JavaScript tasks so the browser can respond between them, and give instant visual feedback (a pressed state, a spinner) the moment a button is tapped.',
        ],
      },
      {
        type: 'p',
        text: 'INP is the metric owners feel least in a report and most in real life. A page can load in two seconds and still feel broken if every tap lags. On a booking or enquiry page, that lag is measured in lost appointments.',
      },
      { type: 'h2', text: 'CLS: stop the page from jumping around' },
      {
        type: 'p',
        text: 'Cumulative Layout Shift measures how much visible content moves unexpectedly while the page loads. You have felt it: you go to tap a phone number and a banner loads above it, pushing the number down so you tap an advert or the wrong link instead. On a clinic or B2B site, that one mis-tap can be the enquiry.',
      },
      { type: 'h3', text: 'Why CLS happens' },
      {
        type: 'ul',
        items: [
          'Images and videos without width and height, so the browser reserves no space and text jumps when they load.',
          'Late-loading banners, cookie notices or announcement bars that push the whole page down.',
          'Web fonts swapping in with different sizes, reflowing headlines and buttons.',
          'Embeds and iframes (maps, videos, social feeds) with no reserved height.',
        ],
      },
      { type: 'h3', text: 'Fixes that work' },
      {
        type: 'ul',
        items: [
          'Set explicit width and height (or an aspect ratio) on every image and video so space is reserved before the file arrives.',
          'Reserve space for banners and embeds, or overlay notices instead of inserting them into the layout.',
          'Use font-display: swap with a fallback font close in size to your brand font, so the swap barely moves anything.',
          'Test the page on a throttled connection. Layout shift hides on fast office Wi-Fi and shows itself immediately on a slow mobile network.',
        ],
      },
      {
        type: 'p',
        text: 'CLS is usually the fastest of the three to fix, because the causes are visible and mechanical. It is also the one that most directly protects your calls and form submissions from accidental mis-taps.',
      },
      { type: 'h2', text: 'The order I fix things in' },
      {
        type: 'p',
        text: 'When I audit a site, I do not chase all three numbers at once. The sequence matters because the fixes overlap:',
      },
      {
        type: 'ol',
        items: [
          'Measure first. Check Search Console field data and run PageSpeed Insights on the homepage and the main money page — a service page, a booking page, a landing page. Fix the pages that earn, not just the homepage.',
          'Fix LCP next, because it is what visitors feel first and its fixes (images, fonts, caching, server response) often help everything else.',
          'Then CLS, because reserved space and font handling are quick wins that stop mis-taps immediately.',
          'Then INP, which usually means the harder conversations: which add-ons, widgets and scripts genuinely earn their weight.',
          'Re-measure, then wait for field data. Lab scores improve the same day; Search Console needs fresh real-visitor data, so judge the result over the following weeks, not the following hour.',
        ],
      },
      {
        type: 'callout',
        text: 'A green PageSpeed score is not the goal. The goal is a patient or buyer who taps your result, sees your offer quickly, and can call or enquire without fighting the page. The score is just how we check we got there.',
      },
      { type: 'h2', text: 'What this means for your website' },
      {
        type: 'p',
        text: 'If your site fails Core Web Vitals, it does not mean your business is behind or your website needs replacing. In most audits I run, the causes are ordinary: an oversized hero image, a handful of add-ons loading everywhere, fonts and embeds with no reserved space. Ordinary causes have practical fixes, and they can be done in priority order without redesigning anything.',
      },
      {
        type: 'p',
        text: 'Start by checking your own numbers. Open Search Console\u2019s Core Web Vitals report, or run your homepage and your main service page through PageSpeed Insights and look at the mobile result first. If LCP is above 2.5 seconds or INP is flagged poor, you now know where to look — and if you would rather have the fix list done for you, that is exactly what my Core Web Vitals fix service and free RankReady audit are for.',
      },
    ],
  },
  {
    slug: 'google-indexing-problems',
    title: 'Why Your Pages Are Not Indexed by Google — and How to Fix It',
    seoTitle: 'Google Indexing Problems: Why Pages Don\u2019t Get Indexed | Zahid Hussain',
    metaDescription:
      'Pages missing from Google? This guide explains the real indexing problems behind Search Console reports — crawled not indexed, noindex, canonicals — and the fixes in order.',
    keywords: 'Google indexing problems, page not indexed, crawled currently not indexed, Search Console indexing, technical SEO',
    category: 'Technical SEO',
    datePublished: '2026-12-30',
    dateLabel: '30 December 2026',
    readingTime: '8 min read',
    excerpt:
      'You published the page, shared the link, and Google still acts like it does not exist. Indexing problems are rarely mysterious — this guide shows how to read Search Console and fix the actual cause.',
    heroImage: '/images/blog/google-indexing-problems.webp',
    heroAlt: 'Technical SEO specialist checking Google indexing problems in Search Console',
    faqs: [
      {
        q: 'How long does Google take to index a new page?',
        a: 'There is no fixed schedule. A well-linked page on an established site can be indexed within days, while a new site with few internal links can wait weeks. Requesting indexing in Search Console puts the URL in a priority crawl queue, but it does not guarantee indexing — Google still decides whether the page is worth keeping in its index.',
      },
      {
        q: 'What does "Crawled — currently not indexed" mean?',
        a: 'It means Google visited the page and chose not to add it to the index for now. Common reasons are thin or duplicate content, weak internal linking, or the page looking too similar to another page on your site. It is a quality and importance signal more than a technical error, so resubmitting the same page repeatedly rarely helps.',
      },
      {
        q: 'Should I request indexing for every page?',
        a: 'No. Request indexing for important new or significantly updated pages — service pages, key landing pages, major articles. For the rest, a correct sitemap and strong internal links let Google discover pages naturally. Mass-requesting low-value URLs wastes crawl attention you want spent on pages that earn enquiries.',
      },
      {
        q: 'Can a page be indexed but still not rank?',
        a: 'Yes, and this confuses many owners. Indexing only means Google stored the page and can show it. Ranking depends on relevance, content quality, links and competition. If your page is indexed but invisible, the problem has moved from technical SEO to content and authority — a different fix.',
      },
      {
        q: 'Why did my indexed page suddenly disappear from Google?',
        a: 'The usual causes are a noindex tag added during a site update, a canonical pointing to another URL, the page returning an error, or Google deciding a duplicate version is the better one. Check the URL in Search Console\u2019s inspection tool first — it tells you exactly which version Google chose and why.',
      },
    ],
    blocks: [
      {
        type: 'p',
        text: 'A clinic owner publishes a new treatment page, sends the link to a friend, and then searches for it on Google. Nothing. A B2B company launches a service page before a trade show and it never appears. The page works when you type the address directly, so it feels like Google is ignoring you on purpose. It usually is not — indexing is a decision Google makes page by page, and when a page is missing there is almost always a specific, findable reason.',
      },
      {
        type: 'p',
        text: 'This guide walks through how indexing actually works, how to read the messages in Google Search Console without guessing, and the fixes in the order I apply them during a technical SEO audit. No tricks, no mass-submission tools — just the causes that account for nearly every "my page is not on Google" case I see.',
      },
      {
        type: 'cards',
        items: [
          { icon: 'search', name: 'Discover', label: 'Step 1 — Crawling', desc: 'Google finds your page through links and your sitemap, then visits it.' },
          { icon: 'fileSearch', name: 'Decide', label: 'Step 2 — Indexing', desc: 'Google judges whether the page is unique and useful enough to store.' },
          { icon: 'wrench', name: 'Display', label: 'Step 3 — Ranking', desc: 'Only indexed pages can appear in search results and earn clicks.' },
        ],
      },
      { type: 'h2', text: 'Crawling, indexing and ranking are three different things' },
      {
        type: 'p',
        text: 'Most indexing frustration comes from mixing these up. Crawling is Google visiting the page. Indexing is Google storing it in the big library it searches from. Ranking is where it appears when someone searches. A page can be crawled but not indexed, and indexed but ranking on page nine where nobody sees it. Each stage has different causes, so the first job is finding out which stage your page is actually stuck at.',
      },
      {
        type: 'p',
        text: 'Search Console\u2019s URL Inspection tool answers that in seconds. Paste the exact URL, and Google tells you whether it is on Google, when it was last crawled, which canonical version was chosen, and whether anything is blocking it. I start every indexing investigation there, because guessing from the outside wastes days.',
      },
      { type: 'h2', text: 'The Search Console messages, translated' },
      { type: 'h3', text: '"Discovered — currently not indexed"' },
      {
        type: 'p',
        text: 'Google knows the URL exists — usually from your sitemap or a link — but has not crawled it yet. This is common on new sites and on sites where Google has learned that most pages are low value, so it crawls slowly. The fix is rarely technical: link to the page from relevant, already-indexed pages, make sure it is in your sitemap, and improve the overall quality signals of the site so Google visits more often.',
      },
      { type: 'h3', text: '"Crawled — currently not indexed"' },
      {
        type: 'p',
        text: 'This is the message owners find most insulting, because Google came, looked, and left. In practice it usually means the page looked thin, duplicated another page, or seemed unimportant because nothing on your own site links to it. A service page with two short paragraphs that resemble your other service pages is a classic candidate. The fix is to make the page genuinely distinct and useful — specific details, real questions answered, clear purpose — and to link to it from your services overview and related articles.',
      },
      { type: 'h3', text: '"Excluded by noindex tag" and "Blocked by robots.txt"' },
      {
        type: 'p',
        text: 'These are instructions your own site is giving Google. A noindex tag is often left behind from a staging site, a maintenance plugin, or a page template someone copied. Robots.txt blocks are similar accidents — a rule meant for admin pages that also catches real content. Both are quick fixes once found, which is why checking them comes before rewriting anything.',
      },
      { type: 'h3', text: '"Alternate page with proper canonical tag" and "Duplicate without user-selected canonical"' },
      {
        type: 'p',
        text: 'Canonical tags tell Google which version of a page is the main one. When they point at the wrong URL — a homepage, an old slug, a parameter version — Google obediently indexes that version instead of yours. Duplicate messages mean Google found near-identical pages and picked one itself, which may not be the one you wanted. The fix is one clear canonical per page, pointing to itself, and merging or differentiating pages that genuinely overlap.',
      },
      { type: 'h2', text: 'The quiet causes nobody checks' },
      {
        type: 'ul',
        items: [
          'Orphan pages: the page exists but nothing on your site links to it. If you cannot reach it by clicking from the homepage, Google treats it as unimportant too.',
          'A sitemap full of junk: old URLs, redirects, noindexed pages and 404s teach Google that your sitemap cannot be trusted, so new URLs in it get less attention.',
          'Thin, templated content: ten location or service pages that differ only by a city name read as duplicates, and Google indexes one or none of them.',
          'Server errors and slow responses during crawling: if Googlebot repeatedly gets timeouts or 5xx errors, it crawls less and drops pages it cannot reliably fetch.',
          'JavaScript-only content: if your important text only appears after scripts run, some of it may be missed or delayed in indexing, especially on smaller sites.',
          'Accidental password protection or "coming soon" mode left on after a redesign — more common than anyone admits.',
        ],
      },
      { type: 'h2', text: 'The fix order I use in an audit' },
      {
        type: 'ol',
        items: [
          'Inspect the exact URL in Search Console and write down the stated reason. Never fix by folklore.',
          'Rule out self-inflicted blocks first: noindex, robots.txt, canonical pointing elsewhere, login walls, server errors.',
          'Check the sitemap: only live, indexable, canonical URLs belong in it. Remove redirects, 404s and duplicates.',
          'Fix internal linking: link the page from your services overview, related pages and relevant articles with descriptive anchor text.',
          'Strengthen the page itself if it was crawled but not indexed: unique, specific, genuinely helpful content that does not duplicate a sibling page.',
          'Request indexing once, for the important URL, after the fixes — then monitor the Pages report over the following weeks instead of resubmitting daily.',
        ],
      },
      {
        type: 'callout',
        text: 'Requesting indexing is a nudge, not a command. If the underlying reason is thin content or no internal links, Google will crawl the page again and make the same decision. Fix the reason first, then ask.',
      },
      { type: 'h2', text: 'What good looks like' },
      {
        type: 'p',
        text: 'On a healthy site, the Pages report in Search Console is boring: your important pages are indexed, the excluded ones are excluded on purpose (thank-you pages, admin areas, duplicates you merged), and new pages appear within days because internal links and the sitemap point Google straight at them. That boring state is exactly what technical SEO is for — not chasing algorithms, but removing every reason Google has to skip your pages.',
      },
      {
        type: 'p',
        text: 'If your service pages are stuck in "crawled — currently not indexed" or have vanished after a redesign, start with URL Inspection on the exact address and work through the order above. And if you would rather have the diagnosis done for you, my technical SEO service and free RankReady audit cover indexing, sitemaps, canonicals and Search Console errors in one pass.',
      },
      { type: 'h2', text: 'A note on new websites and redesigns' },
      {
        type: 'p',
        text: 'Indexing problems spike after redesigns, because URLs change, redirects get missed, and staging settings leak into the live site. If you are rebuilding, map every old URL to its new equivalent with a permanent redirect, keep the pages that already rank, and check Search Console daily for the first two weeks. Most "Google dropped us after the redesign" stories were preventable in an afternoon of redirect mapping — and far more expensive to repair months later, after rankings and links have decayed.',
      },
      { type: 'links', items: [{ tab: 'technical-seo', label: 'Technical SEO service' }] },
    ],
  },
  {
    slug: 'wordpress-speed-optimization',
    title: 'WordPress Speed Optimization: Practical Fixes for Elementor Sites',
    seoTitle: 'WordPress Speed Optimization Guide for Elementor Sites | Zahid Hussain',
    metaDescription:
      'A practical WordPress speed optimization guide for Elementor sites: images, add-ons, caching, fonts and hosting — the fixes that matter, in the order to apply them.',
    keywords: 'WordPress speed optimization, Elementor speed, WordPress performance, speed up WordPress, Core Web Vitals WordPress',
    category: 'WordPress Speed',
    datePublished: '2026-12-30',
    dateLabel: '30 December 2026',
    readingTime: '8 min read',
    excerpt:
      'Elementor is not slow by default — uncontrolled add-ons, oversized images and cheap hosting are. This guide covers the WordPress speed fixes that actually matter, without rebuilding your site.',
    heroImage: '/images/blog/wordpress-speed-optimization.webp',
    heroAlt: 'Fast WordPress and Elementor website speed optimization dashboard',
    faqs: [
      {
        q: 'Is Elementor bad for website speed?',
        a: 'Elementor adds overhead compared with hand-coded pages, but a well-built Elementor site can load quickly and pass Core Web Vitals. Most slow Elementor sites I audit are slow because of add-on packs loading everywhere, uncompressed images and weak hosting — not because Elementor itself is incapable.',
      },
      {
        q: 'Which speed plugin should I install?',
        a: 'One good caching and optimization plugin is enough; stacking three of them causes conflicts and can break layouts. The plugin matters less than the basics it cannot do for you: resizing images, removing unused add-ons, and choosing decent hosting. Install one, configure it carefully, and test after every change.',
      },
      {
        q: 'How fast should my WordPress site load?',
        a: 'Aim for the main content to appear within about 2.5 seconds on mobile (Google\u2019s LCP threshold) and for pages to respond instantly to taps. Chasing a perfect 100 score is usually a poor use of money; a fast, stable page that visitors can actually use beats a fragile perfect score.',
      },
      {
        q: 'Will speed optimization break my site design?',
        a: 'It can if done carelessly — aggressive CSS and JavaScript minification or removing "unused" files sometimes breaks menus, sliders or forms. That is why changes should be made one at a time with a backup, and key pages checked on mobile afterwards. Done properly, visitors see the same design, just sooner.',
      },
      {
        q: 'Do I need better hosting, or can plugins fix everything?',
        a: 'Plugins cannot fix a slow server. If your time to first byte is consistently high even with caching on, the hosting is the bottleneck and no plugin will fully hide it. For most small business sites, quality managed WordPress hosting with server-level caching is one of the highest-value speed investments.',
      },
    ],
    blocks: [
      {
        type: 'p',
        text: 'Every week a business owner tells me the same story: "My designer said the site is finished, but it takes forever to load, and someone told me Elementor is the problem, so I need a rebuild." Sometimes a rebuild is right. Far more often, the site is slow for ordinary, fixable reasons — and the rebuild quote is an expensive way to avoid finding them.',
      },
      {
        type: 'p',
        text: 'This guide covers WordPress speed optimization the way I approach it in an audit: measure first, fix the biggest causes in order, and check the result on a real phone. It is written for owners of Elementor and WooCommerce sites who want to understand what they are paying for, whether they do the work themselves or hire it out.',
      },
      {
        type: 'cards',
        items: [
          { icon: 'image', name: 'Images', label: 'Usually cause #1', desc: 'Oversized photos are the single most common reason WordPress pages load slowly.' },
          { icon: 'zap', name: 'Add-ons', label: 'Usually cause #2', desc: 'Every Elementor add-on pack loads scripts on every page, used or not.' },
          { icon: 'server', name: 'Hosting', label: 'Usually cause #3', desc: 'A slow server delays everything before the page even starts downloading.' },
        ],
      },
      { type: 'h2', text: 'Measure before you touch anything' },
      {
        type: 'p',
        text: 'Run your homepage and your main money page — a service page, a booking page, a product page — through PageSpeed Insights and look at the mobile result. Note the Largest Contentful Paint, the total page size, and the list of opportunities Google flags. Then open the site on your own phone on mobile data, not office Wi-Fi. That combination tells you what visitors actually experience and stops you fixing things that were never broken.',
      },
      {
        type: 'p',
        text: 'One warning: do not obsess over the score itself. I have seen sites with a score in the 90s that felt sluggish because taps lagged, and sites in the 70s that felt instant. The score is a diagnostic tool. The goal is a page that appears quickly and responds immediately.',
      },
      { type: 'h2', text: 'Fix 1: images, the usual biggest win' },
      {
        type: 'ul',
        items: [
          'Resize images to the size they are displayed at. A hero banner shown at 1600 pixels wide does not need a 5000-pixel original, yet WordPress will happily serve it.',
          'Compress before or during upload and use WebP format, which is typically much smaller than JPEG or PNG at the same visual quality.',
          'Preload the hero image and never lazy-load it; lazy-load everything below the fold instead.',
          'Set width and height on images so the layout does not jump while they load.',
          'Be honest about sliders and background videos. They are heavy, they delay the main content, and visitors rarely wait for slide three.',
        ],
      },
      {
        type: 'p',
        text: 'On many sites this single step removes more page weight than every other fix combined. If your homepage is several megabytes, images are almost certainly why.',
      },
      { type: 'h2', text: 'Fix 2: add-on discipline' },
      {
        type: 'p',
        text: 'Elementor itself is manageable. The problem is the ecosystem around it: three add-on packs, a popup builder, a chat widget, a reviews widget, two sliders and a form plugin with its own styling library — each loading CSS and JavaScript on every page of the site, including pages that never use them. Your contact page ends up downloading the code for a pricing table it does not contain.',
      },
      {
        type: 'ul',
        items: [
          'List every plugin and ask what breaks if it goes. Unused and duplicated plugins should be removed, not just deactivated.',
          'Prefer one add-on pack used well over three packs used occasionally.',
          'Use Elementor\u2019s own asset loading options and your optimization plugin\u2019s per-page controls so heavy widgets only load where they appear.',
          'Delay chat widgets, popups and review embeds until after the page is usable, or load them when a visitor interacts.',
          'Replace live embeds where possible — a static map image linking to Google Maps is far lighter than an embedded map on every page.',
        ],
      },
      { type: 'h2', text: 'Fix 3: caching and a CDN, configured properly' },
      {
        type: 'p',
        text: 'Caching means WordPress builds each page once and serves the saved copy, instead of rebuilding it from the database for every visitor. On decent hosting this happens at server level; otherwise one well-configured caching plugin does the job. What matters is that it is actually working — I regularly find caching plugins installed but disabled, or configured so aggressively that logged-in users and carts break.',
      },
      {
        type: 'p',
        text: 'A content delivery network (CDN) stores copies of your images and files on servers near your visitors. If your clients are in the UK, USA, UAE or Canada and your server is in one country, a CDN removes a real, physical delay. Many hosts include one; otherwise Cloudflare\u2019s free tier is a sensible start for most small business sites.',
      },
      { type: 'h2', text: 'Fix 4: fonts and third-party scripts' },
      {
        type: 'ul',
        items: [
          'Load only the font families and weights you actually use. Four weights of two families is eight files your visitors download before text settles.',
          'Host fonts locally or use font-display: swap so text appears immediately instead of staying invisible while fonts load.',
          'Audit tracking scripts. Analytics, pixels, heatmaps and chat tools each add weight; keep the ones you genuinely read and remove the rest.',
          'Check that scripts are not loading twice — duplicated analytics tags from a theme and a plugin are surprisingly common.',
        ],
      },
      { type: 'h2', text: 'Fix 5: hosting and the database' },
      {
        type: 'p',
        text: 'If pages still start slowly after caching — a high time to first byte — the server is the bottleneck. Bargain shared hosting packs hundreds of sites onto one machine, and your site queues behind all of them. Moving to quality managed WordPress hosting often improves speed more than a week of plugin tuning, and it usually includes server caching, backups and staging as well.',
      },
      {
        type: 'p',
        text: 'While you are there, clean the database: old post revisions, expired transients and orphaned plugin data accumulate over years. This will not transform a slow site on its own, but it helps the admin and any uncached pages, and it is part of keeping WordPress healthy.',
      },
      { type: 'h2', text: 'The order to apply all this' },
      {
        type: 'ol',
        items: [
          'Back up the site, then measure the homepage and main service page on mobile.',
          'Fix images first — resize, compress, WebP, preload the hero, lazy-load the rest.',
          'Remove unused plugins and add-ons; delay widgets and embeds.',
          'Configure one caching solution properly and add a CDN if your audience is international.',
          'Trim fonts and third-party scripts.',
          'Re-measure. If the server is still the bottleneck, upgrade hosting rather than adding more plugins.',
          'Check key pages and forms on a real phone after every stage, not just at the end.',
        ],
      },
      {
        type: 'callout',
        text: 'Speed work fails when it is treated as installing a plugin. It succeeds when it is treated as removing weight — images, add-ons, scripts — in the order that matters, and proving the result on a phone.',
      },
      { type: 'h2', text: 'When a rebuild really is the answer' },
      {
        type: 'p',
        text: 'Sometimes the honest answer is that the theme is bloated, the builder setup fights every optimization, or the site has been patched by five different people into something nobody understands. In that case a clean rebuild — WordPress built lean, or a modern stack where it fits — costs less than endless patching. The way to decide is measurement: if the fixes above cannot get the main pages loading quickly, the foundation is the problem.',
      },
      {
        type: 'p',
        text: 'If your Elementor site feels slow and you want the cause list before spending on a rebuild, that is exactly what my Core Web Vitals fix service and free RankReady audit are for. You get the issues in priority order, with the expected impact of each, and then you decide.',
      },
      { type: 'h2', text: 'Keep it fast after the fix' },
      {
        type: 'p',
        text: 'Speed is not a one-time project; it decays. Every new plugin, uncompressed image and marketing script adds weight back. Build simple habits: compress images before upload, question every new plugin, update WordPress and Elementor regularly with a backup first, and re-check your main pages in PageSpeed Insights every few months. Clinics and B2B firms that treat speed as maintenance keep the gains; those that treat it as a one-off fix usually call again within a year, wondering where the performance went.',
      },
      {
        type: 'links',
        items: [
          { tab: 'core-web-vitals', label: 'Core Web Vitals fix service' },
          { tab: 'web-development', label: 'Web development service' },
        ],
      },
    ],
  },
  {
    slug: 'dental-website-seo',
    title: 'Dental Website SEO: How Clinics Get Found by Local Patients',
    seoTitle: 'Dental Website SEO Guide: Local SEO for Clinics | Zahid Hussain',
    metaDescription:
      'Dental website SEO explained for clinic owners: Google Business Profile, treatment pages, reviews and local search — how patients actually find and choose a dentist.',
    keywords: 'dental website SEO, dental SEO, local SEO for dentists, Google Business Profile dental, dental marketing',
    category: 'Dental SEO',
    datePublished: '2026-12-30',
    dateLabel: '30 December 2026',
    readingTime: '8 min read',
    excerpt:
      'Patients do not search for your homepage — they search for a treatment near them, then choose from the map and the reviews. This guide shows how dental SEO actually works.',
    heroImage: '/images/blog/dental-website-seo.webp',
    heroAlt: 'Dental clinic local SEO and Google Business Profile visibility for nearby patients',
    faqs: [
      {
        q: 'How long does dental SEO take to show results?',
        a: 'Technical fixes and a properly completed Google Business Profile can improve visibility within weeks. Ranking treatment pages competitively in a busy city usually takes months of consistent work. Anyone promising a top position in a fixed number of days is selling something Google does not offer.',
      },
      {
        q: 'Do I need a separate page for every treatment?',
        a: 'For the treatments you want patients for, yes. A dedicated page for implants, Invisalign, emergency dentistry and so on lets Google match each search to a relevant page, and lets patients find prices, process and reassurance in one place. One generic services page cannot do that job for every treatment.',
      },
      {
        q: 'How important are Google reviews for a dental clinic?',
        a: 'Very. Reviews influence both whether you appear prominently in local results and whether a patient chooses you over the clinic listed above you. A steady flow of genuine recent reviews, with thoughtful replies, is one of the strongest local signals a clinic can build — and it cannot be faked safely.',
      },
      {
        q: 'Should my clinic website mention prices?',
        a: 'Patients search for treatment costs constantly, and pages that answer honestly tend to earn the click and the enquiry. You do not need a fixed price for everything; ranges, "from" prices and what affects the final cost build trust and filter out unsuitable enquiries before they reach your front desk.',
      },
      {
        q: 'Is Google Ads a substitute for dental SEO?',
        a: 'Ads can bring patients quickly, especially for high-value treatments, but the moment you stop paying, the visibility stops. SEO and your Google Business Profile build an asset that keeps working. Many clinics use ads for immediate demand while SEO builds underneath — the two are complements, not substitutes.',
      },
    ],
    blocks: [
      {
        type: 'p',
        text: 'Nobody wakes up with toothache and searches for the name of a dental clinic they have never heard of. They search "emergency dentist near me", "Invisalign cost" plus their city, or "dentist open Saturday" — and then they choose from what Google puts in front of them: the map results, the star ratings, and the first few websites that look trustworthy and easy to contact.',
      },
      {
        type: 'p',
        text: 'That behaviour is the whole of dental SEO. Your job is not to rank for your own name — you probably already do. Your job is to be the obvious choice when a nearby patient searches for a treatment. This guide covers the pieces that decide that, in the order I would fix them for a clinic in the USA, UK, UAE or Canada.',
      },
      {
        type: 'cards',
        items: [
          { icon: 'mapPin', name: 'Be Found', label: 'Google Business Profile', desc: 'The map listing is where most local patient journeys start and end.' },
          { icon: 'stethoscope', name: 'Be Relevant', label: 'Treatment Pages', desc: 'A dedicated page for each treatment matches how patients actually search.' },
          { icon: 'star', name: 'Be Chosen', label: 'Reviews & Trust', desc: 'Recent genuine reviews turn visibility into booked appointments.' },
        ],
      },
      { type: 'h2', text: 'Start with your Google Business Profile' },
      {
        type: 'p',
        text: 'For local searches, the map pack — the three clinics with the map at the top of Google — takes the majority of clicks. Your Google Business Profile is what puts you there, and it is free. Yet I routinely audit clinics whose profile has the wrong category, outdated opening hours, no services listed, and three blurry photos from 2019.',
      },
      {
        type: 'ul',
        items: [
          'Choose the most accurate primary category (usually "Dentist" or "Dental clinic") and add relevant secondary categories for specialties you genuinely offer.',
          'List your treatments as services, with descriptions, so Google can match you to treatment searches.',
          'Keep opening hours exact, including holidays — a patient who finds you closed after Google said open rarely tries again.',
          'Add real photos regularly: reception, treatment rooms, the team. Stock smiles do not build the trust that real premises do.',
          'Make sure the phone number, address and website link are correct, and that the website link goes to a page that loads fast on mobile.',
        ],
      },
      { type: 'h2', text: 'Treatment pages: one page per reason to visit' },
      {
        type: 'p',
        text: 'A single services page listing twenty treatments in bullet points cannot rank for any of them properly, and it does not reassure a nervous patient either. Each treatment you want to grow deserves its own page that answers the questions patients actually ask: Am I suitable? What happens at each visit? How long does it take? What does it cost, roughly? What could go wrong, and how do you handle it?',
      },
      {
        type: 'p',
        text: 'Write those pages for a worried human first and Google second. Clear headings, honest pricing guidance, before-and-after photos where you have consent, and a simple next step — call, WhatsApp, or book online — visible without scrolling. Then link each treatment page from your homepage and services overview so both patients and Google can find them easily.',
      },
      { type: 'h2', text: 'Reviews: the trust engine you cannot buy' },
      {
        type: 'p',
        text: 'Two clinics appear side by side in the map. One has 214 reviews averaging 4.9 stars, the latest from last week. The other has 31 reviews, the latest from eight months ago. You already know which phone rings. Review quantity, recency and rating all influence local visibility, and the text of reviews influences whether patients trust you with their teeth and their money.',
      },
      {
        type: 'ul',
        items: [
          'Ask happy patients at the right moment — after a successful treatment, not at the payment desk — and make it one tap with a direct review link or QR code.',
          'Reply to every review, including the unhappy ones, calmly and professionally. Future patients read your replies as carefully as the reviews.',
          'Never buy reviews or offer incentives for positive ones. Google removes them, platforms penalise clinics for them, and patients can tell.',
          'Spread the effort: a steady few reviews a month beats a suspicious burst followed by silence.',
        ],
      },
      { type: 'h2', text: 'Local signals beyond Google' },
      {
        type: 'p',
        text: 'Google cross-checks your clinic details across the web. If your name, address and phone number differ between your website, directories, insurance listings and social profiles, confidence drops. Pick one exact format and use it everywhere. Relevant local and healthcare directories are worth claiming; hundreds of spam directory submissions are not — they were a tactic from another era and can do more harm than good.',
      },
      {
        type: 'p',
        text: 'Your website itself should make your location unmistakable: the city and neighbourhood in your page titles where natural, your address and map on the contact page, and local details in your content — parking, nearby landmarks, areas you serve. This is not keyword stuffing; it is answering the patient\u2019s real question, "how easy is it to get to you?"',
      },
      { type: 'h2', text: 'The technical basics clinics overlook' },
      {
        type: 'ul',
        items: [
          'Mobile speed: most dental searches happen on phones, often in discomfort. A slow site loses the patient before your name is even read.',
          'Tap-to-call and online booking that work on mobile without pinching, zooming or fighting popups.',
          'Indexing health: treatment pages that Google has not indexed cannot rank, however good they are. Check Search Console, not assumptions.',
          'Schema markup for your clinic, services and FAQs, so Google understands your details and can show richer results.',
          'One clear page per treatment with a unique title — not five near-identical pages competing with each other.',
        ],
      },
      { type: 'h2', text: 'Content that earns patients, not just traffic' },
      {
        type: 'p',
        text: 'Blog posts about flossing technique will not fill your chairs. Content that works for clinics answers buying questions: implant costs in your city, how long Invisalign really takes, what to do with a knocked-out tooth at midnight, whether sedation is safe for anxious patients. These pages attract people close to booking, demonstrate expertise, and give your treatment pages supporting internal links.',
      },
      {
        type: 'p',
        text: 'Write from your real experience, in your own voice, with your dentists named as authors. Google\u2019s quality guidelines reward demonstrable expertise, and patients can smell generic filler. One honest, specific article a month beats four thin posts nobody finishes.',
      },
      { type: 'h2', text: 'Putting it in order' },
      {
        type: 'ol',
        items: [
          'Fix and complete your Google Business Profile — categories, services, hours, photos, correct contact details.',
          'Build or improve dedicated pages for your priority treatments, with pricing guidance and clear booking routes.',
          'Start a steady, genuine review routine and reply to every review.',
          'Align your name, address and phone number everywhere they appear online.',
          'Fix the technical basics: mobile speed, indexing, schema, tap-to-call.',
          'Publish one genuinely useful patient-question article a month and link it to the relevant treatment page.',
        ],
      },
      {
        type: 'callout',
        text: 'Dental SEO is not about tricking Google. It is about being the clinic Google can confidently recommend: complete profile, relevant treatment pages, recent reviews, and a fast website that makes booking easy.',
      },
      {
        type: 'p',
        text: 'If patients in your area are finding your competitors first, the cause is usually visible within an hour of auditing: an incomplete profile, no treatment pages, stale reviews, or a slow mobile site. My technical SEO service and free RankReady audit check exactly those things and give you the fix list in priority order — then you decide what to do with it.',
      },
      { type: 'h2', text: 'Measure enquiries, not just rankings' },
      {
        type: 'p',
        text: 'Rankings are a means, not the goal. Track what actually pays: calls from your Google profile, online bookings, direction requests, and which treatment pages produce enquiries. Ask new patients how they found you and record it at reception. When you know that implant pages and Saturday hours drive your best patients, you can invest in more of what works instead of chasing generic traffic reports that look impressive and book nobody.',
      },
      { type: 'links', items: [{ tab: 'technical-seo', label: 'Technical SEO service' }] },
    ],
  },
];

export const BLOG_SLUGS = BLOG_POSTS.map((p) => p.slug);

export function getPost(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function postWordCount(post) {
  const text = [
    post.title,
    post.excerpt,
    ...post.blocks.flatMap((b) => [b.text || '', ...(b.items || [])]),
    ...post.faqs.flatMap((f) => [f.q, f.a]),
  ].join(' ');
  return text.split(/\s+/).filter(Boolean).length;
}
