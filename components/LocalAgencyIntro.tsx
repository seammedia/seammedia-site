import Link from "next/link";

// Agency-intent section for the suburb hub pages (added 15 Oct 2026). Search Console showed Google ranking
// /mount-eliza and /frankston (not their /seo sub-pages) at positions 8-15 for "seo agency", "seo company" and
// "digital marketing agency" searches, so the hub states that intent plainly and links to the SEO page.
// Facts only from existing site copy: based in Mount Eliza / on the Mornington Peninsula, the South East Fencer
// case study (lib/case-studies.ts), packages on /marketing-packages.
const areas: Record<string, {
  heading: string;
  intro: string;
  detail: string;
  listTitle: string;
  list: string[];
  nearby: string;
  seoLabel: string;
  // Hubs without a /<suburb>/seo sub-page point at the main SEO page instead.
  seoHref?: string;
  // Optional descriptive link to a neighbouring hub (added 17 Oct 2026).
  nearbyLink?: { href: string; label: string };
  // Optional second neighbouring link, e.g. a nearby suburb's SEO page (added 25 Oct 2026).
  nearbySeoLink?: { href: string; label: string };
  faqs?: { q: string; a: string }[];
  // Optional suburb-specific sections and process steps (added 23 Oct 2026 for the "seo cranbourne" owner page).
  // href/linkLabel (28 Nov 2026): an optional descriptive link under a section.
  sections?: { title: string; copy: string; href?: string; linkLabel?: string }[];
  processTitle?: string;
  process?: { title: string; copy: string }[];
}> = {
  "mount-eliza": {
    heading: "An SEO and digital marketing agency based in Mount Eliza",
    intro: "Seam Media is based in Mount Eliza, so we know how local customers search: by suburb, by service and on Google Maps. As a local SEO agency, we focus on the searches that lead to calls and enquiries, such as your service plus Mount Eliza, Mornington or Frankston, rather than broad terms that rarely bring buyers.",
    detail: "Most Mount Eliza businesses need three things to line up: a complete and active Google Business Profile, service pages that answer what customers ask before they call, and reviews that show real local work. We plan SEO, Google Ads and your website together, so each one supports the others.",
    listTitle: "What our SEO work in Mount Eliza covers",
    list: [
      "Local SEO and Google Maps: your Business Profile, categories, service areas and reviews",
      "Service and suburb pages written for the searches your customers actually use",
      "Technical fixes: page speed, indexing, page titles and internal links",
      "Google Ads for the searches you want to win now, with call and form tracking",
    ],
    nearby: "We also work with businesses in Mornington, Mount Martha, Frankston South, Langwarrin and across the Mornington Peninsula.",
    seoLabel: "SEO services in Mount Eliza",
    // 20 Oct 2026: links the "seo mornington" owner page.
    nearbyLink: { href: "/mornington/seo", label: "SEO in Mornington and across the Mornington Peninsula" },
    // 12 Nov 2026 (money search "seo frankston"): links the Frankston SEO owner page.
    nearbySeoLink: { href: "/frankston/seo", label: "SEO company in nearby Frankston" },
    // 24 Oct 2026 (money search "digital marketing agency mount eliza": hub at 8.2 last 7 days vs 9.0 before).
    // Title/H1 left alone: the hub's "seo agency / company mount eliza" searches reached 2.7 and 5.1.
    sections: [
      { title: "Digital marketing for Mount Eliza's village and the wider peninsula", copy: "Mount Eliza businesses range from shops, cafes and clinics around the village on Mount Eliza Way to trades and services that travel to Frankston South, Mornington, Moorooduc and Baxter. Their customers search in two ways: locals looking for something nearby, often on Google Maps, and peninsula residents comparing a few options before they call. Our digital marketing in Mount Eliza starts with which of those customers you want more of and the areas you genuinely serve, then makes that clear on your website, Google Business Profile, ads and social channels." },
      { title: "One plan instead of separate suppliers", copy: "Many small businesses have a web designer, someone posting on social media and an ad account nobody checks, all working separately. As your digital marketing agency, we plan local SEO, Google Ads, your website and social content together, so the same services, areas and offers appear everywhere and each channel supports the others. You deal directly with the person doing the work, here in Australia, with reporting that shows what changed and what it brought in." },
      // 7 Nov 2026 (sweep): this hub ranks about 21 for "seo mount martha" and Mount Martha has no page of its own. Title/H1 kept.
      { title: "SEO and digital marketing for Mount Martha businesses", copy: "Mount Martha is a short drive down the peninsula from our Mount Eliza base, between Mornington and Safety Beach, and we work with businesses there too. A shop or cafe in the village mostly needs to show up on Google Maps for nearby searches, while a trade or service based in Mount Martha usually also wants to appear in Mornington and Mount Eliza. So SEO for a Mount Martha business starts with an accurate Business Profile and service area, then website pages that name the suburbs you genuinely cover." },
    ],
    processTitle: "How our digital marketing in Mount Eliza works",
    process: [
      { title: "1. Baseline", copy: "We review your website, Google Business Profile, Search Console, any ad accounts and how enquiries reach you, then agree the services and areas that matter most." },
      { title: "2. Plan and build", copy: "We fix what is holding you back first, such as missing service pages, an incomplete Business Profile or untracked calls, then add the SEO, ads and content that suit your goals and budget." },
      { title: "3. Review", copy: "Each month we compare the same searches, campaigns and pages, report visibility separately from confirmed enquiries, and choose the next improvement from what is working." },
    ],
    faqs: [
      { q: "Is Seam Media actually based in Mount Eliza?", a: "Yes. Seam Media is based in Mount Eliza on the Mornington Peninsula. We work with businesses in Mount Eliza and the neighbouring suburbs, across Melbourne's south-east, and with clients right across Australia." },
      // 23 Dec 2026 (money search "seo agency mount eliza": hub 6.6, daily 3.8-9 since 14 Dec). Distinct from the
      // "How do I choose an SEO company" FAQ on /mount-eliza/seo. Title, H1 and sections kept.
      { q: "What does an SEO agency in Mount Eliza do each month?", a: "In our Growth package, a month of SEO covers five tracked search terms, weekly map-pack visibility scans, Google Business Profile posts and management, review requests and reply support, and one prioritised website or SEO improvement, followed by a performance report. For a Mount Eliza business, that improvement might be a clearer page for your main service or a Business Profile that matches the suburbs you actually cover. Heath does the work himself from Mount Eliza, so you can ask him directly what changed and why." },
      { q: "What does a digital marketing agency do for a Mount Eliza business?", a: "We help local customers find you and choose you: local SEO and Google Maps, Google Ads with call and form tracking, a website with clear service pages, and social content that keeps you visible. The mix depends on the work you want more of and your budget." },
      { q: "Should I start with SEO, Google Ads or social media?", a: "SEO builds visibility over time, Google Ads can bring enquiries sooner with a separate ad budget, and social media keeps you in front of people who already know you. We look at your current visibility and the jobs you want more of, then suggest where to start." },
      { q: "What do your digital marketing packages include?", a: "The Smart Website is $99 a week plus GST for a website that texts back missed calls and sends every enquiry to your phone. Foundation is $140 a week plus GST for social media. Growth is $235 a week plus GST with the Smart Website, social media, full local SEO and one ad platform. Complete Growth is $350 a week plus GST with both ad platforms. Ad spend, filming and larger builds are scoped separately." },
    ],
  },
  frankston: {
    // 22 Oct 2026: no "SEO" in this heading; /frankston/seo owns the Frankston SEO searches (see app/frankston/page.tsx).
    heading: "A digital marketing agency for Frankston businesses",
    intro: "Seam Media works with Frankston businesses from just down the road in Mount Eliza. Frankston customers compare options quickly on their phones, so we focus on being found for the searches that lead to calls: your service plus Frankston, Frankston South, Seaford, Carrum Downs or Langwarrin.",
    detail: "Our digital marketing in Frankston combines local SEO, Google Ads, your website and social content, planned around the jobs you want more of. You work directly with the people doing the work, with up-to-date reporting on what changed and what it brought in.",
    listTitle: "What our digital marketing in Frankston covers",
    list: [
      "Local SEO and Google Maps, so you show up when Frankston customers search nearby",
      "Google Ads with call and form tracking, bidding more for the jobs worth most to you",
      "Websites built to turn visits into enquiries, with fast, clear service pages",
      "Social media content that keeps your business visible between jobs",
    ],
    nearby: "We also work across Seaford, Carrum Downs, Langwarrin, Karingal and the wider Mornington Peninsula.",
    seoLabel: "SEO agency in Frankston",
    // 2 Nov 2026: Frankston sections, process and FAQs for the "digital marketing frankston" owner page (body only; title/H1 frozen to 5 Nov).
    nearbyLink: { href: "/frankston/web-design", label: "Web design in Frankston" },
    // 17 Nov 2026 (money search "seo mornington peninsula"): links the peninsula SEO owner page.
    nearbySeoLink: { href: "/mornington/seo", label: "SEO on the Mornington Peninsula" },
    // 14 Dec 2026 (money search "digital marketing frankston"): the 30 Nov answer-first cost section was removed.
    // The hub held 12-18 every day from 17 to 29 Nov, then 19-25 on almost every day since the section went live, and
    // no other Seam page took the search, so the page is back to its 29 Nov sections.
    sections: [
      { title: "Digital marketing for Frankston's shops, clinics and services", copy: "Frankston businesses around the city centre, the foreshore and Frankston South mostly win customers who search on their phone, check the Maps listing and website, then call or book. Our digital marketing in Frankston makes each step clear: an accurate Google Business Profile, a page for each main service, real photos of your work, reviews you can point to and an enquiry form that actually reaches you." },
      { title: "Digital marketing for trades and suppliers around Frankston", copy: "Trades and suppliers working out of Seaford, Carrum Downs and Langwarrin usually cover a wider area than one suburb. We build service pages around the jobs and areas you genuinely cover, run Google Ads with call and form tracking for the work worth most to you, and show finished jobs on your website and social pages. The South East Fencer, a Frankston-area business, is our local search case study." },
    ],
    processTitle: "How our digital marketing in Frankston works",
    process: [
      { title: "1. Baseline", copy: "We review your website, Google Business Profile, Search Console, any ad accounts and how enquiries reach you, then agree the services, customers and Frankston areas that matter most." },
      { title: "2. Plan and build", copy: "We fix what is holding you back first, such as thin service pages, an incomplete Business Profile or untracked calls, then add the ads, search work and content that suit your goals and budget." },
      { title: "3. Review", copy: "Each month we compare the same searches, campaigns and pages, report visibility separately from confirmed enquiries, and choose the next improvement from what is working." },
    ],
    faqs: [
      { q: "Do you work with businesses in Frankston?", a: "Yes. We work with businesses across Frankston, Frankston South, Seaford, Carrum Downs, Langwarrin and Karingal from just down the road in Mount Eliza, and Heath does the work himself here in Australia. We only target the areas and customers you genuinely serve." },
      { q: "What does digital marketing for a Frankston business include?", a: "It depends on the work you want more of. Most plans combine local search and Google Maps, a website that turns visits into enquiries, and either Google Ads or social content. We agree the services and areas first, then choose the channels that suit your budget." },
      { q: "What do your marketing packages cost?", a: "The Smart Website is $99 a week plus GST for a website that texts back missed calls and sends every enquiry to your phone. Foundation is $140 a week plus GST for social media. Growth is $235 a week plus GST with the Smart Website, social media, full local SEO and one ad platform. Complete Growth is $350 a week plus GST with both ad platforms. Ad spend, filming and larger builds are scoped separately." },
      { q: "How do you measure digital marketing results in Frankston?", a: "We report search impressions, clicks, ad results and Business Profile actions separately from confirmed enquiries, so you can see what changed and what it brought in. We track calls and forms where possible, because visibility alone does not pay the bills." },
    ],
  },
  // Added 15 Oct 2026 (seo-loop-seam): /mornington ranked 24.8 for "digital marketing agency mornington".
  mornington: {
    heading: "A digital marketing agency for Mornington businesses",
    intro: "Seam Media is based next door in Mount Eliza, so Mornington is local for us. Mornington businesses often serve the township and the wider peninsula, so our digital marketing in Mornington starts with the work you want more of and the areas you genuinely serve, then makes that clear across your website, Google Business Profile and ads.",
    detail: "Customers comparing Mornington providers usually search by service and suburb on their phones, often on Google Maps. We plan local SEO, Google Ads, your website and social content together, so each one supports the others, and you work directly with the person doing the work.",
    listTitle: "What our digital marketing in Mornington covers",
    list: [
      "Local SEO and Google Maps: your Business Profile, categories, service areas and reviews",
      "Google Ads with call and form tracking for the jobs you want more of now",
      "Websites with clear service pages and an easy enquiry step on mobile",
      "Social media content that keeps your business visible on the peninsula",
    ],
    nearby: "We also work with businesses in Mount Martha, Mount Eliza, Moorooduc, Frankston and across the Mornington Peninsula.",
    seoLabel: "SEO in Mornington and the Mornington Peninsula",
    // 22 Oct 2026: links the "seo mount eliza" owner page. 20 Dec 2026: anchor now "SEO company" (money search "seo company mount eliza").
    nearbyLink: { href: "/mount-eliza/seo", label: "SEO company in nearby Mount Eliza" },
    // 12 Nov 2026 (money search "seo frankston"): links the Frankston SEO owner page.
    nearbySeoLink: { href: "/frankston/seo", label: "SEO services in nearby Frankston" },
    faqs: [
      { q: "Do you only work with businesses in Mornington township?", a: "No. We work across the Mornington Peninsula and Melbourne's south-east. Your marketing should reflect the areas you genuinely serve, including any travel, delivery or booking limits, rather than claiming every suburb." },
      { q: "What do your digital marketing packages include?", a: "The Smart Website is $99 a week plus GST for a website that texts back missed calls and sends every enquiry to your phone. Foundation is $140 a week plus GST for social media. Growth is $235 a week plus GST with the Smart Website, social media, full local SEO and one ad platform. Complete Growth is $350 a week plus GST with both ad platforms. Ad spend, filming and larger builds are scoped separately." },
    ],
  },
  // Added 15 Oct 2026: /cranbourne ranked 19.4 for "seo cranbourne" and 6.3 for "cranbourne marketing agency".
  // 26 Dec 2026: Chelsea had template copy only. It has no /chelsea/seo page, so this hub covers SEO as well.
  chelsea: {
    heading: "Local SEO for Chelsea businesses",
    intro: "Seam Media works with businesses along the bay and across Melbourne's south-east, including Chelsea, from our base in Mount Eliza. Chelsea customers search by service and suburb, often on Google Maps, so our SEO in Chelsea focuses on the searches that lead to calls and bookings: your service plus Chelsea, Bonbeach, Edithvale or Patterson Lakes.",
    detail: "The groundwork is the same for most local businesses: a complete Google Business Profile with the right categories and service areas, a clear page for each main service, and recent reviews from real local customers. We plan SEO, your website, social media and ads together, so each one supports the others.",
    listTitle: "What our SEO in Chelsea covers",
    list: [
      "Local SEO and Google Maps: your Business Profile, categories, service areas and reviews",
      "Service pages written for the searches Chelsea customers actually use",
      "Technical fixes: page speed, indexing, page titles and internal links",
      "Google Ads with call and form tracking for the jobs you want more of now",
    ],
    nearby: "We also work with businesses in Carrum, Aspendale, Mordialloc, Frankston and across Melbourne's bayside and south-east.",
    seoLabel: "Explore our SEO services",
    seoHref: "/seo",
    nearbyLink: { href: "/hampton", label: "Web design and digital marketing in Hampton" },
    nearbySeoLink: { href: "/frankston/seo", label: "SEO company in nearby Frankston" },
    sections: [
      { title: "Shops and clinics, or trades on the road", copy: "A cafe, salon or clinic in Chelsea mostly needs people nearby to find it on Google Maps, see current hours and photos, and get directions. A trade or mobile service usually wants to appear in the neighbouring suburbs too, such as Bonbeach, Carrum, Edithvale and Aspendale. Those need different plans, so we start with which customers you want more of and the suburbs you genuinely cover, then make that clear on your website and Business Profile." },
      { title: "Social media marketing in Chelsea", copy: "Many people check a business on Facebook or Instagram after finding it on Google. Regular posts showing real work, your team and the areas you cover help them feel confident to get in touch. Social media marketing works best when it is planned with your website and Google presence rather than run on its own, so the same services and areas appear everywhere." },
    ],
    faqs: [
      { q: "Do you have an office in Chelsea?", a: "No. We are based in Mount Eliza and work with businesses along the bay and across the south-east. You don't need an SEO company in your own suburb: local rankings come from your business details, your Google Business Profile and pages that answer what your customers search for." },
      { q: "Can SEO help me show up in Bonbeach, Carrum and Edithvale as well?", a: "It can help, if you genuinely serve those suburbs. We set your real service areas on your Business Profile and name the suburbs you cover on your service pages, instead of making near-identical pages for each one. Maps results also depend on how close the searcher is to your business, so we can't guarantee a position in every suburb." },
      { q: "Should a Chelsea business start with SEO or Google Ads?", a: "SEO builds visibility over time, while Google Ads can bring enquiries sooner with a separate ad budget. We look at your current visibility, your Business Profile and the jobs you want more of, then suggest where to start. Our Growth and Complete Growth packages combine local SEO with advertising." },
      { q: "How do you measure SEO results?", a: "We report search impressions and clicks separately from confirmed enquiries, so you can see what changed and what it brought in. Our local search plans include five tracked terms and one prioritised website or SEO improvement each month." },
    ],
  },
  cranbourne: {
    heading: "An SEO and marketing agency for Cranbourne businesses",
    intro: "Seam Media works with businesses across Melbourne's south-east, including Cranbourne, from our base in Mount Eliza. Cranbourne customers search by service and suburb, often on Google Maps, so our SEO in Cranbourne focuses on the searches that lead to calls and quote requests: your service plus Cranbourne, Cranbourne North, Cranbourne East or Clyde.",
    detail: "With new estates and new businesses across the Casey area, plenty of local businesses compete for the same searches. That makes the basics matter: a complete Google Business Profile with the right categories and service areas, service pages that explain what you do and where, and recent reviews from real local jobs. As your marketing agency, we plan SEO, Google Ads and your website together, so each one supports the others.",
    listTitle: "What our SEO and marketing in Cranbourne covers",
    list: [
      "Local SEO and Google Maps: your Business Profile, categories, service areas and reviews",
      "Service pages written for the searches Cranbourne customers actually use",
      "Technical fixes: page speed, indexing, page titles and internal links",
      "Google Ads with call and form tracking for the jobs you want more of now",
    ],
    nearby: "We also work with businesses in Berwick, Lyndhurst, Hampton Park, Dandenong and across Melbourne's south-east.",
    seoLabel: "Explore our SEO services",
    seoHref: "/seo",
    nearbyLink: { href: "/dandenong", label: "Digital marketing agency in nearby Dandenong" },
    nearbySeoLink: { href: "/dandenong/seo", label: "SEO in nearby Dandenong" },
    // 28 Nov 2026 (money search "seo cranbourne": organic 7-10 every day since 14 Nov, 9.2 last 7 days vs 7.3 before,
    // Maps 1.4; "seo services cranbourne" 11-17). Links-only on 21 Nov did not move it, so an answer-first section on what
    // SEO in Cranbourne includes and costs (live packages page figures) now leads the sections, as on /frankston/seo.
    sections: [
      { title: "What SEO services in Cranbourne include, and what they cost", copy: "Our SEO for Cranbourne businesses is part of the Growth package, from $235 a week plus GST, billed weekly and month to month. It covers local SEO with five tracked search terms (such as the service you want more of plus Cranbourne or Clyde North), weekly map-pack visibility scans, Google Business Profile posts and management, review requests and reply support, one prioritised website or SEO improvement each month, and monthly performance reporting. Growth also includes your Smart Website, social media posts and management of either Google Ads or Meta Ads, with ad spend paid directly to Google or Meta. Complete Growth, from $350 a week plus GST, manages both ad platforms. The $99 Smart Website includes basic local SEO only, without tracked search terms or Business Profile management.", href: "/marketing-packages", linkLabel: "Compare our marketing packages" },
      { title: "Local SEO for Cranbourne's growing suburbs", copy: "Cranbourne is really several markets: the established streets around the town centre, the newer estates in Cranbourne North, East and West, and fast-growing Clyde and Clyde North to the south-east. A plumber, cleaner or allied health clinic may serve some of these areas and not others, so we build your SEO around the suburbs you actually cover and make that clear on your website and Google Business Profile, rather than claiming all of Casey." },
      { title: "Google Maps and your website work together", copy: "For most \"service plus Cranbourne\" searches, Google shows a Maps listing first and a short list of websites below it. Your Business Profile needs the right categories, service areas, photos and recent reviews, and your website needs a clear page for each main service that matches what the profile says. When both line up, Google has a clearer reason to show your business to Cranbourne customers." },
      { title: "Social media marketing in Cranbourne", copy: "Many Cranbourne customers check a business on Facebook or Instagram after finding it on Google, especially in the newer estates where people are still choosing local providers. Regular posts showing real jobs, your team and the areas you cover help them feel confident to get in touch, and social media marketing works best when it is planned with your website and Google presence rather than run on its own." },
    ],
    processTitle: "How SEO in Cranbourne works with us",
    process: [
      { title: "1. Baseline", copy: "We review Search Console, your Google Business Profile, the pages Google can index and how enquiries reach you, then agree the services and Cranbourne areas that matter most." },
      { title: "2. Improve", copy: "We fix crawl and page issues, make your service pages useful for Cranbourne customers, tidy your Business Profile and connect related pages, starting with the searches that already show demand." },
      { title: "3. Review", copy: "Each month we compare the same searches and pages, report impressions and clicks separately from confirmed enquiries, and choose the next improvement from what is working." },
    ],
    faqs: [
      // 14 Nov 2026 (money search "seo cranbourne", organic 9.2 vs 9.4, Maps 1.4): choosing-a-company FAQ, as on Frankston and Dandenong.
      { q: "How do I choose an SEO company in Cranbourne?", a: "Ask who will actually do the work, what they will change in the first 90 days, how they report website clicks separately from Maps actions and enquiries, and whether you can leave without a long contract. Our packages are published on our marketing packages page and run month to month, and Heath does the work himself from Mount Eliza. Be wary of anyone who guarantees first place on Google." },
      { q: "Do you need to be based in Cranbourne to do SEO for my business?", a: "No. Local rankings come from your business details, your Google Business Profile and pages that answer what Cranbourne customers search for. We are based in Mount Eliza and work with businesses across the south-east, and we only target the areas you genuinely serve." },
      { q: "Should I start with SEO or Google Ads in Cranbourne?", a: "SEO builds visibility over time, while Google Ads can bring enquiries sooner with a separate ad budget. We look at your current visibility, your Business Profile and the jobs you want more of, then suggest where to start. Our Growth and Complete Growth packages combine local SEO with advertising." },
      { q: "How do you measure SEO results for a Cranbourne business?", a: "Our local search plans include five tracked terms and one prioritised website or SEO improvement each month. We report search impressions and clicks separately from confirmed enquiries, so you can see what changed and what it brought in." },
      { q: "Can you help my business show up on Google Maps in Cranbourne?", a: "Yes. We review your Google Business Profile categories, service areas, photos and reviews, and make sure your website backs up what the profile says. Maps positions depend on where the searcher is and on competition, so we cannot guarantee a position, but we report how often your profile and pages appear for Cranbourne searches." },
      // 13 Dec 2026 (sweep: /cranbourne 8.0 for "seo clyde north", 87 impressions in 28 days, no other Seam page ranking).
      { q: "Do you do SEO for Clyde North businesses?", a: "Yes. Clyde North is part of the area we cover from Cranbourne, along with Clyde, Cranbourne East and Botanic Ridge. SEO for a Clyde North business works the same way as in Cranbourne: a complete Google Business Profile with Clyde North in your real service areas, a clear page for each main service that names the suburbs you cover, and recent reviews from local jobs. We only target the areas you genuinely serve." },
      { q: "How much does SEO in Cranbourne cost?", a: "Local SEO is part of our Growth package at $235 a week plus GST, which also includes Google Business Profile support and one ad platform. Complete Growth is $350 a week plus GST with both ad platforms. Ad spend, extra locations and larger content projects are scoped separately." },
    ],
  },
  // Added 17 Oct 2026 (seo-loop-seam): /dandenong ranked 10.7 for "dandenong marketing agency" (also the homepage).
  // 26 Oct 2026 (money search): hub 10.3 for "dandenong marketing agency" and 3.6 for "digital marketing agency
  // dandenong", but also 53-56 for "seo dandenong" searches owned by /dandenong/seo. Title and hero dropped "SEO"
  // (the Frankston lesson), and the hub gained local sections, a process and two more FAQs.
  // 25 Nov 2026 (sweep): /hampton ranks 9-12 for "web design hampton" (19.8 on 16 Oct) and /hampton/web-design does not
  // rank, so the hub answers the search itself and still links to the service page. Title and H1 kept.
  hampton: {
    heading: "Web design and digital marketing for Hampton businesses",
    intro: "Seam Media designs websites and runs local marketing for Hampton businesses from our base in Mount Eliza. We have built more than 100 websites, and we start each one with the services you want more of and the customers you want to reach in Hampton, Hampton East, Sandringham, Brighton and Highett.",
    detail: "A website works best when the rest of your marketing points to it. We plan your web design, local SEO, Google Ads and social content together, so the same services and areas appear everywhere and every enquiry reaches you.",
    sections: [
      { title: "Web design in Hampton, built around enquiries", copy: "A shop or cafe near Hampton Street needs opening hours, directions and photos that load quickly on a phone. A clinic needs clear services and a booking step, and a trade needs real job photos, service areas and a quote form. We agree the pages with you first, then build the site so each visitor can see what you do and contact you in a tap." },
      { title: "Being found after the website is live", copy: "We set the search basics up from day one: page titles, descriptions, headings and links between your important pages. Local SEO then builds on them with your Google Business Profile, reviews and service pages. We cannot guarantee positions, so we report visibility separately from the enquiries you receive." },
    ],
    listTitle: "What we can help with in Hampton",
    list: [
      "Website design, redesigns and ongoing website care",
      "Local SEO and Google Maps: your Business Profile, categories, service areas and reviews",
      "Google Ads with call and form tracking, plus Meta ads",
      "Social media content that keeps you visible to local customers",
    ],
    nearby: "We also work with businesses in Brighton, Sandringham, Chelsea, Frankston and across Melbourne's bayside and south-east.",
    seoLabel: "SEO services in Hampton",
    nearbyLink: { href: "/hampton/web-design", label: "Web design for Hampton businesses" },
    faqs: [
      { q: "Do you build websites for small businesses in Hampton?", a: "Yes. We design and build websites for Hampton shops, clinics, trades and service businesses. Most of the work happens online, and you talk with us directly about your services, customers and pages." },
      { q: "Can you redesign my existing website?", a: "Yes. We first check which pages already bring visits from Google, keep useful pages and addresses where practical, and plan redirects for anything that has to move." },
      { q: "What does web design cost for a Hampton business?", a: "The Smart Website is $99 a week plus GST with no setup fee. Growth and Complete Growth add social media, full local SEO and advertising. Complex websites and larger projects are quoted separately, so we agree the scope before any work starts." },
    ],
  },
  dandenong: {
    heading: "A digital marketing agency for Dandenong businesses",
    intro: "Seam Media works with businesses across Dandenong and Melbourne's south-east from our base on the Mornington Peninsula. Dandenong covers very different buyers: a household booking a local service in central Dandenong, and a purchaser comparing commercial or industrial suppliers in Dandenong South. As your marketing agency, we start by working out which of those customers you want more of, then build your website, Google Business Profile and ads around them.",
    detail: "For local services, that means clear service pages, the areas you genuinely cover, such as Dandenong North, Doveton, Noble Park, Keysborough or Hallam, and an easy enquiry step on a phone. For commercial suppliers, it means capability pages, service boundaries and the details a buyer needs before asking for a quote. We plan SEO, Google Ads, your website and social content together, so each one supports the others.",
    listTitle: "What our marketing in Dandenong covers",
    list: [
      "Local SEO and Google Maps: your Business Profile, categories, service areas and reviews",
      "Service and capability pages for both local and commercial enquiries",
      "Google Ads with call and form tracking for the jobs or orders you want more of",
      "Websites and social content that show your real work and make it easy to get in touch",
    ],
    nearby: "We also work with businesses in Dandenong South, Keysborough, Lyndhurst, Cranbourne and across Melbourne's south-east.",
    seoLabel: "SEO services in Dandenong",
    nearbyLink: { href: "/cranbourne", label: "SEO and marketing agency in nearby Cranbourne" },
    sections: [
      { title: "Marketing for central Dandenong's shops and services", copy: "Central Dandenong is one of the busiest shopping and service centres in Melbourne's south-east, and its customers come from Dandenong North, Doveton, Noble Park, Springvale and beyond. Most of them find a business on their phone: a Google search, a Maps listing, a quick look at the website or social pages, then a call or booking. As your marketing agency in Dandenong, we make each of those steps clear: accurate Business Profile details, a page for each main service, real photos of your work and an easy way to get in touch." },
      { title: "Marketing for Dandenong South suppliers and trades", copy: "Dandenong South buyers are often other businesses comparing manufacturers, suppliers, fabricators or trade services before asking for a quote. They want to see what you make or do, the job sizes you take on, where you deliver or work, and what to send with a quote request. We build that into capability pages and Google Ads aimed at purchasers, and track quote requests separately from general visits, so you can see which channel brings the work you want." },
    ],
    processTitle: "How our marketing in Dandenong works",
    process: [
      { title: "1. Baseline", copy: "We review your website, Google Business Profile, Search Console, any ad accounts and how enquiries reach you, then agree the customers, services and areas that matter most." },
      { title: "2. Plan and build", copy: "We fix what is holding you back first, such as missing service or capability pages, an incomplete Business Profile or untracked calls, then add the ads, search work and content that suit your goals and budget." },
      { title: "3. Review", copy: "Each month we compare the same searches, campaigns and pages, report visibility separately from confirmed enquiries, and choose the next improvement from what is working." },
    ],
    faqs: [
      { q: "Do you work with businesses in Dandenong?", a: "Yes. We work with businesses across Dandenong, Dandenong South, Dandenong North, Doveton, Noble Park and Keysborough from our base on the Mornington Peninsula, and Heath does the work himself here in Australia. We only target the areas and customers you genuinely serve." },
      { q: "Can you market a commercial or industrial business in Dandenong South?", a: "Yes, where that is part of your real service. We build capability and service pages around what you can substantiate, target the searches purchasers use, and measure quote enquiries separately from general visits. We do not add a local office or customer claims your business cannot back up." },
      { q: "What do your marketing packages include?", a: "The Smart Website is $99 a week plus GST for a website that texts back missed calls and sends every enquiry to your phone. Foundation is $140 a week plus GST for social media. Growth is $235 a week plus GST with the Smart Website, social media, full local SEO and one ad platform. Complete Growth is $350 a week plus GST with both ad platforms. Ad spend, filming and larger builds are scoped separately." },
      // 24 Dec 2026 (sweep: hub 12.3 for "marketing agency dandenong", 14 for "social media marketing dandenong").
      { q: "Do you do social media marketing in Dandenong?", a: "Yes. Foundation, at $140 a week plus GST, covers branded posts, captions and scheduling on Facebook and Instagram, made from your website, Google reviews and past jobs, with phone snaps optional. You also get a Monday email with your social reach and engagement. Foundation is social media only. Growth and Complete Growth include the same social content and add your website, local SEO and advertising." },
      { q: "Should a Dandenong business start with SEO or Google Ads?", a: "SEO builds visibility over time, while Google Ads can bring enquiries sooner with a separate ad budget. We look at your current visibility, your Business Profile and the work you want more of, then suggest where to start. Our Growth and Complete Growth packages combine local SEO with advertising." },
      { q: "How do you measure marketing results for a Dandenong business?", a: "We report search impressions, clicks, ad results and Business Profile actions separately from confirmed enquiries, so you can see what changed and what it brought in. For commercial suppliers we track quote requests on their own, because a single good quote can matter more than many general visits." },
    ],
  },
};

