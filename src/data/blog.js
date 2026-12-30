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
    heroImage: '/images/personal-branding-high-performance-websites.webp',
    heroAlt: 'Fast, high-performance business website design by Zahid Hussain',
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