export default function LocalAgencyIntro({ slug }: { slug: string }) {
  const area = areas[slug];
  if (!area) return null;
  return (
    <section className="px-6 py-20 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{area.heading}</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-5">{area.intro}</p>
        <p className="text-lg text-gray-700 leading-relaxed mb-10">{area.detail}</p>
        {area.sections && (
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            {area.sections.map((section) => (
              <div key={section.title}>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{section.title}</h3>
                <p className="text-gray-700 leading-relaxed">{section.copy}</p>
                {section.href && section.linkLabel && <Link href={section.href} className="inline-block mt-3 font-semibold text-[#405e6b] underline">{section.linkLabel}</Link>}
              </div>
            ))}
          </div>
        )}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="rounded-2xl border border-gray-200 bg-[#f4f7f8] p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{area.listTitle}</h3>
            <ul className="list-disc pl-5 space-y-3 text-gray-700 leading-relaxed">
              {area.list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-200 p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Local results you can check</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              For example, The South East Fencer&apos;s Google Search Console report shows 5.38k clicks and 437k impressions from Google search, with visibility rising over time.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">{area.nearby}</p>
            <div className="flex flex-col gap-3">
              <Link href={area.seoHref ?? `/${slug}/seo`} className="font-semibold text-[#405e6b] underline">{area.seoLabel}</Link>
              <Link href="/case-studies/the-south-east-fencer" className="font-semibold text-[#405e6b] underline">Read the South East Fencer case study</Link>
              <Link href="/marketing-packages" className="font-semibold text-[#405e6b] underline">Compare our marketing packages</Link>
              {area.nearbyLink && <Link href={area.nearbyLink.href} className="font-semibold text-[#405e6b] underline">{area.nearbyLink.label}</Link>}
              {area.nearbySeoLink && <Link href={area.nearbySeoLink.href} className="font-semibold text-[#405e6b] underline">{area.nearbySeoLink.label}</Link>}
            </div>
          </div>
        </div>
        {area.process && (
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-5">{area.processTitle}</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {area.process.map((step) => (
                <div key={step.title} className="rounded-2xl border border-gray-200 p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h4>
                  <p className="text-gray-700 leading-relaxed">{step.copy}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {area.faqs && (
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-5">Common questions</h3>
            <div className="space-y-4">
              {area.faqs.map((faq) => (
                <details key={faq.q} className="border border-gray-200 rounded-xl p-6">
                  <summary className="text-lg font-semibold text-gray-900 cursor-pointer">{faq.q}</summary>
                  <p className="text-gray-700 leading-relaxed mt-4">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
