import type { ScheduledGuide } from "@/lib/scheduled-guides";

// Daily guide queue. Each item goes live at 8 am Melbourne on its date (see lib/scheduled-guides.ts).
// Rules: facts only from the live packages page, lib/case-studies.ts or the cited official sources;
// no finance case study; link the matching niche page; Australian spelling; no em dashes.

const packagesLink = { title: "Marketing packages", path: "/marketing-packages" };
const fencerLink = { title: "The South East Fencer case study", path: "/case-studies/the-south-east-fencer" };
const googleLocal = { title: "Google: how local results are ranked", url: "https://support.google.com/business/answer/7091" };
const googleServiceArea = { title: "Google: manage service areas for service-area businesses", url: "https://support.google.com/business/answer/9157481" };
const googleProfileRules = { title: "Google: guidelines for representing your business", url: "https://support.google.com/business/answer/3038177" };
const googleHelpful = { title: "Google: creating helpful, reliable content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" };
const googleCalls = { title: "Google Ads: measure calls from ads", url: "https://support.google.com/google-ads/answer/6095882" };
const ahpraAdvertising = { title: "Ahpra: advertising hub for regulated health services", url: "https://www.ahpra.gov.au/Resources/Advertising-hub.aspx" };
const ndisCode = { title: "NDIS Commission: NDIS Code of Conduct", url: "https://www.ndiscommission.gov.au/rules-and-standards/ndis-code-conduct" };
const ndisPracticeStandards = { title: "NDIS Commission: NDIS Practice Standards", url: "https://www.ndiscommission.gov.au/providers/registered-ndis-providers/provider-obligations-and-requirements/ndis-practice-standards" };
const ahpraGuidelines = { title: "Ahpra: guidelines for advertising a regulated health service", url: "https://www.ahpra.gov.au/Resources/Advertising-hub/Advertising-guidelines-and-other-guidance/Advertising-guidelines.aspx" };
const physioBoard = { title: "Physiotherapy Board of Australia: codes and guidelines", url: "https://www.physiotherapyboard.gov.au/Codes-Guidelines.aspx" };
const googleReviews = { title: "Google: tips to get more reviews", url: "https://support.google.com/business/answer/3474122" };
const googleSeoStarter = { title: "Google: SEO starter guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" };
const googleTitleLinks = { title: "Google: influencing your title links in search results", url: "https://developers.google.com/search/docs/appearance/title-link" };
const wcag = { title: "W3C: Web Content Accessibility Guidelines (WCAG) overview", url: "https://www.w3.org/WAI/standards-guidelines/wcag/" };
const googleReviewPolicy = { title: "Google: prohibited and restricted content for reviews (incentives and selective requests)", url: "https://support.google.com/contributionpolicy/answer/7400114" };
const googleNegatives = { title: "Google Ads: about negative keywords", url: "https://support.google.com/google-ads/answer/2453972" };
const googleMatchTypes = { title: "Google Ads: about keyword matching options", url: "https://support.google.com/google-ads/answer/7478529" };
const googleSearchTerms = { title: "Google Ads: about the search terms report", url: "https://support.google.com/google-ads/answer/2472708" };
const googleLocationTargeting = { title: "Google Ads: about targeting geographic locations", url: "https://support.google.com/google-ads/answer/2453995" };
const googleAdSchedule = { title: "Google Ads: about ad scheduling", url: "https://support.google.com/google-ads/answer/2404244" };
const googleHealthAds = { title: "Google Ads: healthcare and medicines policy", url: "https://support.google.com/adspolicy/answer/176031" };
const googlePersonalisedAds = { title: "Google Ads: personalised advertising policy", url: "https://support.google.com/adspolicy/answer/143465" };
const ahpraBoards = { title: "Ahpra: who we are and the 15 National Boards", url: "https://www.ahpra.gov.au/About-Ahpra/Who-We-Are.aspx" };
const nasrhpMembers = { title: "National Alliance of Self Regulating Health Professions: members", url: "https://nasrhp.org.au/members-of-nasrhp/" };
const speechPathologyAustralia = { title: "Speech Pathology Australia", url: "https://www.speechpathologyaustralia.org.au/" };
const ndisSupportCoordinators = { title: "NDIS: guide to working as a support coordinator", url: "https://www.ndis.gov.au/providers/working-participants/support-coordinators/guide-working-support-coordinator" };
const bpcEngagingBuilder = { title: "Building and Plumbing Commission: engaging a builder", url: "https://www.bpc.vic.gov.au/home-owners/before-you-start-building/engaging-a-builder" };
const energySafeCoes = { title: "Energy Safe Victoria: Certificates of Electrical Safety for the community", url: "https://www.energysafe.vic.gov.au/certificates-electrical-safety/certificates-electrical-safety-consumers" };
const metaLocations = { title: "Meta Business Help Centre: how to choose locations for your ad", url: "https://www.facebook.com/business/help/365561350785642" };
const psychologyBoard = { title: "Psychology Board of Australia: guidelines and policies", url: "https://www.psychologyboard.gov.au/Standards-and-Guidelines/Codes-Guidelines-Policies.aspx" };
const googleSpam = { title: "Google: spam policies for web search", url: "https://developers.google.com/search/docs/essentials/spam-policies" };
const podiatryBoard = { title: "Podiatry Board of Australia", url: "https://www.podiatryboard.gov.au/" };
const essa = { title: "Exercise and Sports Science Australia", url: "https://www.essa.org.au/" };
const otBoard = { title: "Occupational Therapy Board of Australia: codes and guidelines", url: "https://www.occupationaltherapyboard.gov.au/Codes-Guidelines.aspx" };
const chiroBoard = { title: "Chiropractic Board of Australia: codes and guidelines", url: "https://www.chiropracticboard.gov.au/Codes-guidelines.aspx" };
const dietitiansAustralia = { title: "Dietitians Australia: Accredited Practising Dietitians", url: "https://dietitiansaustralia.org.au/" };

export const guideQueue: ScheduledGuide[] = [
  {
    date: "2026-10-13",
    category: "Trades",
    excerpt: "What a tradie website needs to turn a Google search into a quote request: clear services, real service areas, fast contact options and proof.",
    guide: {
      title: "Website for tradies: what it needs to win quote requests",
      path: "/blog/website-for-tradies",
      description: "What a tradie website needs to turn Google searches into quote requests: clear services, real service areas, quick contact options, proof and tracking.",
      published: "2026-10-13", modified: "2026-10-13",
      intro: [
        "Most people who land on a tradie's website have a job in mind and two or three other businesses open in other tabs. They want to know quickly whether you do that job, whether you cover their suburb and how to get a quote. A website that answers those three questions clearly will usually do more for your enquiries than a redesign full of stock photos.",
        "This guide covers what a trade business website needs, what can wait, and how to check that the site is actually producing calls and quote requests.",
      ],
      sections: [
        { title: "Lead with the jobs you want more of", paragraphs: [
          "Start the homepage with the work you do, in the words customers search for. \"Blocked drains, burst pipes and hot water repairs\" tells a visitor and Google far more than \"Quality plumbing solutions\". If some jobs are worth more to you, give them their own page so you can explain them properly.",
          "A separate page for each main service lets you answer the questions that matter for that job: what is included, what affects the price, how quickly you can attend and what the customer should have ready. That is also what makes a page useful enough for Google to show.",
        ], checklist: ["List your three to five most valuable services.", "Give each one a page with its own heading and description.", "Use the words customers use, not internal trade terms only."], links: [{ title: "SEO for plumbers: a page for each plumbing job", path: "/blog/seo-for-plumbers" }] },
        { title: "Be clear about where you work", paragraphs: [
          "Say which suburbs and regions you cover, and be honest about the edges. A short list of real service areas, with a line on travel limits, builds more trust than a page claiming every suburb in the state.",
          "If you work from home or a yard rather than a shopfront, Google lets service-area businesses hide their address on their Business Profile and list the areas they serve instead. Keep the areas on your website and your profile consistent.",
        ], checklist: ["Name your main service areas on the homepage and contact page.", "Match them to your Google Business Profile service areas.", "Avoid thin copies of the same page for dozens of suburbs."] },
        { title: "Make contact take seconds", paragraphs: [
          "Put a tap-to-call phone number and a short quote form near the top of every page, especially on mobile. Ask only for what you need to call back: name, phone, suburb and a line about the job. Every extra required field loses some people.",
          "Tell visitors what happens next, such as when you will call back. If you cannot answer the phone on site, say how quickly you return missed calls, and then do it.",
        ], checklist: ["Phone number visible without scrolling on mobile.", "Quote form with four or five fields.", "A clear promise about when you will respond."] },
        { title: "Show real proof", paragraphs: [
          "Photos of your own work, your licence details where your state requires them, genuine Google reviews and a few short project examples do more than generic claims like \"best in the business\". If you have before and after photos, use them with the customer's permission.",
          "Keep proof honest and specific. A job you completed in a named suburb, with what the problem was and how you fixed it, is more convincing than a long list of adjectives.",
        ] },
        { title: "Get the basics right for Google", paragraphs: [
          "Each page needs a clear title, one main heading and a description that matches the service. The site should load quickly on a phone, and important pages should be linked from your menu or homepage so Google can find them.",
          "Google says it aims to show content written to help people rather than to rank. For a trade business that means pages that answer real customer questions about your services, not pages stuffed with suburb names.",
        ] },
        { title: "Check it is working", paragraphs: [
          "Test your own quote form and confirm the enquiry reaches the right inbox. If you run Google Ads, make sure calls and completed forms are tracked as conversions, rather than clicks on the phone number. Then look at Search Console every month to see which searches and pages are bringing visitors.",
          "Seam Media builds and manages websites for tradies as part of its packages, and our South East Fencer case study shows how a trade site's search visibility can build over time. Clicks are visits, not confirmed jobs, so judge the site on the enquiries it brings.",
        ], checklist: ["Send yourself a test enquiry every few months.", "Track calls and forms, not just clicks.", "Review Search Console monthly."] },
      ],
      sources: [googleHelpful, googleServiceArea, googleLocal],
      links: [{ title: "Web design for tradies: a page-by-page plan", path: "/blog/tradie-website-design" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, fencerLink, packagesLink],
    },
  },
  {
    date: "2026-10-14",
    category: "Trades",
    excerpt: "SEO for plumbers in plain English: the Google Business Profile details, job and suburb pages, reviews and call tracking that help you show up for urgent plumbing searches.",
    guide: {
      title: "SEO for plumbers: how to get more calls from Google",
      path: "/blog/seo-for-plumbers",
      description: "SEO for plumbers in plain English: Google Business Profile, a page for each plumbing job, real suburb pages, reviews and tracking calls, not just rankings.",
      published: "2026-10-14", modified: "2026-12-19",
      intro: [
        "SEO for plumbers is the work that gets a plumbing business found on Google for the jobs and suburbs it wants, in the map results and the regular results below them. Plumbing searches are often urgent. Someone with a burst pipe or no hot water picks from the first few businesses Google shows, usually on their phone. SEO for a plumber is about making sure you are one of those businesses for the jobs and areas you want, and that your listing and website make calling you the obvious next step.",
        "There are two places to work on: your Google Business Profile, which drives the map results, and your website, which drives the regular search results underneath. This guide covers what SEO for plumbers involves, what to do first, how long it usually takes and when it makes sense to get help.",
      ],
      sections: [
        { title: "What SEO for plumbers actually covers", paragraphs: [
          "Most plumbing work comes from two kinds of search. The first is the map results, the three businesses Google shows on a map for searches like \"plumber near me\" or \"emergency plumber Frankston\". These come from your Google Business Profile. The second is the regular results underneath, which come from the pages on your website.",
          "The searches worth the most are the ones that name a job and a place: \"blocked drains Dandenong\", \"hot water repairs Mornington\", \"gas fitter Cranbourne\". People typing those usually want someone today. Searches like \"how to unblock a toilet\" bring visitors who often fix it themselves, so they matter less for a plumbing business.",
        ], checklist: ["List the five jobs you most want more of.", "Write down the suburbs you want them in.", "Search each job and suburb on your phone and note who shows up on the map and below it."] },
        { title: "SEO for plumbers with Seam Media: what we do", paragraphs: [
          "If you would rather hand the work over, this is how we do SEO for plumbers. We look after your Google Maps profile and reviews so you have a chance at the top three for \"plumber near me\", build a fast website with a page for each service and suburb, and track the calls and forms that come from it, not just rankings. Hot water, blocked drains, burst pipes and gas work each get their own page, because people search for each one differently.",
          "Local SEO and Google Business Profile management are part of our Growth and Complete Growth packages, month to month with no lock-in. Our plumber marketing page explains how SEO fits with Google Ads for a plumbing business, and the South East Fencer case study shows what local search work did for another trade.",
        ], checklist: ["Google Maps profile and reviews.", "A page for each plumbing job and the suburbs you want.", "Calls and forms tracked every month."], links: [{ title: "SEO and Google Ads for plumbers", path: "/plumber-marketing" }, { title: "Marketing packages", path: "/marketing-packages" }, fencerLink] },
        { title: "Local SEO for plumbers: why the suburb matters", paragraphs: [
          "Local SEO is the part of SEO that depends on where the customer is. Plumbing is almost entirely local, because nobody wants a plumber from across the city, so for most plumbers local SEO is most of the job. It comes down to three things: a complete Google Business Profile, website pages that name the job and the area, and reviews from real customers in those areas.",
          "National SEO advice often pushes blog posts and backlinks first. For a plumber who works a handful of suburbs, those usually come after the profile, the service pages and the reviews are in order.",
        ] },
        { title: "Start with your Google Business Profile", paragraphs: [
          "Choose the primary category that best describes your business, add the services you actually offer and set your real service areas. Google says local results are based mainly on relevance, distance and prominence, so a complete, accurate profile helps with relevance, and genuine reviews help with prominence.",
          "Keep your name as it appears on your van and invoices. Adding keywords or suburbs to the business name breaks Google's guidelines and can get a profile suspended.",
        ], checklist: ["Correct primary category and service list.", "Real service areas, matching your website.", "Business name exactly as you trade."] },
        { title: "Give your money jobs their own pages", paragraphs: [
          "Hot water, blocked drains, burst pipes, gas work and leak detection are different searches with different customers. A page for each lets you explain what you do, when you can attend and what affects the cost. A single services page listing everything in one paragraph rarely ranks for any of them.",
          "Write each page for the customer in that situation. Someone with a leaking hot water system wants to know whether it can be repaired or must be replaced, and how quickly you can get there.",
        ], checklist: ["One page per high-value service.", "Answer the questions customers ask on the phone.", "Link each page from your menu and homepage."] },
        { title: "Cover your areas without copying pages", paragraphs: [
          "If you cover several suburbs, it is tempting to create a page for each one with the suburb name swapped in. Near-identical pages give Google little reason to show them. Write a smaller number of area pages with genuinely local information, such as the jobs you do there, older housing stock or water authority requirements, and link them to your service pages.",
        ] },
        { title: "Make the website easy to use on a phone", paragraphs: [
          "Most urgent plumbing searches happen on a phone, so the number should be one tap away at the top of every page, and the page should load quickly on mobile data. Show your licence details, the areas you cover and when you can attend, because those are the things people check before they call.",
          "Give each page a clear title and heading that says the job and the area, and use the same business name, phone number and address details on your website and your Google Business Profile. Google's own SEO starter guide is a good plain-English checklist for the rest.",
        ], checklist: ["Tap-to-call number at the top of every page.", "Licence details and service areas easy to find.", "A clear title and heading on every service page."] },
        { title: "Ask for reviews the right way", paragraphs: [
          "Ask every happy customer for a Google review, ideally with a short link sent by text after the job. Do not offer discounts in exchange, and do not write reviews yourself. Reply to reviews, good and bad, in a calm and helpful way.",
        ] },
        { title: "Measure calls, not just rankings", paragraphs: [
          "Rankings move around and differ from suburb to suburb, so a single ranking report can mislead. Track calls from your profile and website, completed forms and the searches in Search Console that bring visitors. Over a few months those numbers tell you whether the work is paying off.",
        ], checklist: ["Record calls and forms each month.", "Check Search Console queries and pages.", "Compare the same months each year where you can."] },
        { title: "SEO for plumbing companies and contractors", paragraphs: [
          "The basics are the same for a larger plumbing company, but there is more to organise. With several vans and a wider area, decide which jobs and suburbs matter most, and make sure each real office or depot that qualifies has its own accurate Business Profile rather than a separate listing for every suburb you drive to.",
          "Plumbing contractors who do commercial, strata or new-build work are also found differently. Those customers often compare a few businesses before calling, so a page for each type of work, with examples of past projects, your licence details and who to contact for a quote, does more than an emergency-style page. The same goes for gas fitters: gas heating, cooktop and hot water work each suit their own page.",
        ], checklist: ["Separate pages for residential, commercial and maintenance work.", "One Business Profile per real location.", "Project examples and licence details on the commercial pages."] },
        { title: "Doing it yourself or getting help", paragraphs: [
          "A plumber can do the basics in a few evenings: fill in the Business Profile, ask for reviews and write a proper page for the main jobs. Where it gets harder is keeping it going every week, writing pages for each job and area, and checking which searches bring calls.",
          "Seam Media's plumber marketing combines local SEO with Google Ads, with a page, ad and bid for each type of plumbing job, so hot water and gas work get more budget than a dripping tap. Local SEO and Google Business Profile management are part of our Growth and Complete Growth packages. For an example of local search work for a trade business, our South East Fencer case study shows clicks from Google rising from about 3 a day in August 2025 to more than 20 a day by mid-2026.",
        ], links: [{ title: "Marketing for plumbers, including SEO and Google Ads", path: "/plumber-marketing" }, { title: "SEO for tradies", path: "/tradie-seo" }, fencerLink] },
      ],
      faqs: [
        { q: "What is local SEO for plumbers?", a: "It is the work that helps a plumber show up when people nearby search for a plumbing job: a complete Google Business Profile, website pages for each job and area, and genuine reviews. Because plumbing customers want someone close, it is usually the first and biggest part of SEO for a plumbing business." },
        { q: "How long does SEO take for a plumber?", a: "Google Business Profile improvements often show within a few weeks once the profile is complete and reviews start coming in. New service and suburb pages usually take a few months to rank well, so judge the work on calls and forms over three to six months rather than week to week." },
        { q: "Is SEO or Google Ads better for plumbers?", a: "They do different jobs. Google Ads can put you at the top for urgent searches from the day the campaign starts, and you pay for each click. SEO takes longer but keeps bringing calls without paying per click. Many plumbers run ads for urgent, high-value jobs while their profile and pages build up." },
        { q: "Do plumbers need a page for every suburb?", a: "No. A page for each main job matters more. Add area pages only for the places you most want work, and give each one genuinely local information rather than the same text with a different suburb name." },
        { q: "Is SEO different for a plumbing company with several vans?", a: "The basics are the same, but a larger plumbing company has more jobs and areas to choose between. Pick the work you most want, give each one its own page, and only create a Business Profile for each real location, not one for every suburb you service." },
        { q: "Can I put my suburb or \"plumber\" in my Google business name?", a: "Only if it is part of the name you actually trade under. Google's guidelines don't allow extra keywords or locations in the business name, and breaking them can get the profile suspended." },
        { q: "How much does SEO for plumbers cost with Seam Media?", a: "Local SEO is included in our Growth package ($235 a week plus GST, with one ad platform) and Complete Growth package ($350 a week plus GST, with Google and Meta Ads). The Smart Website ($99 a week plus GST) includes basic local SEO, and Foundation ($140 a week plus GST) is social media only. Prices are in AUD and billed weekly; ad spend is separate." },
      ],
      sources: [googleLocal, googleProfileRules, googleServiceArea, googleSeoStarter, googleReviewPolicy, googleHelpful],
      links: [{ title: "Marketing for plumbers", path: "/plumber-marketing" }, { title: "SEO for tradies", path: "/tradie-seo" }, { title: "Google Ads for plumbers", path: "/blog/google-ads-for-plumbers" }, packagesLink],
    },
  },
  {
    date: "2026-10-15",
    category: "NDIS & allied health",
    excerpt: "A practical marketing checklist for NDIS providers: be findable locally, answer participants' and plan managers' questions, and stay within the Code of Conduct.",
    guide: {
      title: "Marketing for NDIS providers: a practical starting checklist",
      path: "/blog/marketing-for-ndis-providers",
      description: "A practical marketing checklist for NDIS providers: local visibility, a website that answers participant and plan manager questions, referrals and ethical promotion.",
      published: "2026-10-15", modified: "2026-10-15",
      intro: [
        "People looking for an NDIS provider are usually comparing a few options for themselves, a family member or someone they support. Support coordinators and plan managers are often part of the decision too. They want to know quickly what you offer, where you can help, whether you have capacity and how funding works with you.",
        "This checklist covers the basics that help the right participants find and choose you, and the rules that shape how NDIS services should be promoted.",
      ],
      sections: [
        { title: "Be clear about who you help and where", paragraphs: [
          "State the supports you provide, the age groups you work with and the areas you cover, including whether you visit homes, schools or community settings. If you have a waitlist or limited capacity in some areas, say so. Clear information saves participants and coordinators time and builds trust.",
        ], checklist: ["List your supports in plain language.", "Name the areas you genuinely cover.", "Keep capacity and waitlist information current."] },
        { title: "Explain how funding works with you", paragraphs: [
          "Participants with self-managed or plan-managed funding can generally use registered or unregistered providers, while agency-managed participants need a registered provider. Say clearly which you are and which funding arrangements you accept, so people can check before they enquire.",
          "Tell people what to send with an enquiry, such as plan goals or reports, and how quickly you reply.",
        ] },
        { title: "Get found locally", paragraphs: [
          "A complete Google Business Profile with accurate categories, services, hours and service areas helps you appear when people search nearby. Google says local results depend mainly on relevance, distance and prominence, so accurate details and genuine reviews matter. Keep your website's contact details and areas consistent with the profile.",
        ] },
        { title: "Promote ethically", paragraphs: [
          "The NDIS Code of Conduct applies to all NDIS providers, registered or not. Among other things it expects providers to act with integrity, honesty and transparency. In practice that means no pressure tactics, no promises of outcomes and accurate information about services, costs and availability.",
          "If your team includes registered health practitioners, such as occupational therapists or physiotherapists, their services are also covered by Ahpra's advertising rules, which restrict testimonials and misleading claims. Check those rules before using reviews or outcome stories in ads.",
        ], checklist: ["No outcome guarantees.", "Accurate costs and availability.", "Check Ahpra rules for regulated health services."] },
        { title: "Build relationships with referrers", paragraphs: [
          "Support coordinators, plan managers and allied health colleagues refer participants they trust. Make it easy for them: a referral page or form, a clear contact person and fast responses. A short note confirming you have received a referral goes a long way.",
        ] },
        { title: "Measure the enquiries that matter", paragraphs: [
          "Track calls, referral forms and enquiries by source, and note which ones become participants. If you run Google Ads, count calls and completed forms rather than clicks on a phone number, and check that every form actually reaches your inbox.",
          "Seam Media's NDIS marketing page explains how we help providers with their website, Google presence and ads.",
        ] },
      ],
      sources: [ndisCode, ahpraAdvertising, googleLocal],
      links: [{ title: "Marketing for NDIS providers", path: "/ndis-marketing" }, { title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-10-16",
    category: "Trades",
    excerpt: "How to run Google Ads for a plumbing business: separate urgent and planned jobs, bid more for high-value work, block wasted searches and track real calls.",
    guide: {
      title: "Google Ads for plumbers: how to set bids by job value",
      path: "/blog/google-ads-for-plumbers",
      description: "How plumbers can run Google Ads profitably: group urgent and planned jobs, bid more for high-value work, add negative keywords and track calls and forms.",
      published: "2026-10-16", modified: "2026-10-16",
      intro: [
        "Google Ads can put a plumbing business at the top of the page the moment someone searches for an emergency plumber. It can also spend a lot on clicks that never turn into work. The difference usually comes down to a few decisions: which jobs you advertise, how much you bid for each, which searches you block and what you count as a result.",
      ],
      sections: [
        { title: "Group searches by the job, not just the trade", paragraphs: [
          "Someone searching for hot water system replacement is worth more to most plumbers than someone asking about a dripping tap. Put high-value jobs such as hot water, gas fitting and blocked drains in their own ad groups, with ads and landing pages written for that job. That lets you see what each type of job costs and adjust it separately.",
        ], checklist: ["Separate ad groups for your main job types.", "Ads that mention the specific job.", "Each ad group sending people to a matching page."] },
        { title: "Bid more for the jobs worth more", paragraphs: [
          "With manual bidding you set what you are willing to pay per click for each keyword. Bid higher on searches tied to valuable work and lower on small call-outs. Automated bidding can work well later, once you have enough tracked enquiries for Google to learn from, but a new account usually needs that data first.",
        ] },
        { title: "Block the searches you do not want", paragraphs: [
          "Negative keywords stop your ads showing for searches such as plumbing jobs, apprenticeships, courses, parts and DIY instructions. Check the search terms report every week or two in the first months and add anything irrelevant. This is one of the fastest ways to stop wasted spend.",
        ], checklist: ["Add job, course and DIY negatives from day one.", "Review search terms regularly.", "Use phrase and exact match for core terms."] },
        { title: "Show up when you can answer", paragraphs: [
          "If nobody can answer the phone at 2 am, think carefully before running ads at that time. Set an ad schedule that matches the hours calls are answered or returned quickly, and add a call asset so mobile searchers can call straight from the ad.",
        ] },
        { title: "Count calls and forms, not phone-number clicks", paragraphs: [
          "Google Ads can measure calls from ads and set a minimum call length before a call counts as a conversion. Combined with completed enquiry forms, that gives you a real cost per enquiry. Clicks on a phone number on your website are a weak signal on their own, because many never become a call.",
          "Seam Media's plumber marketing page explains our approach, including our enquiry guarantee for new Google Ads clients. Read the terms on that page for the details.",
        ], checklist: ["Track calls from ads with a minimum call length.", "Track completed forms.", "Work out your cost per enquiry each month."] },
      ],
      sources: [googleCalls, googleLocal],
      links: [{ title: "Marketing for plumbers", path: "/plumber-marketing" }, { title: "SEO for plumbing companies", path: "/blog/seo-for-plumbers" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2026-10-17",
    category: "NDIS & allied health",
    excerpt: "Marketing for occupational therapists: reach families, participants and referrers with clear service information, local visibility and Ahpra-compliant promotion.",
    guide: {
      title: "Marketing for occupational therapists: reaching families and referrers",
      path: "/blog/marketing-for-occupational-therapists",
      description: "How occupational therapy practices can reach families, participants and referrers: clear service pages, local visibility, referral pathways and Ahpra-compliant promotion.",
      published: "2026-10-17", modified: "2026-10-17",
      intro: [
        "An occupational therapy practice usually has two audiences: the people who need therapy, or their families, and the professionals who refer them, such as support coordinators, GPs, schools and other therapists. Good marketing makes it easy for both to understand what you do, who you can see and how to get started.",
        "Because occupational therapists are registered health practitioners, promotion also has to follow Ahpra's advertising rules. This guide covers both.",
      ],
      sections: [
        { title: "Describe your services the way people search", paragraphs: [
          "Families rarely search for clinical terms. They search for things like OT for handwriting, sensory support for kids or home modifications for an older parent. Give your main services their own pages, explain who they suit and what a first appointment involves, and use plain language alongside the clinical terms.",
        ], checklist: ["A page for each main service or age group.", "Plain-language descriptions.", "What to expect at the first appointment."] },
        { title: "Make it clear where and how you see people", paragraphs: [
          "State whether you see clients in a clinic, at home, at school or by telehealth, and which areas you cover. If you are mobile, list your service areas honestly. If you have a waitlist, say so and keep it up to date.",
        ] },
        { title: "Make referring easy", paragraphs: [
          "Support coordinators and other referrers want a simple referral form, a named contact and a quick acknowledgement. Say what information you need, such as funding type and goals, and how long it takes to respond. Fast, reliable responses are often what brings repeat referrals.",
        ] },
        { title: "Follow Ahpra's advertising rules", paragraphs: [
          "Ahpra's guidance on advertising a regulated health service says advertising must not be false or misleading, must not use testimonials about clinical aspects of care, must not create unreasonable expectations of beneficial treatment and must not encourage unnecessary use of services. That affects how you use reviews, success stories and outcome claims in your website and ads.",
          "When in doubt, describe what you do and how you work rather than promising results, and check Ahpra's advertising hub before publishing.",
        ], checklist: ["No clinical testimonials in advertising.", "No promised outcomes.", "Accurate fees and funding information."] },
        { title: "Be visible in local search", paragraphs: [
          "A complete Google Business Profile with the right categories, services and service areas helps families find you nearby. Keep details consistent with your website, and respond professionally to any reviews you receive.",
        ] },
        { title: "Track enquiries by source", paragraphs: [
          "Record where each enquiry comes from: search, Maps, ads, referrers or word of mouth. Check that every web form reaches your inbox. Over time this shows which channels bring the clients you can help.",
          "Seam Media works with mobile allied health and NDIS providers. Our allied health page explains how we run Google Ads for practices like yours.",
        ] },
      ],
      sources: [ahpraAdvertising, ndisCode, googleLocal],
      links: [{ title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-10-18",
    category: "Trades",
    excerpt: "Marketing for electricians: win urgent call-outs and bigger jobs like switchboards and EV chargers with clear service pages, a strong Google profile and tracked ads.",
    guide: {
      title: "Marketing for electricians: from urgent call-outs to bigger jobs",
      path: "/blog/marketing-for-electricians",
      description: "How electricians can win more of the right work: service pages for switchboards, rewires and EV chargers, a strong Google profile, reviews and tracked Google Ads.",
      published: "2026-10-18", modified: "2026-10-18",
      intro: [
        "Electrical work splits into two kinds of enquiry. Urgent jobs, such as power out or a tripping safety switch, come from people who want someone now. Planned jobs, such as switchboard upgrades, rewires and EV charger installs, come from people who compare a few quotes. Your marketing should make you an easy choice for both.",
      ],
      sections: [
        { title: "Give your bigger jobs their own pages", paragraphs: [
          "Switchboard upgrades, rewires, EV charger installation and solar or battery work are separate searches with higher job values. A page for each lets you explain what the job involves, what affects the price and what the customer should expect, which helps the page rank and helps the customer decide.",
        ], checklist: ["One page per high-value service.", "Explain the process and what affects cost.", "Link each page from your menu."] },
        { title: "Make urgent work easy to call", paragraphs: [
          "For urgent searches, speed matters. Show a tap-to-call number at the top of every mobile page, say which hours you take urgent calls and what areas you cover. If you offer after-hours work, say so clearly, and only if someone will actually answer.",
        ] },
        { title: "Build a strong Google Business Profile", paragraphs: [
          "Pick the right primary category, add your services and set your real service areas. Upload photos of your own work and ask happy customers for reviews. Google says local results are mainly based on relevance, distance and prominence, so an accurate profile and genuine reviews both help.",
        ] },
        { title: "Show your credentials", paragraphs: [
          "Customers want to know they are dealing with a licensed electrician. Show your licence details as your state's rules require, along with any relevant accreditations, warranties you genuinely offer and photos of completed work.",
        ] },
        { title: "Use Google Ads for the jobs that pay", paragraphs: [
          "If you run Google Ads, bid more for searches tied to switchboards, rewires and EV chargers than for small call-outs, block job and course searches with negative keywords, and track calls and completed forms as conversions. Then compare the cost per enquiry for each type of job.",
          "Seam Media's electrician marketing page explains how we set up ads and SEO for electricians, including our enquiry guarantee terms for new Google Ads clients.",
        ], checklist: ["Separate ad groups for high-value jobs.", "Negative keywords for jobs and courses.", "Track calls and forms."] },
      ],
      sources: [googleLocal, googleProfileRules, googleCalls],
      links: [{ title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-10-19",
    category: "NDIS & allied health",
    excerpt: "How NDIS and allied health providers can track Google Ads properly: count real calls and completed forms, check every form reaches the inbox and avoid sensitive data.",
    guide: {
      title: "Google Ads tracking for NDIS providers: counting real enquiries",
      path: "/blog/google-ads-tracking-for-ndis-providers",
      description: "How NDIS and allied health providers can track Google Ads properly: count real calls and completed forms, test form delivery and keep health information out of tracking.",
      published: "2026-10-19", modified: "2026-10-19",
      intro: [
        "Many NDIS and allied health providers running Google Ads are told the ads are converting well, yet the phone is not ringing more than usual. Often the account is counting the wrong thing, such as clicks on a phone number or page visits, instead of real calls and completed enquiry forms. Fixing the tracking is usually the first step before changing anything else.",
      ],
      sections: [
        { title: "Decide what counts as an enquiry", paragraphs: [
          "A useful conversion is a call from an ad that lasted long enough to be a real conversation, or a completed enquiry or referral form. Google Ads lets you measure calls from ads and set a minimum call length before a call counts. Clicks on a phone number, visits to a contact page and time on site are weaker signals and can make results look better than they are.",
        ], checklist: ["Calls from ads, with a minimum call length.", "Completed enquiry or referral forms.", "Phone-number clicks kept as secondary, not counted."] },
        { title: "Test that forms actually arrive", paragraphs: [
          "A form can show a thank-you message while the enquiry never reaches anyone. Send a clearly labelled test enquiry from a device that is not logged in to your website, and confirm it arrives in the right inbox. Do this after any website change.",
        ] },
        { title: "Keep health information out of tracking", paragraphs: [
          "Tracking should record that an enquiry happened, not who it was from or what their condition is. Avoid sending names, contact details or health information to ad platforms, and be careful with features that collect form data automatically. Google also restricts personalised advertising based on health, so remarketing to people based on health conditions is not allowed.",
        ] },
        { title: "Match the tracking to your answering hours", paragraphs: [
          "If calls go unanswered after hours, you are paying for missed opportunities. Run ads when someone will answer or return calls quickly, and record missed calls so you can see if this is happening.",
        ] },
        { title: "Review cost per enquiry, then optimise", paragraphs: [
          "Once tracking counts real enquiries, compare the cost per enquiry for each service and area. That tells you where to bid more, where to pull back and which searches to block. Automated bidding works better when it is learning from real enquiries rather than clicks.",
          "Seam Media's allied health page explains how we set up and audit Google Ads tracking for NDIS and allied health providers, including our written 60-day review for new Google Ads clients.",
        ], checklist: ["Cost per enquiry by service.", "Search terms reviewed regularly.", "Bidding based on real enquiries."] },
      ],
      sources: [googleCalls, ndisCode, ahpraAdvertising],
      links: [{ title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2026-10-20",
    category: "Trades",
    excerpt: "Marketing for builders and renovators: show your finished work, win the side-by-side comparison on Google, follow up slow-moving leads and track which enquiries become quotes.",
    guide: {
      title: "Marketing for builders: winning the comparison before the quote",
      path: "/blog/marketing-for-builders",
      description: "How builders and renovators can win more projects: project pages, a strong Google profile, reviews, follow-up and tracking which leads become quotes.",
      published: "2026-10-20", modified: "2026-10-20",
      intro: [
        "Building and renovation work is rarely an impulse decision. A homeowner planning an extension or a new kitchen might spend weeks looking at builders online before they make a single call. They look at photos of finished projects, read reviews, check where you work and try to get a feel for whether you take on jobs their size. By the time they ring, they have usually narrowed it down to two or three builders.",
        "That means a builder's marketing is mostly about being on that shortlist. This guide covers what helps you get there, and how to tell which marketing is producing quotes rather than just website visits.",
      ],
      sections: [
        { title: "Be specific about the work you want", paragraphs: [
          "Builders who say they do everything make it hard for a homeowner to picture them on their job. Be clear about the projects you want more of, such as extensions, second storeys, bathroom and kitchen renovations, knockdown rebuilds or decks, and the type and size of job you usually take on. If you do not take on small repairs, say so politely. It saves you time on enquiries you would turn down anyway.",
          "Give each main type of project its own page. An extensions page can explain how you approach the work, the stages from first meeting to handover, what affects the cost and what the homeowner needs to have ready, such as plans or council approvals. A single services page with a list of everything you do rarely ranks for any of those searches.",
        ], checklist: ["List the three or four project types you want more of.", "Give each one a page with real detail about how you work.", "Say what jobs you do not take on, so enquiries fit."] },
        { title: "Let your finished projects do the selling", paragraphs: [
          "For a builder, photos of your own completed work are the most persuasive thing on the website. Write a short case study for a handful of projects: the suburb, what the client wanted, any challenges such as a sloping block or an older home, and photos at different stages. Ask clients for permission before you publish photos of their home.",
          "Avoid stock photos of buildings you did not build. Homeowners can usually tell, and it undermines everything else on the page.",
        ], checklist: ["Five to ten projects with photos and a short story each.", "Group projects by type so visitors can find similar work.", "Client permission for every photo you use."] },
        { title: "Win the comparison on Google", paragraphs: [
          "Many homeowners start on Google Maps, comparing builders' profiles side by side. Choose the primary category that best describes your business, add your services, set your real service areas and upload photos of completed projects. Google says local results depend mainly on relevance, distance and prominence, so complete details help with relevance and genuine reviews help with prominence.",
          "Ask every happy client for a Google review once the job is handed over, while they are pleased with the result. A review that mentions the type of project and the suburb is more useful to the next homeowner than a one-line rating. Do not offer anything in exchange for reviews; Google treats incentivised reviews as fake engagement.",
          "Reply to every review, including the occasional negative one, calmly and helpfully. Homeowners comparing builders read replies as closely as the reviews themselves, because they show how you handle problems during a long project.",
        ] },
        { title: "Show your credentials clearly", paragraphs: [
          "Homeowners want to know they are dealing with a licensed or registered builder. Show your licence or registration details as your state requires, along with memberships, insurances and warranties you genuinely hold. Keep the claims factual and easy to check.",
        ] },
        { title: "Follow up enquiries that take time", paragraphs: [
          "A building enquiry might not turn into a signed contract for months. Reply quickly to every enquiry, even if it is only to confirm you have it and when you will call. Keep a simple record of each lead, what stage it is at and when to follow up. Builders often lose work simply because nobody checked back in after the first quote.",
          "Be clear in your first conversation about how your quoting works, such as whether there is a site visit, how long a quote takes and what you need from the homeowner. Setting expectations early filters out poor fits and makes the homeowner more comfortable choosing you.",
        ], checklist: ["Acknowledge every enquiry within one business day.", "Record where each enquiry came from.", "Set a follow-up date for every open quote."] },
        { title: "Track which enquiries become quotes", paragraphs: [
          "Because each job can be worth a lot, knowing which source brought each enquiry changes where you spend. If you run Google Ads, count calls from ads and completed enquiry forms as conversions, and bid more for searches tied to the projects you want, such as extensions, than for small jobs. Block searches for building courses, jobs and DIY advice with negative keywords.",
          "Seam Media's builder marketing page explains how we handle websites, Google profiles and Google Ads for builders, including the enquiry guarantee for new Google Ads clients. The terms are set out on that page.",
        ] },
      ],
      sources: [googleLocal, googleReviews, googleProfileRules, googleCalls],
      links: [{ title: "Marketing for builders", path: "/builder-marketing" }, { title: "Construction marketing agency", path: "/construction-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2026-10-21",
    category: "NDIS & allied health",
    excerpt: "Marketing for physiotherapists: clear service pages, a complete Google profile, referral pathways and advertising that stays within Ahpra's rules for registered health practitioners.",
    guide: {
      title: "Marketing for physiotherapists: getting found without breaking Ahpra's rules",
      path: "/blog/marketing-for-physiotherapists",
      description: "How physio practices can attract the right patients: service pages, Google Business Profile, referrers, mobile and NDIS physio, and Ahpra-compliant ads.",
      published: "2026-10-21", modified: "2026-10-21",
      intro: [
        "People looking for a physiotherapist usually want to know three things quickly: whether you treat their problem, whether you are close by or can come to them, and how soon they can be seen. A physio practice that answers those questions clearly on its website and Google profile will usually get more of the right bookings than one that relies on a long list of techniques.",
        "Physiotherapists are registered health practitioners, so their advertising is regulated by the Physiotherapy Board of Australia and Ahpra. This guide covers practical marketing steps and the advertising rules that shape them.",
      ],
      sections: [
        { title: "Build pages around what patients are dealing with", paragraphs: [
          "Patients search for their problem and their situation, such as physio for back pain, post-surgery rehab, sports injury physio or home visit physio for an older parent. Give your main services their own pages and explain who they suit, what a first appointment involves, how long it takes and what to bring. Use plain language first and clinical terms second.",
          "Describe what you do and how you work. Avoid pages that read as promises, such as claims that a treatment will fix a condition in a set number of sessions.",
        ], checklist: ["A page for each main service or patient group.", "What to expect at the first appointment.", "Fees, rebates and funding options explained clearly."] },
        { title: "Be clear about where and how you see people", paragraphs: [
          "Say whether you see patients in a clinic, at home, in aged care or by telehealth, and which areas you cover. If you are a mobile physio, list your real service areas rather than every suburb in the city, and keep your website and Google profile consistent.",
          "If you work with NDIS participants, explain which funding arrangements you accept and what information you need with a referral. Mobile physio and NDIS work often come through referrers rather than search, so this detail matters to them as much as to patients.",
          "If you offer telehealth, explain which appointments suit it and which need to be in person, and how a telehealth session works from the patient's side.",
        ] },
        { title: "Get your Google Business Profile right", paragraphs: [
          "Choose the most accurate primary category, add your services, opening hours and booking link, and upload real photos of your clinic and team. Google says local results depend mainly on relevance, distance and prominence, so accurate details and a steady flow of genuine reviews both help. Keep your business name as it appears on your signage, without added keywords.",
          "Reply to reviews professionally and never confirm that the reviewer is a patient or discuss their treatment in a public reply, as that can breach their privacy. Google reviews are written by patients on a platform you do not control. Ahpra's testimonial guidance explains when reproducing or sharing them in your own advertising becomes a problem, so check it before quoting reviews on your website or social media.",
        ] },
        { title: "Know the advertising rules before you publish", paragraphs: [
          "Ahpra's guidelines for advertising a regulated health service apply to physiotherapists. Advertising must not be false, misleading or deceptive, must not offer gifts or discounts without stating the terms, must not use testimonials or purported testimonials, must not create an unreasonable expectation of beneficial treatment and must not directly or indirectly encourage the indiscriminate or unnecessary use of services. These rules apply to your website, social media and ads.",
          "In practice, be careful about sharing patient reviews or success stories in your own advertising, avoid before and after claims that imply guaranteed results and make sure any offer, such as a discounted first appointment, states its terms clearly. Ahpra's advertising hub has checklists and examples. If you are unsure about a piece of content, check it against the guidelines before it goes live.",
        ], checklist: ["No testimonials in your advertising.", "No promised outcomes or unreasonable expectations.", "Clear terms on any offer or discount."] },
        { title: "Look after your referrers", paragraphs: [
          "GPs, surgeons, support coordinators, aged care staff and other allied health practitioners can be a steady source of patients. Make referring easy with a simple referral form, a named contact and a quick acknowledgement. Tell referrers how quickly you can see new patients and keep that information current.",
        ] },
        { title: "Measure bookings by source", paragraphs: [
          "Record where each new patient came from: Google search, Maps, ads, referrers or word of mouth. If you run Google Ads, count calls from ads and completed booking or enquiry forms as conversions, and avoid sending any health information to ad platforms. Over a few months this shows which channels bring the patients you want.",
          "Look at which services and areas bring new patients, not just total numbers. A mobile practice might find that one suburb or one service produces most of its bookings, which is useful when deciding where to focus the website, Google profile and ad budget next.",
          "Seam Media's allied health page explains how we run Google Ads, websites and Google profiles for mobile physio, OT, speech and NDIS providers.",
        ] },
      ],
      sources: [ahpraGuidelines, ahpraAdvertising, physioBoard, googleLocal],
      links: [{ title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-10-22",
    category: "Trades",
    excerpt: "A step-by-step Google Business Profile guide for tradies: categories, service areas, hiding your home address, photos, reviews and the mistakes that get profiles suspended.",
    guide: {
      title: "Google Business Profile for tradies: a setup and upkeep checklist",
      path: "/blog/google-business-profile-for-tradies",
      description: "How tradies can set up a Google Business Profile: categories, service areas, hiding a home address, photos, reviews and avoiding suspension.",
      published: "2026-10-22", modified: "2026-10-22",
      intro: [
        "For most tradies, the Google Business Profile is the first thing a customer sees. Someone searching for a plumber, electrician or fencer near them is usually shown a map with three businesses before any websites, and many people call straight from that list. A complete, accurate profile is one of the cheapest ways to get more of those calls.",
        "This checklist covers how to set the profile up properly as a service-area business, how to keep it active and which mistakes can get it suspended.",
      ],
      sections: [
        { title: "Set it up as a service-area business", paragraphs: [
          "If you travel to customers rather than having them come to you, Google treats you as a service-area business. You can hide your address if you work from home, and list the areas you serve instead. Google lets you set up to 20 service areas, based on cities, postcodes or other areas, and says the overall area should not extend more than about two hours' driving time from where your business is based.",
          "Be accurate rather than ambitious. Listing suburbs you rarely visit will not help much and can lead to calls you have to turn away. Keep the areas on your profile consistent with the areas named on your website.",
        ], checklist: ["Hide your address if customers do not visit you.", "Add your real service areas, up to 20.", "Match the areas on your website."] },
        { title: "Choose categories and services carefully", paragraphs: [
          "Your primary category has a big effect on which searches you appear for, so choose the one that best describes your main trade, such as Plumber or Electrician. Add secondary categories only for work you genuinely do. Then add your services, with short descriptions in the words customers use.",
          "Write the business description in plain language: what you do, the areas you cover and what makes you a sensible choice, such as how long you have been operating or the jobs you specialise in. Leave out links, prices and promotional claims you cannot back up. The description will not win you calls on its own, but a clear one helps customers who have already tapped your listing.",
        ], links: [{ title: "Local SEO for plumbers: profile, pages and reviews", path: "/blog/seo-for-plumbers" }] },
        { title: "Keep the name honest", paragraphs: [
          "Your business name on Google should match the name on your van, invoices and signage. Google's guidelines do not allow extra keywords, suburbs or slogans in the business name, and profiles that add them can be suspended. If your registered business name already includes your trade, that is fine; adding \"Best Emergency Plumber Frankston\" to it is not.",
          "Use a local phone number or mobile that someone answers, and a website link that goes to a relevant page. If you have more than one profile for the same business, sort it out, as duplicates can confuse customers and Google.",
        ] },
        { title: "Add photos and keep it active", paragraphs: [
          "Upload photos of your own work, your vehicles and your team. Real photos help customers trust that you are a genuine local business, and they are often what makes someone tap your listing rather than the next one. Add new photos as you finish jobs.",
          "Keep your hours accurate, including public holidays, and answer questions customers ask on your profile. Posts and updates are optional, but an active profile with recent photos and reviews gives a better impression than one untouched for years.",
        ], checklist: ["Ten or more real photos of your work.", "Accurate hours, including holidays.", "New photos every month or two."] },
        { title: "Build reviews the right way", paragraphs: [
          "Reviews help with prominence, which Google lists alongside relevance and distance as the main factors for local results. Ask every happy customer, ideally by sending your review link by text the same day the job is done. Google's help pages suggest reminding customers to leave reviews and sharing a link to make it easy.",
          "Google's policies do not allow incentives such as discounts or free work in exchange for reviews, and treat them as fake engagement. Reply to reviews in a calm, helpful way, including negative ones. A professional reply to a bad review can reassure the next customer reading it.",
        ] },
        { title: "Check what it brings in", paragraphs: [
          "Your profile's performance screen shows calls, website clicks and direction requests over time. Note the calls in your own job records too, so you can see how many become paid work. If you also run Google Ads, keep the two separate in your reporting so you know what each is doing.",
          "Look for patterns rather than single days. If calls drop after you change your categories or service areas, change them back and watch again. If direction requests climb but you do not have a shopfront, check that your address is hidden as intended.",
          "Google Business Profile management, review support and weekly map-pack visibility scans are part of Seam Media's Growth and Complete Growth packages. Our tradie marketing page explains how we look after profiles for trade businesses.",
        ] },
      ],
      sources: [googleServiceArea, googleProfileRules, googleLocal, googleReviews],
      links: [{ title: "Marketing for tradies", path: "/tradie-marketing" }, fencerLink, packagesLink],
    },
  },
  {
    date: "2026-10-23",
    category: "NDIS & allied health",
    excerpt: "How NDIS providers can build steady referrals from support coordinators and plan managers: clear capacity, easy referral forms, fast responses and honest, ethical communication.",
    guide: {
      title: "NDIS referrals: how to make support coordinators' jobs easier",
      path: "/blog/ndis-referrals-support-coordinators",
      description: "How NDIS providers can earn steady referrals from support coordinators: clear capacity and areas, simple referral forms, fast replies and ethical conduct.",
      published: "2026-10-23", modified: "2026-10-23",
      intro: [
        "For many NDIS providers, referrals from support coordinators, plan managers and other professionals bring in as many new participants as online search does. Coordinators are busy, juggle many participants and need providers they can rely on. The providers who receive regular referrals are usually not the ones with the best brochures. They are the ones who are easy to refer to and who do what they say.",
        "This guide covers practical ways to make your organisation easy to refer to, and the ethical rules that shape how you build those relationships.",
      ],
      sections: [
        { title: "Make your capacity and services easy to check", paragraphs: [
          "The first question a coordinator asks is whether you can take on someone new. Keep a simple, current statement of capacity on your website: which supports you have room for, in which areas and roughly how soon. If you have a waitlist, say so and say how long it is. Out-of-date capacity information wastes everyone's time and quickly costs you trust.",
          "Describe your supports in plain language, the age groups and needs you work with, the areas you cover and whether you are a registered or unregistered provider. Coordinators need to know this to match you with participants whose funding arrangements fit.",
        ], checklist: ["A current capacity statement, updated at least monthly.", "Supports, areas and age groups in plain language.", "Registration status and funding arrangements you accept."] },
        { title: "Make referring take minutes, not days", paragraphs: [
          "Give referrers a simple referral form on your website and a direct email or phone contact for a named person. Say exactly what information you need, such as plan dates, goals, funding type and any reports, and what is optional. Long, complicated intake forms often mean a coordinator sends the participant somewhere easier.",
          "A good referral page also answers the questions coordinators usually phone about: the supports you offer, the areas you cover, current capacity, how quickly a first appointment usually happens and who to call with questions. Keep that page short and up to date, and link it from your homepage and menu so it is easy to find again.",
          "Make sure the form works. Send a test referral after any website change and confirm it reaches the right inbox. Referral forms often contain personal and health information, so they should go to a secure inbox that only the right people can access.",
        ] },
        { title: "Respond quickly and close the loop", paragraphs: [
          "Acknowledge every referral promptly, even if it is only to say you have it and when you will be in touch. If you cannot take the participant, say so quickly and, where you can, suggest another option. Coordinators remember providers who give clear answers, including clear no's.",
          "Treat plan managers well too. Clear, accurate invoices that match the agreed supports, sent on time, make you easier to work with and reduce the back and forth that frustrates everyone.",
          "Once a participant starts, keep the coordinator informed in the way they and the participant agree. Regular, concise updates help the coordinator do their job and show that you are reliable.",
        ], checklist: ["Acknowledge referrals within one business day.", "A clear yes or no on capacity.", "Agreed updates once services begin."] },
        { title: "Keep relationships ethical", paragraphs: [
          "The NDIS Code of Conduct applies to all NDIS providers and expects them to act with integrity, honesty and transparency. Participants have the right to choose their providers, so referral relationships should never put a provider's interests ahead of the participant's. Avoid gifts or payments to referrers, pressure on participants and any arrangement that could look like a conflict of interest.",
          "Registered providers also need to meet the NDIS Practice Standards, which cover areas such as participant rights and responsibilities and provider governance. If your team includes registered health practitioners, Ahpra's advertising rules apply to how their services are promoted.",
        ] },
        { title: "Show up where coordinators look", paragraphs: [
          "Coordinators often search online for providers in a participant's area, look at Google Maps and check provider websites before calling. A complete Google Business Profile, a website with clear service and area information and a visible referral page all help. Some coordinators also ask colleagues and local networks, so being known and reliable locally counts.",
          "Local provider networks, community events and information sessions can help coordinators put a face to your name. Go to share useful information, such as your capacity and how referrals work, rather than to hard-sell.",
        ] },
        { title: "Track where participants come from", paragraphs: [
          "Record the source of every referral and enquiry: which coordinator or organisation, online search, Google Maps or ads. Over time this shows which relationships and channels bring the participants you can support well. Referral numbers vary with capacity, location and the supports you offer, so track the trend rather than expecting a fixed number.",
          "Seam Media's NDIS marketing page explains how we help providers with their website, Google presence and ads alongside their referral relationships.",
        ] },
      ],
      sources: [ndisCode, ndisPracticeStandards, ahpraAdvertising],
      links: [{ title: "Marketing for NDIS providers", path: "/ndis-marketing" }, { title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-10-24",
    category: "Trades",
    excerpt: "Marketing for roofers: be the first call for leak and storm repairs, and win bigger re-roof and restoration quotes with project photos, a strong Google profile and tracked ads.",
    guide: {
      title: "Marketing for roofers: urgent repairs and big re-roof jobs",
      path: "/blog/marketing-for-roofers",
      description: "Marketing and SEO for roofing companies: fast contact for leak calls, a page per roofing job, project photos, a strong Google profile and tracked ads.",
      published: "2026-10-24", modified: "2026-12-12",
      intro: [
        "Roofing enquiries come in two very different moods. When water is coming through a ceiling, the homeowner grabs their phone and calls the first roofer who looks local and reliable. When the roof is just old and tired, the same homeowner might spend weeks comparing quotes for a re-roof or restoration. Good roofing marketing handles both.",
        "This guide covers how to be the easy first call for urgent repairs, how to win the comparison for bigger jobs and how to tell which marketing is bringing work.",
      ],
      sections: [
        { title: "Make urgent calls easy", paragraphs: [
          "Leak and storm damage searches happen on phones, often in bad weather. Put a tap-to-call number at the top of every page on mobile, say which areas you cover and when you take urgent calls. If you offer after-hours or storm response, say so clearly, and only if someone will actually answer.",
          "After big storms, demand can outstrip what any roofer can handle. Be honest about wait times on your website and when you answer the phone. Customers are more forgiving of a clear wait than of silence.",
        ], checklist: ["Phone number one tap away on mobile.", "Service areas named on every key page.", "Honest information about response times."] },
        { title: "Give each type of roofing work its own page", paragraphs: [
          "Re-roofing, roof restoration, leak repairs, gutters and downpipes, metal roofing and tile roofing are separate searches with different customers. A page for each lets you explain what the job involves, what affects the cost and what the homeowner can expect on the day, which helps the page rank and helps the customer decide.",
          "Write for the homeowner, not other roofers. Someone with a leaking tiled roof wants to know whether it can be repaired or needs more work, and how you will find out.",
          "If you cover several suburbs or towns, a small number of area pages with genuinely local detail, such as the roof types common in older parts of the area or jobs you have completed nearby, can help you show up for local searches. Avoid copying the same page and swapping the suburb name.",
        ] },
        { title: "SEO for roofing companies: where roofing leads come from on Google", paragraphs: [
          "Roofing SEO is the work that gets your business shown when people search Google without clicking an ad. There are two places to show up. Urgent searches such as \"roofer near me\" or \"roof leak repair\" show the map results first, and those come from your Google Business Profile. Planned work such as \"re-roofing\" or \"roof restoration\" plus a suburb shows more ordinary results, and those come from your website's pages.",
          "So SEO for a roofing contractor is mostly the steps in this guide done properly: a complete Google profile with the right category, real service areas and regular job photos; a page for each type of roofing work; a few genuine area pages; reviews from every happy customer; and tracking that counts calls and quote requests rather than rankings. Most roofing leads from Google come from those basics, not from tricks.",
          "Expect it to take months rather than weeks, which is why many roofers run Google Ads for urgent work while their SEO builds. Our guide to SEO for roofers in Frankston walks through the same steps for one area, and our roofer marketing page explains how we handle Google Maps, websites, local SEO and Google Ads for roofing companies.",
        ], links: [{ title: "SEO for roofers in Frankston", path: "/blog/seo-roofers-frankston" }, { title: "Marketing for roofers", path: "/roofer-marketing" }] },
        { title: "Use photos to sell the big jobs", paragraphs: [
          "A re-roof or restoration is a big decision, and homeowners want to see work like theirs. Before and after photos of your own completed roofs, grouped by job type, are the most persuasive content you can have. Add a sentence or two about each job: the suburb, the problem and what you did. Ask the homeowner's permission before you publish photos of their property.",
          "Avoid stock photos of roofs you did not work on. They undermine trust as soon as someone notices.",
        ], checklist: ["Before and after photos for your main job types.", "A short description for each project.", "Permission from each homeowner."] },
        { title: "Strengthen your Google Business Profile", paragraphs: [
          "Choose Roofing contractor or the category that best fits your business, add your services and set your real service areas. If you work from home, you can hide your address and show service areas instead. Upload photos of completed jobs regularly. Google says local results depend mainly on relevance, distance and prominence, so complete details and genuine reviews both help.",
          "Ask every happy customer for a review, ideally by sending your review link by text when the job is finished. Google does not allow incentives in exchange for reviews.",
        ] },
        { title: "Show credentials and warranties honestly", paragraphs: [
          "Show any licence or registration details your state requires, along with insurances and the warranties you genuinely offer on workmanship and materials. Keep it factual. Vague claims such as \"best roofer in town\" do less than a clear licence number and a real warranty.",
          "For bigger jobs, explain how your quoting works: whether you inspect the roof first, how long a written quote takes and what it includes. Follow up every open quote after a week or two. Re-roof decisions often take time, and a polite follow-up is sometimes all it takes to win the job.",
        ] },
        { title: "Run Google Ads around job value", paragraphs: [
          "If you advertise on Google, put re-roofs and restorations in their own ad groups and bid more for them than for small repairs. Add negative keywords for roofing jobs, courses, materials and DIY searches. Track calls from ads and completed quote forms as conversions, then compare the cost per enquiry for each type of job.",
          "Set an ad schedule that matches the hours someone can answer, and add a call asset so mobile searchers can ring straight from the ad. After a storm, check your budget daily so ads do not stop running at the moment demand is highest.",
          "Seam Media's roofer marketing page explains how we set up Google Maps profiles, websites, local SEO and Google Ads for roofers, including the enquiry guarantee terms for new Google Ads clients.",
        ], checklist: ["Separate ad groups for re-roofs and restorations.", "Negative keywords from day one.", "Calls and forms tracked as conversions."] },
      ],
      sources: [googleLocal, googleServiceArea, googleReviews, googleCalls],
      links: [{ title: "Marketing for roofers", path: "/roofer-marketing" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }],
    },
  },
  {
    date: "2026-10-25",
    category: "NDIS & allied health",
    excerpt: "An NDIS provider website checklist: plain-language supports, areas and capacity, funding information, an easy referral form, accessibility and ethical content.",
    guide: {
      title: "NDIS provider website checklist: what participants and coordinators look for",
      path: "/blog/ndis-provider-website-checklist",
      description: "An NDIS provider website checklist: plain-language supports, service areas, capacity, funding details, referral forms, accessibility and ethical content.",
      published: "2026-10-25", modified: "2026-12-18",
      intro: [
        "An NDIS provider's website is read by several different people: participants, families and carers, support coordinators and plan managers. Each wants slightly different information, but all of them want to find it quickly and in plain language. A website that answers their questions clearly does more than one with polished photos and vague promises.",
        "Use this checklist to review your current site or brief a new one.",
      ],
      sections: [
        // 18 Dec 2026 (seo-loop-seam): answer-first section for "ndis website checklist" (46 impressions at 16.3).
        { title: "NDIS website checklist: the short answer", paragraphs: [
          "A good NDIS provider website lets a participant, family member or support coordinator check in about a minute whether you fit: what you offer, where, whether you have capacity, how they can fund it and how to get in touch. If your site answers those questions in plain language, works for people using assistive technology and stays honest about what you can deliver, it covers what matters most. The sections below explain each item.",
        ], checklist: ["Your supports, who you help and where, at the top of the homepage.", "A plain-language page for each main support.", "Areas covered, current capacity and registration status.", "Funding types accepted and how service agreements and invoicing work.", "Phone, email, a short form and a referral page for coordinators.", "Pages that meet WCAG basics and work with a keyboard and screen reader.", "A team page with real photos and a named intake contact.", "Accurate, honest content that follows the NDIS Code of Conduct."] },
        { title: "Explain your supports in plain language", paragraphs: [
          "Start the homepage with what you do, who for and where. List your supports in the words participants and families use, and give the main ones their own pages. A support page should explain what the support involves, who it suits, how it is delivered and what happens after someone gets in touch.",
          "Avoid jargon where you can, and explain NDIS terms when you need them. Many participants and families are new to the scheme.",
        ], checklist: ["What you do, who for and where, at the top of the homepage.", "A page for each main support.", "NDIS terms explained in plain language."] },
        { title: "Be clear about areas, capacity and registration", paragraphs: [
          "Name the areas you genuinely cover and whether you visit homes, schools, workplaces or community settings. Keep a current statement of capacity, including any waitlist. Say whether you are a registered or unregistered NDIS provider and which funding arrangements you accept, so participants and coordinators can check fit before they enquire.",
          "Plan managers and self-managing participants also want to know how you invoice and what your service agreement covers. A short section on getting started, service agreements and invoicing answers those questions before anyone has to call.",
        ] },
        { title: "Make enquiries and referrals easy", paragraphs: [
          "Offer more than one way to get in touch: phone, email and a short form. Have a separate referral page for coordinators, with the information you need and a named contact. Tell people what happens next and how quickly you will respond, then keep to it.",
          "Test every form after any website change, and make sure enquiries containing personal or health information go to a secure inbox that only the right people can access.",
        ], checklist: ["Phone, email and a short enquiry form.", "A referral page with a named contact.", "Response times stated and met."] },
        { title: "Build accessibility in from the start", paragraphs: [
          "Many people visiting an NDIS provider's website have disability, so accessibility is not optional. The Web Content Accessibility Guidelines (WCAG) from the W3C are the widely used standard. In practice that means readable text sizes and contrast, descriptive link text, alt text on meaningful images, forms that work with a keyboard and screen reader, and captions on videos.",
          "Consider an Easy Read version of key information, such as what you offer and how to get started, and make sure the site works well on a phone.",
          "Check the site yourself with only a keyboard, and with your phone's screen reader turned on. Problems that are invisible with a mouse, such as a form you cannot finish or a menu you cannot open, show up quickly this way.",
        ], checklist: ["Good colour contrast and readable text.", "Alt text, captions and descriptive links.", "Forms usable with a keyboard and screen reader."] },
        { title: "Introduce the people behind the supports", paragraphs: [
          "Participants and families are choosing people as much as an organisation. A short team page with real photos, roles, relevant qualifications and the languages staff speak helps them feel comfortable before the first contact. If you have a manager or intake officer who handles new enquiries, introduce them by name.",
          "Include practical details too: how you match support workers or therapists to participants, what happens at the first meeting, and how participants can give feedback or make a complaint. Clear information about feedback and complaints builds trust, and it shows you take participants' rights seriously.",
        ] },
        { title: "Keep content honest and ethical", paragraphs: [
          "The NDIS Code of Conduct expects providers to act with integrity, honesty and transparency. On a website that means accurate information about services, costs and availability, no promised outcomes and no pressure. Use photos you have permission to use and respect participants' privacy in any stories you share.",
          "If your team includes registered health practitioners, such as occupational therapists or physiotherapists, their services are also covered by Ahpra's advertising rules, including restrictions on testimonials. Check those rules before adding reviews or outcome stories.",
        ] },
        { title: "Help Google understand the site", paragraphs: [
          "Give each page a clear, descriptive title and one main heading, link your support pages from the menu and homepage, and keep contact details consistent with your Google Business Profile. Google's guidance is to create content that helps people rather than content written to rank, which suits NDIS providers well: answer the questions participants and coordinators actually ask.",
          "Seam Media's NDIS marketing page explains how we build and look after websites, Google profiles and ads for NDIS providers.",
        ] },
      ],
      sources: [wcag, ndisCode, ahpraAdvertising, googleHelpful],
      links: [{ title: "Marketing for NDIS providers", path: "/ndis-marketing" }, { title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-10-26",
    category: "Trades",
    excerpt: "Tradie website design, page by page: what the homepage, service pages, area pages, about page and contact page each need to turn visitors into calls and quote requests.",
    guide: {
      title: "Tradie website design: a page-by-page plan",
      // 30 Dec 2026: restored to the version before 16 Dec (search title, description, short-answer section and FAQs removed).
      path: "/blog/tradie-website-design",
      description: "Tradie website design page by page: what the homepage, service, area, about, project and contact pages need to turn visitors into calls and quotes.",
      published: "2026-10-26", modified: "2026-10-26",
      intro: [
        "Most tradie websites have the same handful of pages, but small design decisions on each one decide whether a visitor calls or hits the back button. This guide walks through a typical trade business website page by page and explains what each page needs to do, what to put on it and what to leave off.",
        "It assumes most visitors are on a phone, in a hurry and comparing you with two or three other businesses, because that is how most trade searches happen.",
      ],
      sections: [
        { title: "Homepage: answer the three questions fast", paragraphs: [
          "The top of the homepage, before any scrolling on a phone, should tell visitors what you do, where you do it and how to contact you. A clear heading such as \"Plumbing and hot water repairs across the Mornington Peninsula\", a tap-to-call button and a short quote button are enough. Big sliders and slogans push those answers down the page.",
          "Below that, link your main services, show a few photos of your own work, add genuine reviews and repeat the contact options. Keep it short; the homepage's job is to send people to the right service page or straight to the phone.",
          "Keep the menu simple: Services, Areas, Projects, About and Contact covers most trade businesses. On mobile, make sure the call button stays easy to reach as people scroll, without covering the content they are trying to read.",
        ], checklist: ["Trade, area and contact visible without scrolling.", "Links to each main service.", "Real photos and reviews, not stock images."] },
        { title: "Service pages: one job per page", paragraphs: [
          "Each main service needs its own page, because Google ranks pages, not businesses. A good service page explains what the job involves, common problems you fix, what affects the price, how quickly you can attend and what happens after someone calls. Add photos of that type of job and a contact button after every few paragraphs.",
          "Give each page a descriptive title that says what the page is about. Google's guidance on title links recommends titles that are descriptive and concise, unique to each page and free of keyword stuffing.",
        ], checklist: ["One page per high-value service.", "A unique, descriptive page title.", "Contact options repeated down the page."], links: [{ title: "Local SEO for plumbers: a page for each job", path: "/blog/seo-for-plumbers" }] },
        { title: "Area pages: local detail, not copies", paragraphs: [
          "Pages for the suburbs or regions you cover can help you show up for searches in those places, but only if each one says something genuinely useful. Mention the jobs you commonly do there, local conditions that affect the work and projects you have completed nearby. A dozen near-identical pages with the suburb name swapped will do little and can look like spam.",
          "Keep the areas you target consistent with your Google Business Profile service areas, so customers and Google see the same picture.",
        ] },
        { title: "Project and review pages: proof", paragraphs: [
          "A projects page with before and after photos, the suburb and a line about the job does more selling than any description of your quality. Group projects by service so visitors can find work like theirs, and link from each service page to relevant projects. Show genuine Google reviews too, and get the customer's permission before publishing photos of their property.",
        ] },
        { title: "About and contact pages: trust and a clear next step", paragraphs: [
          "The about page should show the people customers will meet, how long you have been in business, licence details as your state requires and any warranties you genuinely offer. Keep it short and real.",
          "The contact page needs your phone number, a short form asking only for name, phone, suburb and a line about the job, your service areas and your hours. Say when you will reply, then test the form regularly to make sure enquiries arrive.",
        ], checklist: ["Real team photos and licence details.", "A form with four or five fields.", "A stated reply time, tested regularly."] },
        { title: "Speed, mobile and measurement", paragraphs: [
          "Check every page on your own phone on mobile data. Large images and heavy page builders are the usual reasons trade sites load slowly. Make sure the call button works, the form submits and nothing covers the content.",
          "Use one consistent call to action across the site, such as \"Call now\" and \"Get a quote\", in the same colour and place on every page. Visitors should never have to hunt for how to contact you.",
          "Then measure: Search Console shows which searches and pages bring visitors, and call and form tracking shows which visitors become enquiries. Seam Media builds and looks after websites for tradies; our tradie websites page explains how, and the South East Fencer case study shows a trade website's search visibility building over time.",
          "If your work is on the peninsula, a new website is only half the job. Our page on SEO on the Mornington Peninsula explains how we help local businesses show up in Google and on Maps once the site is live.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }] },
      ],
      sources: [googleSeoStarter, googleTitleLinks, googleHelpful, googleServiceArea],
      links: [{ title: "Websites for tradies", path: "/tradie-websites" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, fencerLink],
    },
  },
  {
    date: "2026-10-27",
    category: "NDIS & allied health",
    excerpt: "How mobile physios, OTs and other allied health providers should set up a Google Business Profile: service-area or hybrid, real service areas, practitioner profiles, hours and reviews.",
    guide: {
      title: "Google Business Profile for mobile physios and allied health providers",
      path: "/blog/google-business-profile-mobile-allied-health",
      description: "Google Business Profile for mobile physio, OT and allied health: service-area or hybrid setup, service areas, practitioner profiles, hours and reviews.",
      published: "2026-10-27", modified: "2026-10-27",
      intro: [
        "When a family member searches for a mobile physio or an OT who does home visits, Google often shows a map with a few local providers before any websites. Mobile providers can appear there too, but only if the Business Profile is set up the way Google expects for a business that travels to its clients. Get it wrong and the profile can be hard to find, show the wrong address or be suspended.",
        "This guide covers how mobile and part-mobile allied health providers should set up and look after their profile, using Google's own guidelines.",
      ],
      sections: [
        { title: "Decide whether you are service-area or hybrid", paragraphs: [
          "Google treats a business that visits or delivers to clients, but does not see them at its own address, as a service-area business. If that is you, Google says to remove your address from the profile and set a service area instead. That also keeps a home address off the map.",
          "If you also see clients at a clinic, you may be a hybrid business: you can show the clinic address and a service area. Google's guidelines say the location should be staffed by your team and able to receive clients during its stated hours, and that a business without permanent signage at its address should be listed as service-area instead. A virtual office or mail address is not eligible, and a co-working desk only qualifies if it has clear signage and is staffed and open to clients during business hours.",
        ], checklist: ["Home visits only: hide the address and set a service area.", "Clinic plus home visits: show the clinic, add a service area.", "No virtual offices or mailbox addresses."] },
        { title: "Set the service areas you really cover", paragraphs: [
          "Google lets you set up to 20 service areas, based on cities, postcodes or other areas. Its guidelines say the overall area should not usually extend farther than about two hours' driving time from where the business is based. Choose the suburbs and regions your clinicians actually travel to, and keep them consistent with the areas named on your website.",
          "Setting a service area does not guarantee you will show in every suburb listed. Distance still matters, so a provider based in one part of a city will usually appear more often nearby than at the far edge of its list. Listing areas you rarely visit tends to bring enquiries you have to turn away, which wastes time for families and support coordinators.",
          "Google notes that approved service area changes can take up to 48 hours to show, so change areas deliberately rather than every week.",
        ] },
        { title: "Choose a practice profile, practitioner profiles or both", paragraphs: [
          "Google says a service-area business should have one profile for its central office or location with a service area. For most mobile practices, that means one profile for the practice. Do not create extra profiles for each suburb you visit, as duplicates break Google's rules and can be removed.",
          "Google does allow individual practitioners to have their own profile when they are public-facing and can be contacted directly at the verified location during stated hours. A practitioner should not have several profiles for different specialties. If a solo practitioner is the only public-facing clinician of a branded practice, Google suggests sharing one profile named in the format brand: practitioner name. For a mobile team, one well-run practice profile is usually simpler and stronger than several thin ones.",
        ] },
        { title: "Get the name, categories, services and hours right", paragraphs: [
          "Use your business name as it appears on your signage, invoices and branding, with no added suburbs or keywords such as \"Mobile Physio Melbourne\". Pick the primary category that best describes the main service, such as Physiotherapist or Occupational therapist, and add secondary categories only for services you genuinely provide.",
          "List your services in plain language, including home visits, aged care visits, NDIS supports or telehealth if you offer them, and explain in the description who you see and where. Google's guidelines say businesses that operate only by appointment generally should not list opening hours, so check the current guidance against how you work before adding hours. If you add a booking or referral link, make sure it goes to a page that works on a phone.",
        ], checklist: ["Business name with no extra keywords.", "The most accurate primary category.", "Services, funding and visit types described clearly."] },
        { title: "Handle reviews within the rules", paragraphs: [
          "Reviews help with prominence, which Google lists alongside relevance and distance as a main factor in local results. Make asking for a review a routine step at the end of an episode of care, for every client or family, without offering anything in return. Google's review policy does not allow incentives such as discounts or free sessions, and does not allow businesses to selectively ask only happy clients for reviews.",
          "Reply politely and never confirm that the reviewer is a client or mention their treatment. Physiotherapists, occupational therapists and psychologists are registered with Ahpra, so the advertising guidelines on testimonials apply to how a practice uses reviews in its own advertising. Ahpra's guidance says practitioners are not responsible for reviews on platforms they do not control, but republishing reviews about clinical outcomes on your website or social media can breach the rules. Speech pathologists and exercise physiologists are not Ahpra-registered, but making careful, accurate claims is still the safe approach.",
        ] },
        { title: "Connect the profile to your website and measure it", paragraphs: [
          "Link the profile to a website page that confirms your service areas, visit types, funding options and how to refer, so a family or support coordinator who taps through finds the same information. The profile's performance screen shows calls, website clicks and direction requests; record new clients by source too, so you can see whether the profile brings the referrals you want.",
          "Google Business Profile management and weekly map-pack visibility scans are part of Seam Media's Growth and Complete Growth packages. Our allied health page explains how we look after Google profiles, websites and Google Ads for mobile physio, OT, speech and NDIS providers.",
        ] },
      ],
      sources: [googleServiceArea, googleProfileRules, googleLocal, googleReviewPolicy, ahpraGuidelines],
      links: [{ title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-10-28",
    category: "Trades",
    excerpt: "Marketing for landscapers: show finished projects, win the Google comparison, qualify enquiries before you drive out to quote, and plan for busy and quiet seasons.",
    guide: {
      title: "Marketing for landscapers: more of the projects you want to quote",
      path: "/blog/marketing-for-landscapers",
      description: "Marketing for landscapers in plain English: what to do first, SEO, Google Ads, project photos, quote forms, quiet seasons and tracking what pays.",
      published: "2026-10-28", modified: "2026-12-21",
      intro: [
        "Landscaping is sold on pictures. A homeowner planning a backyard makeover, new paving or a retaining wall wants to see work like theirs, done nearby, by someone who will turn up and answer the phone. The landscapers who win those jobs usually make it easy to see their work, easy to enquire and easy to trust.",
        "This guide covers practical marketing for landscaping businesses, from photos and Google to enquiry forms, seasonal planning and measurement.",
      ],
      sections: [
        { title: "Marketing for landscapers: the short answer", paragraphs: [
          "The marketing that works for most landscapers comes down to four things: a complete Google Business Profile with regular project photos and reviews, a website with a page for each type of job you want, a quote form that filters out poor fits, and Google Ads on your highest-value work once the first three are in place.",
          "Start with the profile and photos, because they cost time rather than money and every other channel relies on them. Add social media if you will keep posting finished jobs, and add ads when you have room in the calendar for more work.",
        ], checklist: ["First: Google profile, project photos and reviews.", "Next: a website page for each priority job, with a short quote form.", "Then: Google Ads on makeovers, paving or retaining walls.", "Always: record where each quote request came from."] },
        { title: "Decide which jobs you want more of", paragraphs: [
          "Landscaping covers very different work: full design and construct projects, paving and retaining walls, turf and garden makeovers, and ongoing maintenance. Each attracts different customers with different budgets. Before spending on marketing, decide which two or three types of job you want more of, and build your website, Google profile and any ads around those.",
          "If maintenance contracts keep the business steady and projects bring the margin, say both clearly, but give the projects the most space. A homepage that tries to be everything to everyone usually ends up telling nobody much.",
        ], checklist: ["Pick two or three priority job types.", "Give each one its own website page.", "Match your Google profile services to the same list."] },
        { title: "Make your project photos do the selling", paragraphs: [
          "Take good photos of every finished job, ideally with a before shot from the same angle. Group them by job type, with the suburb and a line about what was done, and link each service page to relevant projects. Ask the customer's permission before publishing photos of their property.",
          "Use the same photos on your Google Business Profile and social media. Real photos of your own work, crew and equipment build more trust than stock images of perfect gardens you did not build. Short videos walking through a finished project also work well on Instagram and Facebook.",
          "Write a few sentences with each project: what the customer wanted, any site challenges such as slope, drainage or access, the materials used and how long it took. That detail helps a homeowner picture their own job, answers questions before they ask them and gives Google more to understand about the work you do and where you do it.",
        ] },
        { title: "Win the comparison on Google", paragraphs: [
          "Choose the Google Business Profile category that best fits your main work, such as Landscaper or Landscape designer, and add secondary categories only for services you genuinely provide. If customers do not visit you, set up as a service-area business, hide your address and list the areas you actually travel to.",
          "Google says local results depend mainly on relevance, distance and prominence. Accurate services, regular photos and a steady flow of genuine reviews all help. Ask every customer for a review when the job is finished, and never offer a discount or extra work in return, as Google's policies do not allow incentives.",
          "On your website, give each priority job its own page with photos, what affects the price, typical timeframes and a clear way to enquire. Someone searching for retaining walls or paving in their suburb is more likely to find and trust a page about exactly that than a general services list.",
        ] },
        { title: "SEO for landscapers: what to work on", paragraphs: [
          "SEO for landscapers is the work that gets you shown on Google without paying for each click. It has two parts: the map results, which come from your Google Business Profile, and the ordinary results below them, which come from the pages on your website.",
          "For the ordinary results, build a page for each main job, such as paving, retaining walls or garden design, and use the words customers use rather than trade terms. Add a page for an area only where you have finished jobs to show and something specific to say, such as sloping blocks, sandy soil or tight side access. Copying one page and swapping the suburb name does not help customers, and Google's spam policies warn against it.",
          "Project photos help here too. Give each photo a short, plain description, put it on the matching job page and link that page from your homepage. Then use Search Console to see which searches bring people in, and improve the pages that are already being shown.",
        ], links: [{ title: "SEO for landscapers on the Mornington Peninsula", path: "/blog/seo-landscapers-mornington-peninsula" }, { title: "Google Ads for landscapers in Frankston", path: "/blog/google-ads-landscapers-frankston" }] },
        { title: "Qualify enquiries before you drive out", paragraphs: [
          "Measuring and quoting takes time, so your enquiry form should collect what you need to decide whether a job is a fit. Ask for the suburb, the type of work, a rough timeframe, a budget range and an option to upload a photo of the area. Keep it short: name, phone, suburb, job type and budget range are usually enough to start.",
          "A budget range on the form saves both sides time. It is easier to explain on the phone that a full makeover usually needs a bigger budget than to discover it on site after an hour's drive. Reply quickly, even if only to book a call, because many people contact two or three businesses at once.",
        ], checklist: ["Suburb, job type, timeframe and budget range.", "Optional photo upload.", "A stated reply time, and a test enquiry after every website change."] },
        { title: "Plan for busy and quiet seasons", paragraphs: [
          "If your enquiries are seasonal, plan for it. Use the quieter months to update your website, add finished projects to your portfolio and collect reviews, so you are ready when demand picks up. If you run ads, raise budgets ahead of your busy periods and pull back when you are booked out, rather than paying for enquiries you cannot take on.",
          "Maintenance work can smooth out the quieter months. If you offer it, give it its own page and ask project customers whether they would like ongoing care once their job is done.",
        ] },
        { title: "Follow up quotes and track what pays", paragraphs: [
          "Bigger landscaping jobs often take weeks to decide. A polite follow-up a few days after the quote, and again later, wins work that would otherwise drift to whoever called last. Keep a simple list of open quotes so none are forgotten.",
          "Record where each enquiry came from and which ones became jobs: Google Maps, search, ads, referrals or social media. Over a season this shows which channels bring the projects you want. Seam Media's landscaper marketing page explains how we run Google profiles, websites and Google Ads for landscaping businesses, and our tradie marketing page covers the wider approach.",
          "Landscaping around Mornington, Mount Martha or further down the peninsula? Our page on SEO on the Mornington Peninsula covers how we help local businesses get found there.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }] },
      ],
      faqs: [
        { q: "What is the best way to market a landscaping business?", a: "Start with a complete Google Business Profile, good photos of finished jobs and a steady flow of genuine reviews. Then give each job you want more of its own website page, and add Google Ads when you have room for more work." },
        { q: "Should landscapers use SEO or Google Ads?", a: "They do different jobs. Google Ads can bring enquiries soon after it is set up, but you pay for each click. SEO takes longer to build and keeps working between campaigns. Many landscapers use ads for their biggest jobs while their profile and website pages improve." },
        { q: "Is social media worth it for landscapers?", a: "It can be, because landscaping is visual. Before and after photos and short walk-through videos give people a reason to remember you. Treat it as support for your Google profile and website, which is where people look when they are ready to ask for a quote." },
      ],
      sources: [googleLocal, googleServiceArea, googleProfileRules, googleReviewPolicy, googleSpam],
      links: [{ title: "Marketing for landscapers", path: "/landscaper-marketing" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, fencerLink],
    },
  },
  {
    date: "2026-10-29",
    category: "NDIS & allied health",
    excerpt: "Ahpra's advertising guidelines in plain English for allied health practices: who they cover, the five rules, testimonials and reviews, offers, penalties and a practical checklist.",
    guide: {
      title: "Ahpra advertising guidelines: a plain-English guide for allied health practices",
      path: "/blog/ahpra-advertising-rules-allied-health",
      description: "Ahpra advertising guidelines in plain English for physio, OT and psychology practices: who they cover, testimonials, offers, penalties and a checklist.",
      published: "2026-10-29", modified: "2026-10-29",
      intro: [
        "If your practice offers physiotherapy, occupational therapy, psychology or another registered health profession, every ad, web page and social post that promotes those services has to meet the advertising rules in the National Law. Ahpra and the National Boards publish guidelines explaining those rules. They are not long, but they catch out many practices, usually through testimonials and claims about results.",
        "This guide summarises the rules in plain English and turns them into a checklist. It is not legal advice; Ahpra says it cannot approve advertising and recommends advertisers get their own advice, such as from a legal adviser or indemnity insurer.",
      ],
      sections: [
        { title: "Check whether the rules apply to you", paragraphs: [
          "The guidelines apply to anyone advertising a regulated health service, not just registered practitioners. That includes practice owners who are not clinicians and companies that own clinics. A regulated health service is one provided by a profession regulated by one of the 15 National Boards, which include occupational therapy, physiotherapy, psychology, podiatry, chiropractic, osteopathy, optometry, nursing and midwifery, and medicine.",
          "Some allied health professions are not regulated under the National Law. Speech pathology, exercise physiology and dietetics are self-regulated through their professional bodies, which are members of the National Alliance of Self Regulating Health Professions. If your practice offers both kinds of service, the Ahpra rules apply to how you advertise the regulated ones, and general consumer law on misleading claims applies to everything.",
        ] },
        { title: "Know the five core rules", paragraphs: [
          "Under the National Law, advertising for a regulated health service must not be false, misleading or deceptive, or likely to be. It must not offer a gift, discount or other inducement unless the terms and conditions of the offer are also stated. It must not use testimonials or purported testimonials about the service or business. It must not create an unreasonable expectation of beneficial treatment. And it must not directly or indirectly encourage the indiscriminate or unnecessary use of regulated health services.",
          "The guidelines also say claims about how well a treatment works need acceptable evidence, and that listing conditions a treatment can help with, without qualification, can be misleading. Titles matter too: using a protected title, or suggesting registration, specialist registration or qualifications someone does not hold, is an offence.",
        ], checklist: ["No false or misleading claims.", "Terms stated with any gift, discount or offer.", "No testimonials, no unreasonable expectations, no encouraging unnecessary use."] },
        { title: "Understand testimonials and reviews", paragraphs: [
          "The guidelines treat a testimonial as a recommendation or positive statement about the clinical aspects of a service used in advertising. A clinical aspect is a symptom or reason for seeking treatment, a diagnosis or treatment, or an outcome. Comments about customer service or communication style that do not mention clinical aspects are not treated as testimonials.",
          "Who is responsible depends on control. If you control a website or business social media page, you are responsible for reviews that appear or are republished there, which may mean turning off review features you cannot moderate. Ahpra says you are not responsible for removing reviews on platforms you do not control, such as Google reviews, but you should take care when engaging with them, as that may count as using a testimonial. Never quote patient success stories in ads, on your website or in social posts.",
        ] },
        { title: "Know the penalties", paragraphs: [
          "Breaching the advertising requirements is a criminal offence. Ahpra's advertising guidelines page says the maximum penalty per offence rose in 2022 to $60,000 for an individual and $120,000 for a body corporate, and that since July 2024 these higher penalties apply in all jurisdictions, including Western Australia. Registered practitioners can also face disciplinary action.",
          "Ahpra says it is a risk-based regulator that only takes regulatory action where there is a risk to the public, and it publishes an advertising compliance and enforcement strategy. That is not a reason to be casual: fixing a non-compliant website, ads and social posts after a complaint takes far more time than getting them right first.",
        ] },
        { title: "Run a checklist over every channel", paragraphs: [
          "Apply the same checks to your website, Google Business Profile, social media, Google Ads, flyers and emails. Ads and social posts are where problems usually creep in, because they are written quickly and aim to persuade.",
        ], checklist: [
          "Website: no patient stories or quotes about results; service pages describe what you do, not guaranteed outcomes.",
          "Offers: any discounted first appointment or free assessment states its terms clearly.",
          "Titles: only titles each clinician is entitled to use; no implied specialist status.",
          "Social media: review features you cannot moderate turned off; no shared posts praising clinical results.",
          "Google Ads: no testimonials or outcome promises in ad text; claims match the landing page.",
          "Before and after images: avoid them where they imply a typical or guaranteed result.",
        ] },
        { title: "Remember Google's health ad rules too", paragraphs: [
          "Google has its own healthcare and medicines advertising policy, and its personalised advertising policy restricts targeting people based on health. In practice, that means no remarketing lists built from health information and no uploading patient lists to ad platforms. Some health-related ads may also have limited reach, so check the status of your ads after changes.",
          "Seam Media manages Google Ads for NDIS and allied health providers with these rules built in from the start. Our allied health page explains how we work, and the packages page sets out what each package includes.",
        ] },
      ],
      sources: [ahpraGuidelines, ahpraAdvertising, ahpraBoards, nasrhpMembers, googleHealthAds, googlePersonalisedAds],
      links: [{ title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-10-30",
    category: "Trades",
    excerpt: "SEO for tradies, explained simply: how trade searches work, the Google profile, service and area pages, technical basics, reviews and local links, and how long results take.",
    guide: {
      title: "SEO for tradies: how to show up when locals search for your trade",
      // 27 Dec 2026 (seo-loop-seam): search title leads with "local seo for tradies"; short answer and FAQs added.
      seoTitle: "Local SEO for Tradies: a plain-English guide",
      path: "/blog/seo-for-tradies",
      description: "Local SEO for tradies in plain English: Google Maps, your Business Profile, job and area pages, reviews, local links, costs and realistic timeframes.",
      published: "2026-10-30", modified: "2026-12-27",
      intro: [
        "SEO for a trade business is not about tricking Google. It is about making it obvious to Google, and to the customer, which jobs you do, where you do them and why you are a safe choice. Most of the work is practical, and most of it also makes your website better at turning visitors into calls.",
        "This guide explains how local trade searches work and what to do, in order of impact, to show up more often for the jobs you want.",
      ],
      sections: [
        { title: "Local SEO for tradies: the short answer", paragraphs: [
          "Local SEO for tradies means showing up on Google Maps and in the normal results when someone nearby searches for your trade or a specific job. Three things do most of the work: a complete Google Business Profile with regular genuine reviews, a website page for each job you want more of, and honest information about the areas you cover.",
          "If you only have an hour this week, start with your profile. Check the category, services, service areas and phone number, add recent job photos and ask your last few customers for a review. Then build or improve the page for your most valuable job. The sections below explain each step, and our tradie SEO page covers what we do if you would rather hand it over.",
        ], checklist: ["Google Business Profile complete and accurate.", "A page for each job you want more of.", "Reviews requested after every job."], links: [{ title: "SEO for tradies: what we do", path: "/tradie-seo" }] },
        { title: "Know the two places you can appear", paragraphs: [
          "Search for a trade in your area and Google usually shows a map with a few businesses, then the ordinary website results. The map results come from Google Business Profiles; the results below come from websites. A good trade SEO plan works on both, because many customers call straight from the map and many others click through to compare websites.",
          "Google says local results are based mainly on relevance, distance and prominence. You cannot change where a customer is searching from, but you can make your profile and website clearly relevant to the job and build prominence through reviews, mentions and a well-known local presence.",
        ] },
        { title: "Start with your Google Business Profile", paragraphs: [
          "Set up as a service-area business if customers do not come to you, hide your address and list the areas you really cover. Choose the primary category that matches your main trade, add your services in the words customers use and upload real photos of your work. Keep the business name exactly as it appears on your van and invoices; adding keywords or suburbs to it breaks Google's guidelines.",
          "Ask every customer for a review, ideally by text the day the job is done, and reply to reviews politely. Do not offer discounts or anything else in return, or ask only the customers you expect to be happy, as Google's policies do not allow either.",
        ], checklist: ["Service-area setup with real areas.", "Accurate primary category and services.", "A steady flow of genuine reviews."] },
        { title: "Build a page for each job worth ranking for", paragraphs: [
          "Google ranks pages, not businesses. If you want to show up for switchboard upgrades, blocked drains or colorbond fencing, you need a page about that job: what it involves, common problems, what affects the price, how quickly you can attend and photos of jobs you have done. Give each page a clear title and one main heading that says what it is about.",
          "Google's guidance is to write content for people, not search engines. A page that genuinely answers a customer's questions about a job is what tends to rank, and it is also what convinces the customer to call.",
          "Link each service page from your menu or homepage, and link related pages to each other, such as a hot water repairs page linking to hot water replacement. Internal links help Google find and understand your pages, and they help a customer who lands on the wrong page get to the right one quickly.",
        ] },
        { title: "Cover your areas with real local detail", paragraphs: [
          "Area pages can help you appear for searches in the suburbs and regions you cover, but only if each page is genuinely useful. Mention the jobs you commonly do there, local conditions, and projects completed nearby. Dozens of copies of the same page with the suburb name swapped do little and can look like spam.",
          "Keep the areas on your website consistent with your Google Business Profile service areas, and link area pages to the relevant service pages and back.",
          "Start with the areas where you most want work and where you can genuinely show local projects. A handful of strong area pages, each with real photos and jobs from that area, is a better starting point than a long list you cannot keep up to date. Add more only when you have something specific to say about each place.",
        ] },
        { title: "Fix the technical basics and earn local mentions", paragraphs: [
          "Your site should load quickly on a phone, work on mobile without anything covering the content and have important pages linked from the menu or homepage. Set up Google Search Console so you can see which searches and pages bring visitors and whether Google has found your pages.",
          "Prominence also comes from being mentioned elsewhere. Local suppliers you buy from, builders you work with, industry associations, sponsorships of local clubs and genuine local directories can all mention or link to your business. Aim for a handful of real, relevant mentions rather than buying bulk links, which Google treats as spam.",
        ], checklist: ["Fast, mobile-friendly pages.", "Search Console set up and checked monthly.", "Real local mentions, never bought links."] },
        { title: "Be patient and measure calls", paragraphs: [
          "SEO builds over months, not days. The South East Fencer case study shows a trade website going from about 3 clicks a day from Google in August 2025 to more than 20 a day by mid-2026, with normal ups and downs along the way. Results vary by trade, area and competition, so judge progress over several months.",
          "Measure the outcome that matters: calls and quote requests from search and Maps, not just rankings. Seam Media's tradie SEO page explains how we approach local SEO for trade businesses, our pages on SEO in Dandenong and SEO in Frankston show how that works in those areas, and the case study shows what that visibility looked like for one of them.",
        ] },
      ],
      faqs: [
        { q: "What is local SEO for tradies?", a: "It is the work that helps a trade business appear when people nearby search for its services, both on Google Maps and in the normal website results. It covers your Google Business Profile, reviews, pages for each job and area, and the technical basics of your website." },
        { q: "How long does SEO take for a tradie?", a: "Profile improvements often show within a few weeks once the profile is complete and reviews are coming in. New job and area pages usually take a few months to rank well. It depends on your trade, area and competition, and nobody can guarantee a position on Google." },
        { q: "How much does local SEO for tradies cost?", a: "At Seam Media, full local SEO with tracked search terms, Google Business Profile management and weekly map-pack scans is part of the Growth package, from $235 a week plus GST. The $99 a week plus GST Smart Website includes basic local SEO only." },
        { q: "Can I do SEO for my trade business myself?", a: "Yes, much of it. You can complete your Google Business Profile, ask customers for reviews, add job photos and write a clear page for each main job. Paying someone makes more sense when you don't have the time to keep it going or the website needs technical work." },
      ],
      sources: [googleLocal, googleSeoStarter, googleHelpful, googleProfileRules, googleReviewPolicy],
      links: [{ title: "SEO for tradies", path: "/tradie-seo" }, { title: "How much SEO costs in Australia", path: "/blog/local-seo-cost-australia" }, { title: "SEO for plumbers", path: "/blog/seo-for-plumbers" }, { title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, fencerLink],
    },
  },
  {
    date: "2026-10-31",
    category: "NDIS & allied health",
    excerpt: "Marketing for speech pathologists: pages built around what families and adults are dealing with, honest waitlists, easy referrals, a strong Google profile and careful claims.",
    guide: {
      title: "Marketing for speech pathologists: reaching families, adults and referrers",
      path: "/blog/marketing-for-speech-pathologists",
      description: "Marketing for speech pathology practices: service pages, honest waitlists, referrers, Google Business Profile, careful claims and tracked Google Ads.",
      published: "2026-10-31", modified: "2026-10-31",
      intro: [
        "Most people who contact a speech pathologist are worried about someone: a parent whose toddler is not talking yet, an adult child whose parent has had a stroke, or a teacher who has noticed a student struggling. They want to know quickly whether you can help with that problem, whether you can see them soon and how to get started.",
        "This guide covers practical marketing for speech pathology practices, from website pages and waitlists to referrers, Google and the rules that shape how you advertise.",
      ],
      sections: [
        { title: "Know which rules apply to you", paragraphs: [
          "Speech pathologists are not registered with Ahpra. Speech pathology is a self-regulated profession, and Speech Pathology Australia, the peak body, is a member of the National Alliance of Self Regulating Health Professions. That means the National Law's advertising rules do not apply to speech pathology services on their own, but consumer law on false or misleading claims still does.",
          "If your practice also offers registered services, such as occupational therapy, physiotherapy or psychology, Ahpra's advertising guidelines apply to how you promote those. Many practices find it simplest to follow the same careful approach across everything: no promised outcomes, no patient success stories in ads and clear terms on any offer.",
        ] },
        { title: "Build pages around what people are dealing with", paragraphs: [
          "Families and adults search for the problem, not the clinical term. Give your main areas their own pages, such as late talking and speech delay, stuttering, literacy support, feeding, or communication and swallowing after a stroke, depending on what you offer. On each page, explain who it suits, what a first appointment involves, who should come along and what happens next.",
          "Say clearly whether you see children, adults or both, whether you work in a clinic, at home, at school or kindergarten, or by telehealth, and which areas you cover.",
          "Write in plain language that a worried parent can follow, and explain clinical terms when you use them. Describe what you do and how you work rather than promising results, such as a set number of sessions to fix a problem. Real photos of your clinic and therapy rooms help families picture the first visit, which matters a lot for young children.",
        ], checklist: ["A page for each main area of practice.", "Who you see, where and how.", "What the first appointment involves."] },
        { title: "Be honest about waitlists and funding", paragraphs: [
          "Waitlists are a common frustration for families. If you have one, say roughly how long it is and keep it up to date. Families and referrers appreciate a clear answer, even when it is not the answer they hoped for, and it saves your admin team from repeating it on the phone.",
          "Explain how fees and funding work with you, such as private fees, NDIS funding arrangements you accept, health fund rebates or Medicare referrals where they apply, and what paperwork you need. Keep it accurate and current; this is one of the first things families and support coordinators check.",
        ] },
        { title: "Make referring easy", paragraphs: [
          "GPs, paediatricians, maternal and child health nurses, teachers, early childhood educators and support coordinators can all send families your way. Give them a simple referral form, a named contact and a quick acknowledgement. Tell them what information helps, such as reports or plan details, and how soon you can usually see new clients.",
          "Make sure the form works and that referrals, which often contain personal and health information, go to a secure inbox only the right people can access.",
          "Keep referrers informed in the way the client or family agrees, such as a short note after the assessment. Referrers send more clients to practices that communicate clearly and do what they say, and a quick update costs very little time.",
        ] },
        { title: "Get found on Google", paragraphs: [
          "Set up your Google Business Profile with the most accurate primary category, your services and real photos of your clinic and team. If you visit clients rather than seeing them at your address, set up as a service-area business and list the areas you actually travel to. Google says local results depend mainly on relevance, distance and prominence, so accurate details and genuine reviews both help.",
          "Reply to reviews politely without confirming that the reviewer is a client or mentioning their therapy, and never offer anything in return for a review.",
          "Keep your website and profile consistent: the same name, phone number, services and areas. Link the profile to a page that explains how to get started, so a parent who taps through from Google Maps can see the next step without hunting for it.",
        ] },
        { title: "Advertise carefully and measure enquiries", paragraphs: [
          "Google Ads can put you in front of families searching for help in your area right now. Build campaigns around the services you have capacity for, count real calls and completed enquiry forms as conversions and keep health information out of tracking. Google's personalised advertising policy restricts targeting people based on health, so do not upload client lists or build remarketing audiences from health information.",
          "Record where each new client came from, so you know which channels bring the clients you can help. Seam Media's allied health page explains how we run Google Ads, websites and Google profiles for speech, OT, physio and NDIS providers.",
        ] },
      ],
      sources: [ahpraBoards, nasrhpMembers, speechPathologyAustralia, googleLocal, googlePersonalisedAds],
      links: [{ title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-01",
    category: "Trades",
    excerpt: "Google Ads for electricians: separate campaigns for emergency and planned work, the right match types and negatives, location and schedule settings, and tracking real calls.",
    guide: {
      title: "Google Ads for electricians: campaigns built around the jobs you want",
      path: "/blog/google-ads-for-electricians",
      description: "Google Ads for electricians: campaigns by job type, match types, negative keywords, location and schedule settings, landing pages and call tracking.",
      published: "2026-11-01", modified: "2026-11-01",
      intro: [
        "Google Ads can put an electrician at the top of the page the moment someone searches for an urgent call-out or a switchboard upgrade. It can also burn through a budget on apprentices looking for work and people trying to fix a light fitting themselves. The difference is in how the account is set up.",
        "This guide walks through a practical setup for an electrical business, using Google's own guidance on keywords, targeting and conversion tracking.",
      ],
      sections: [
        { title: "Split campaigns by type of job", paragraphs: [
          "Emergency call-outs, switchboard upgrades, rewires and EV charger installs are different searches from different customers, with different value to your business. Put urgent work and planned work in separate campaigns or ad groups so you can set budgets, bids, ad text and schedules for each. An emergency campaign might run whenever you can answer the phone, while a switchboard campaign can focus on the hours people plan home projects.",
          "Write ads that match each job. Someone searching for an emergency electrician wants to know how quickly you can come; someone looking at EV chargers wants to know you install and certify them properly.",
        ], checklist: ["Separate campaigns or ad groups for urgent and planned work.", "Budgets set by the value of each job type.", "Ad text written for each job."] },
        { title: "Choose match types and keywords deliberately", paragraphs: [
          "Google says broad match is the default and reaches the widest range of related searches, and that it should be used with Smart Bidding. Phrase and exact match give more control and reach fewer searches. Many electrical accounts start with phrase and exact match on their main jobs and areas, then widen once tracking shows which searches bring real enquiries.",
          "Use keywords built around the job and the place, such as switchboard upgrade plus your main suburbs, rather than single words like electrician on their own, which attract a wide mix of searches.",
        ] },
        { title: "Block the searches you do not want", paragraphs: [
          "Negative keywords stop ads showing on searches that will never become paid work. Common examples for electricians are searches about jobs, apprenticeships, courses, wages, licences, wholesalers, parts and DIY how-to questions. Google notes that negative keywords do not match close variants, so add singular, plural and similar forms where needed. An account-level negative list can apply your core exclusions across every search campaign.",
          "Check the search terms report every week at first, then regularly once the account settles. It shows the actual searches that triggered your ads, which is where most wasted spend is found.",
          "Do not over-block. Words such as cost or price often appear in searches from customers comparing quotes for real work, so review them in context before excluding them. The aim is to remove searches that will never become jobs, not to shrink the account until it barely spends.",
        ], checklist: ["Jobs, apprenticeships, courses and wages.", "Wholesale, parts and DIY searches.", "Search terms reviewed weekly at first."] },
        { title: "Target the right places and times", paragraphs: [
          "Google lets you target people by physical location, by locations they have shown interest in, or both. For a local electrician, targeting people in or regularly in your service area usually avoids paying for searches from people far away who are simply reading about your suburb. Keep the targeted area to where you are happy to travel.",
          "By default, campaigns can show ads all day. Use the ad schedule to run ads when someone can answer or quickly return calls, and pull back when you cannot. Paying for a call nobody answers is one of the most common and avoidable wastes in trade accounts.",
        ] },
        { title: "Send clicks to the right page", paragraphs: [
          "Each campaign should land on a page about that job, not the homepage. A switchboard ad should lead to a switchboard page with what the job involves, photos of your work, licence details and a clear call button and short quote form. If the page and the ad say different things, people leave and you pay for the click anyway.",
          "For urgent work, the page should load quickly on a phone and put the phone number at the top, with a line on how fast you can usually attend and your service area. For planned work such as EV chargers or rewires, add more detail: what the customer needs to know before booking, what affects the price and examples of similar jobs you have completed.",
        ] },
        { title: "Track real calls and forms", paragraphs: [
          "Count calls from ads and completed quote forms as conversions. Google Ads can measure calls from ads and lets you set a minimum call length before a call counts. Clicks on a phone number are a weaker signal and should not be your main conversion. Smart Bidding learns from whatever you count, so counting the wrong thing teaches it to find the wrong people.",
          "Then compare cost per enquiry by job type and shift budget toward the work that pays best. Seam Media's electrician marketing page explains how we run Google Ads for electrical businesses, including our enquiry guarantee for new Google Ads clients, with the full terms on that page.",
        ] },
      ],
      sources: [googleMatchTypes, googleNegatives, googleSearchTerms, googleLocationTargeting, googleAdSchedule, googleCalls],
      links: [{ title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2026-11-02",
    category: "NDIS & allied health",
    excerpt: "NDIS Google Ads keywords: build keywords around supports and areas, block participant admin and job searches, review search terms and stay inside Google's health ad rules.",
    guide: {
      title: "NDIS Google Ads keywords: what to target and what to block",
      path: "/blog/ndis-google-ads-keywords-negatives",
      description: "NDIS Google Ads keywords: target supports and service areas, block portal, login and job searches, review search terms and follow health ad rules.",
      published: "2026-11-02", modified: "2026-11-02",
      intro: [
        "Many NDIS providers try Google Ads and find the budget goes quickly while enquiries stay flat. A common reason is the search terms. Searches containing NDIS include participants looking for providers, but also people trying to log in to the portal, check a payment, find a job or study a course. Without careful keywords and negatives, ads end up paying for all of them.",
        "This guide explains how to choose keywords that bring participant and referrer enquiries, and how to block the searches that never will.",
      ],
      sections: [
        { title: "Build keywords around supports and places", paragraphs: [
          "Start with the supports you have capacity for and the areas you cover. Searches that combine a support with a place or with NDIS, such as an NDIS occupational therapist in a named suburb, or mobile physio NDIS, usually show stronger intent than broad terms like NDIS provider or disability services on their own.",
          "Group keywords by support type so each ad group has ads and a landing page about that support. If you offer supports to children and adults, consider separate groups, since families and adults often search differently.",
          "Support coordinators and plan managers search too, often with more specific terms, such as a support type with the area and current availability. Make sure your landing pages answer their questions as well as participants' questions: capacity, areas covered, funding arrangements you accept and how to make a referral.",
        ], checklist: ["One ad group per support type.", "Support plus suburb, region or NDIS.", "Only supports you currently have capacity for."] },
        { title: "Use match types with care", paragraphs: [
          "Google says broad match is the default match type and can show ads on searches related to your keyword, including ones that do not contain its exact words, and that it should be used with Smart Bidding. That can work once tracking is reliable, but in NDIS accounts it can also pull in many admin and information searches. Phrase and exact match give more control while you learn which searches bring enquiries.",
        ] },
        { title: "Block admin, job and study searches", paragraphs: [
          "Negative keywords stop ads showing on searches you do not want. In NDIS accounts the usual candidates are searches about logging in or using the portal, myGov, contacting the agency, payments and claims, provider registration, worker screening checks, jobs and careers, courses and training, and free resources. Review each one against your own search terms before adding it, since some words can appear in genuine searches too.",
          "Google notes that negative keywords do not automatically cover close variants, so add plurals and common alternatives. An account-level negative list is a simple way to keep the core exclusions across every search campaign.",
        ], checklist: ["Portal, login, myGov and payment searches.", "Jobs, careers, courses and worker screening.", "Provider registration and pricing research."] },
        { title: "Read the search terms report every week", paragraphs: [
          "The search terms report shows the actual searches that triggered your ads. In the first months, read it weekly and sort searches into three groups: good searches to add as keywords, searches to block and unclear searches to watch. Google omits some low-volume searches for privacy, so the report will not show everything, but it shows enough to find most wasted spend.",
          "Look at searches that brought calls and forms too, not just the poor ones. They often reveal how participants and coordinators describe a support, which helps with ad text and landing pages.",
          "Keep a simple record of what you blocked and when. If enquiries drop after a round of changes, you can see what changed and undo it, rather than guessing. This also helps anyone else who works on the account understand why each negative is there.",
        ] },
        { title: "Stay inside Google's health ad rules", paragraphs: [
          "Google's personalised advertising policy restricts targeting people based on health, so remarketing lists built from health information and uploads of participant lists are not allowed. Google also has a healthcare and medicines advertising policy that can limit some health-related ads, so check ad and keyword status after changes.",
          "If your team includes Ahpra-registered practitioners, such as occupational therapists, physiotherapists or psychologists, Ahpra's advertising guidelines also apply to your ad text: no testimonials, no promised outcomes and clear terms on any offer.",
          "Write ad text in the same plain, respectful language you would use on the phone. Say which supports you offer, the areas you cover and whether you have current capacity, and send each ad to a page about that support rather than the homepage.",
        ] },
        { title: "Measure enquiries, then tune keywords", paragraphs: [
          "Keyword decisions are only as good as your tracking. Count calls from ads with a minimum call length and completed enquiry or referral forms, not taps on a phone number. In one allied health account Seam Media audited, taps made up 97% of the reported conversions, so the ads were optimising for the wrong result.",
          "Once tracking is right, compare cost per enquiry by ad group and move budget to the supports and areas that bring participants you can help. Seam Media's allied health page explains how we run Google Ads for NDIS and allied health providers, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ] },
      ],
      sources: [googleNegatives, googleMatchTypes, googleSearchTerms, googlePersonalisedAds, googleHealthAds, googleCalls],
      links: [{ title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }],
    },
  },
  {
    date: "2026-11-03",
    category: "Trades",
    excerpt: "What a plumber's website needs to win calls from Frankston, Seaford, Carrum Downs and Langwarrin: urgent jobs up front, real service areas, fast contact and proof.",
    guide: {
      title: "Website for plumbers in Frankston: what turns local searches into calls",
      path: "/blog/website-for-plumbers-frankston",
      description: "A website for plumbers in Frankston: urgent jobs up front, honest service areas, tap-to-call contact, local proof and tracking that counts real calls.",
      published: "2026-11-03", modified: "2026-11-03",
      intro: [
        "When a hot water system fails in Frankston South or a drain backs up in Carrum Downs, the homeowner reaches for their phone, searches, and calls one of the first plumbers who looks local and available. Your website has a few seconds to show that you do that job, that you cover their street and that someone will pick up.",
        "This guide covers what a plumbing website for the Frankston area needs, in the order it matters, and how to check it is bringing in calls rather than just visits.",
      ],
      sections: [
        { title: "Put urgent jobs at the top", paragraphs: [
          "Most plumbing searches are about a problem happening now: blocked drains, burst pipes, leaking taps, no hot water. The top of your homepage should name those jobs in plain words and show your phone number, so a visitor on a phone can call without scrolling. A line on when you work, such as weekends or after hours if you genuinely offer them, answers the next question before it is asked.",
          "Planned work, such as hot water replacements, bathroom rough-ins or gas fitting, can sit lower on the page and on its own pages. Those customers compare more carefully and want detail.",
        ], checklist: ["Urgent jobs named in the first screen on mobile.", "Tap-to-call number visible without scrolling.", "Honest hours, including after-hours only if you offer it."] },
        { title: "Give each main job its own page", paragraphs: [
          "One services page listing every job in a paragraph rarely ranks for any of them. A page each for your main jobs lets you explain what is involved, what affects the cost and how quickly you can usually attend. That is what makes a page useful to the customer and worth showing in Google.",
          "Write the pages the way you answer the phone. Someone with a leaking hot water unit wants to know whether it can be repaired or must be replaced, and roughly how long they will be without hot water.",
        ] },
        { title: "Be clear about the Frankston suburbs you cover", paragraphs: [
          "Frankston plumbers usually work across a cluster of suburbs: Frankston, Frankston South, Seaford, Carrum Downs, Langwarrin, Skye and often down to Mount Eliza or across to Carrum. List the areas you actually cover on your homepage and contact page, and say where the edges are. That honesty builds trust, and it saves you calls from places you will not travel to.",
          "Avoid a stack of near-identical suburb pages with only the name swapped. A smaller number of area pages with genuinely local detail, such as the jobs you often do there, is more useful. Keep the areas on your site matching the service areas on your Google Business Profile, which Google lets service-area businesses set instead of showing a street address.",
        ], checklist: ["Real service areas named, with travel limits.", "Website and Business Profile areas match.", "No copy-and-paste suburb pages."] },
        { title: "Show proof a local can check", paragraphs: [
          "Photos of your own work, your licence or registration details, genuine Google reviews and a few short job examples do more than claims like \"Frankston's best plumber\". A job description such as a burst pipe under a slab in Langwarrin, what you found and how you fixed it, tells a homeowner far more than a list of adjectives.",
          "Use customers' photos and names only with their permission, and keep every claim one you can back up.",
          "Reviews deserve a system rather than a burst of effort. Ask every customer the same way after the job, ideally with a text containing your review link. Google lets you create a link or QR code that takes customers straight to your review form. Reply to every review, including the occasional bad one, calmly and with a fix where there is one.",
        ] },
        { title: "Make it fast and easy on a phone", paragraphs: [
          "Most of these visits happen on a phone, sometimes standing in a wet laundry. Pages should load quickly, buttons should be big enough to tap, and the quote form should ask only for name, phone, suburb and a line about the job. Tell people when you will call back, then do it.",
          "Each page also needs a clear title and one main heading that matches the job. Google says it rewards content made to help people, so write for the customer with the problem rather than stuffing in suburb names.",
        ], checklist: ["Four or five form fields at most.", "A stated call-back time.", "Clear titles and headings for every service page."] },
        { title: "Track calls, not just visits", paragraphs: [
          "A website is working when it brings jobs. Count calls from the site and completed forms, send yourself a test enquiry every few months, and check Search Console monthly to see which searches and pages bring visitors. If you run Google Ads, count calls of a reasonable length and completed forms as conversions, not taps on the number.",
          "Seam Media is based on the Mornington Peninsula and builds websites for plumbers around Frankston. Our web design in Frankston page shows how we approach local business sites, our page on SEO in Frankston covers getting the site found in Frankston searches and on Google Maps once it is live, and our plumber marketing page covers how a website fits with Google Maps and Google Ads. If you want the website, ads and social content planned together, start with our page on digital marketing in Frankston. The South East Fencer case study shows how a local trade site's search visibility can build over time.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }] },
      ],
      sources: [googleHelpful, googleServiceArea, googleLocal, googleTitleLinks],
      links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }, { title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }, { title: "SEO for plumbers", path: "/blog/seo-for-plumbers" }, { title: "Websites for tradies", path: "/tradie-websites" }, fencerLink],
    },
  },
  {
    date: "2026-11-04",
    category: "NDIS & allied health",
    excerpt: "Allied health marketing in Frankston: a complete Business Profile, a website that answers clients and referrers, Ahpra-safe wording and tracking real enquiries.",
    guide: {
      title: "Allied health marketing in Frankston: getting found by local clients and referrers",
      path: "/blog/allied-health-marketing-frankston",
      description: "Allied health marketing in Frankston: Business Profile set-up, pages for each service, referrer-friendly details, Ahpra-safe wording and enquiry tracking.",
      published: "2026-11-04", modified: "2026-11-04",
      intro: [
        "Allied health providers around Frankston, whether a clinic near the hospital precinct or a mobile OT covering Seaford to Langwarrin, are found in two main ways: people searching Google for a service nearby, and referrers such as GPs, support coordinators and schools passing on a name. Good marketing makes both paths easy.",
        "This guide sets out the practical steps, and the advertising rules that apply to registered health professions.",
      ],
      sections: [
        { title: "Get your Google Business Profile right", paragraphs: [
          "When someone searches for a physio, OT or psychologist in Frankston, the map results usually appear first. Google says local results depend mainly on relevance, distance and prominence. A complete profile with the right primary category, your services, hours and photos helps with relevance; genuine reviews help with prominence.",
          "If you see clients at a clinic, show the address. If you are a mobile provider, Google lets service-area businesses hide their address and list the areas they serve. Do not list a home address as a clinic, and do not add keywords or suburbs to your business name, which breaks Google's guidelines.",
        ], checklist: ["Correct primary category for your profession.", "Clinic address shown, or service areas set if mobile.", "Business name exactly as you trade."] },
        { title: "Write a page for each service", paragraphs: [
          "A page each for your main services, such as paediatric OT, NDIS physiotherapy or home visits for older clients, helps people and Google understand what you do. Each page should say who it is for, what a first appointment involves, where you see people and how funding or rebates work with you.",
          "Plain language matters. Families and older clients often search in everyday words, such as help for a child's handwriting or rehab after a knee replacement, rather than clinical terms.",
          "Add a short page about each practitioner with their qualifications and areas of interest, written factually. People choosing a health provider want to know who they will see, and referrers want to match a client to the right person. Keep the details current when staff change.",
        ], links: [{ title: "Website design in Frankston", path: "/frankston/web-design" }] },
        { title: "Make referrers' lives easy", paragraphs: [
          "Support coordinators, plan managers, GPs and schools want quick answers: do you have capacity, which areas do you cover, which funding do you accept, and how do they refer? Put those answers on a referrals page with a simple form or email address, and keep your capacity information current. A stale waitlist note costs referrals.",
          "If you are an NDIS provider, say whether you are registered and which plan types you can work with, so coordinators can check before they call.",
        ], checklist: ["A referrals page with a short form.", "Current capacity and waitlist information.", "Funding and plan types you accept, stated plainly."] },
        { title: "Follow the health advertising rules", paragraphs: [
          "Physiotherapists, occupational therapists and psychologists are registered through Ahpra, and Ahpra's advertising guidelines apply to their websites, profiles and ads. In short: no testimonials about clinical care, no misleading claims, no creating an unreasonable expectation of benefit, and clear terms on any offer. Speech pathologists and exercise physiologists are not Ahpra-registered, but honest, careful claims still protect your reputation.",
          "Google also restricts personalised advertising based on health, so remarketing to people based on health information is not allowed. Plan your ads around search, where people are already looking for help.",
        ] },
        { title: "Build local prominence steadily", paragraphs: [
          "Ask satisfied clients for a Google review where your profession's rules allow it, and reply politely without confirming anyone is a client. Keep your name, address and phone number consistent wherever you are listed. Over months, a steady flow of reviews and accurate listings does more than a burst of activity.",
          "Local relationships matter as much as online ones in Frankston. A short, factual introduction to GP clinics, schools and support coordination businesses you already work near, with what you offer and current capacity, often brings steadier referrals than any ad. Follow up with a useful update, such as new availability, rather than a sales pitch.",
        ] },
        { title: "Measure enquiries, not clicks", paragraphs: [
          "Track calls of a reasonable length, completed enquiry forms and referral forms. In one allied health account Seam Media audited, taps on a phone number made up 97% of the reported conversions, so the ads were optimising for the wrong result. Counting real enquiries tells you which services and areas bring clients.",
          "Seam Media is based on the Mornington Peninsula and works with allied health providers across Frankston. Our SEO in Frankston page explains how we help local businesses rank in the area, and our allied health page covers Google Ads for physio, OT, speech and NDIS providers, including the written 60-day review for new Google Ads clients, with the details on that page. If you want your website, Google profile, ads and social content planned together, see our page on digital marketing in Frankston.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleProfileRules, ahpraGuidelines, googlePersonalisedAds],
      links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Allied health and NDIS marketing", path: "/allied-health-marketing" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }],
    },
  },
  {
    date: "2026-11-05",
    category: "Trades",
    excerpt: "Website design for builders in Dandenong and the south-east: project pages, a clear process, registration details and enquiry forms that filter for the jobs you want.",
    guide: {
      title: "Website design for builders in Dandenong: pages that win bigger jobs",
      path: "/blog/website-design-builders-dandenong",
      description: "Website design for builders in Dandenong: project galleries, a clear building process, credentials, qualifying enquiry forms and local search basics.",
      published: "2026-11-05", modified: "2026-11-05",
      intro: [
        "A builder's website does a different job from a plumber's. Nobody books an extension in a panic. Homeowners in Dandenong, Keysborough, Noble Park and the growth suburbs further out will look at several builders over weeks, and they use your website to decide whether you are worth a meeting.",
        "This guide covers the pages and details that help a builder's website win those meetings, and keep out enquiries that will never suit you.",
      ],
      sections: [
        { title: "Lead with the work you want more of", paragraphs: [
          "Say clearly on the homepage what you build: extensions, second storeys, knockdown rebuilds, new homes, units or commercial fit-outs. If you prefer certain jobs, put them first. A homeowner planning a single-storey extension should know within seconds that it is your kind of job.",
          "Give each type of project its own page with what it usually involves, how long it tends to take and what affects the cost. You do not need to publish prices, but explaining what drives them shows experience.",
        ], checklist: ["Main project types named on the homepage.", "A page for each type of build.", "Cost drivers explained, even without prices."] },
        { title: "Show finished projects properly", paragraphs: [
          "Project pages are a builder's strongest proof. For each one, show good photos, the suburb, the brief, any challenges and the result. Before and after photos work well for renovations. A handful of well-documented local projects beats a gallery of fifty unlabelled photos.",
          "Get the owners' permission before naming a street or showing their home, and keep descriptions factual.",
          "Organise projects by type so a visitor interested in extensions can see only extensions. Link each project to the matching service page, and each service page back to two or three relevant projects. That helps people find proof quickly and helps Google understand how your pages relate.",
        ] },
        { title: "Explain your process and credentials", paragraphs: [
          "Big jobs make people nervous. A simple page explaining your process, from first meeting and quote through design, permits, construction and handover, reduces that worry. Include your builder registration details, insurance and any industry memberships, and say who the client will deal with day to day.",
          "An about page with real photos of you and your team helps too. Homeowners will have you in their house for months, so they want to see who they are dealing with. Keep it short and specific: how long you have been building, the kind of work you focus on and the areas you build in.",
        ], checklist: ["A step-by-step process page.", "Registration and insurance details shown.", "Who the client deals with during the build."] },
        { title: "Use enquiry forms that qualify", paragraphs: [
          "A builder's form can ask a little more than a tradie's, because it filters out jobs that do not fit. Ask for the suburb, the type of project, a rough timeframe and whether plans or permits are in place. A budget range question is optional but useful if you only take on work above a certain size.",
          "Keep the phone number and email visible too. Some people would rather talk first, especially for a big job.",
          "Reply quickly, even if it is only to book a call. Homeowners planning a big job often contact several builders in the same week, and the first useful reply sets the tone. Tell people on the form what happens next and how long it usually takes you to respond.",
        ] },
        { title: "Get found around Dandenong", paragraphs: [
          "Name the areas you build in, such as Dandenong, Keysborough, Noble Park, Springvale, Berwick or wherever your work really is. A complete Google Business Profile with your projects and genuine reviews helps you appear in local results, which Google says depend mainly on relevance, distance and prominence.",
          "Clear page titles and headings, a fast site and internal links between project pages and service pages help Google understand the site. Google's own starter guide is a good plain-English reference.",
        ] },
        { title: "Measure meetings, not visits", paragraphs: [
          "Track completed enquiry forms and calls, and note which ones turned into site visits and quotes. For builders, a handful of good enquiries a month can matter more than hundreds of visits.",
          "Seam Media is based on the Mornington Peninsula and works with builders across south-east Melbourne. Our page for a digital marketing agency in Dandenong covers how we work with local businesses there, and our builder marketing page explains how websites, Google Maps and Google Ads fit together for builders, including our enquiry guarantee for new Google Ads clients, with the full terms on that page.",
        ] },
      ],
      sources: [googleHelpful, googleSeoStarter, googleLocal, googleReviews],
      links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing for builders", path: "/builder-marketing" }, { title: "Construction marketing agency for contractors", path: "/construction-marketing" }, { title: "Websites for tradies", path: "/tradie-websites" }],
    },
  },
  {
    date: "2026-11-06",
    category: "NDIS & allied health",
    excerpt: "Physio marketing on the Mornington Peninsula: Business Profile set-up for clinics and mobile physios, service pages, peninsula areas, reviews and Ahpra advertising rules.",
    guide: {
      title: "Physio marketing on the Mornington Peninsula: Ahpra-safe ways to fill your books",
      path: "/blog/physio-marketing-mornington-peninsula",
      description: "Physio marketing on the Mornington Peninsula: Business Profile set-up, service pages, peninsula service areas, reviews and Ahpra advertising rules.",
      published: "2026-11-06", modified: "2026-11-06",
      intro: [
        "A physiotherapy practice on the Mornington Peninsula serves a spread-out area. A clinic in Mornington or Rosebud draws from towns several kilometres away, and a mobile physio may cover Mount Eliza to Hastings in a day. People searching for a physio want someone close, available and good at their problem.",
        "This guide covers the marketing steps that work for peninsula physios, within the advertising rules that apply to physiotherapists as Ahpra-registered practitioners.",
      ],
      sections: [
        { title: "Set up your Business Profile for the peninsula", paragraphs: [
          "Most local physio searches show map results first. Google says local results depend mainly on relevance, distance and prominence, so a complete profile with the right category, your services, hours, photos of the clinic and genuine reviews matters.",
          "If you see clients at a clinic, show the address. If you visit homes, aged care or workplaces, Google lets service-area businesses hide their address and list service areas instead. Multi-site practices should have a profile for each real clinic, not for suburbs where there is no clinic.",
        ], checklist: ["Correct physiotherapy category and services.", "One profile per real clinic location.", "Service areas set for home visits."] },
        { title: "Write pages for what people search for", paragraphs: [
          "People search for problems and services as much as for physios: back pain, sports injuries, rehab after surgery, pelvic health, Pilates or home visits. A page each for your main services, saying who it suits and what a first appointment involves, helps both visitors and Google.",
          "Add practical details peninsula clients look for: parking, accessibility, hours, whether you offer home visits and how health fund rebates, Medicare plans, NDIS or workers' compensation work with you.",
          "Make booking easy on a phone. If you use online booking, link to it from every service page and make sure the times shown are accurate. If you prefer calls, put a tap-to-call number at the top of each page and say when the phone is answered.",
        ] },
        { title: "Name the towns you really cover", paragraphs: [
          "Peninsula searches often include a town name, such as physio Mornington or physio Rosebud. Say on your site which towns your clinic serves and where home visits go, and keep it honest. A clinic in Mornington can reasonably mention Mount Martha and Mount Eliza; it should not create pages pretending to be in Sorrento.",
        ], checklist: ["Towns served listed on the website.", "Home visit areas stated clearly.", "No pages implying a clinic where there isn't one."] },
        { title: "Keep within Ahpra's advertising rules", paragraphs: [
          "Physiotherapists are registered through Ahpra and the Physiotherapy Board of Australia, so Ahpra's advertising guidelines apply to your website, Business Profile, social posts and ads. The main points: no testimonials about clinical care in your advertising, no misleading or exaggerated claims, no creating an unreasonable expectation of benefit, and clear terms on any offer or discount.",
          "That means no before and after outcome promises and no featuring patient praise about treatment on your website. Focus instead on what you treat, how you work, your qualifications and practical details. Google reviews on your profile are not your advertising, but quoting them on your site can be.",
        ] },
        { title: "Ask for reviews the right way", paragraphs: [
          "Ask clients for a Google review in a consistent way, such as a text after their course of treatment. Google's policies prohibit offering incentives for reviews and asking only happy clients, so ask everyone in the same way. Reply politely to reviews without confirming that the person is a client or discussing their care.",
          "Referrers count too. GPs, surgeons, sports clubs and gyms across the peninsula refer patients to physios they know and trust. A short, factual introduction with your services, locations and availability, and a simple way to refer, often brings steady work. Keep it professional and within the same advertising rules as your website.",
        ] },
        { title: "Track bookings from search", paragraphs: [
          "Count booking requests, calls of a reasonable length and online bookings, and check Search Console for the searches that bring visitors. If you run Google Ads, remember Google restricts personalised advertising based on health, so search ads aimed at people already looking for a physio are the safer route.",
          "Seam Media is based on the Mornington Peninsula. Our page on SEO on the Mornington Peninsula explains how we help local businesses rank across the peninsula towns, our page on SEO in Mount Eliza covers clinics and mobile physios working from Mount Eliza, and our allied health page covers Google Ads and websites for physios, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ] },
      ],
      sources: [ahpraGuidelines, physioBoard, googleLocal, googleServiceArea, googleReviewPolicy],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "SEO in Mount Eliza", path: "/mount-eliza/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "SEO and digital marketing agency in Mount Eliza", path: "/mount-eliza" }, packagesLink],
    },
  },
  {
    date: "2026-11-07",
    category: "Trades",
    excerpt: "Google Ads for tradies on the Mornington Peninsula: targeting the towns you serve, presence-only location settings, schedules, negatives and tracking real calls.",
    guide: {
      title: "Google Ads for tradies on the Mornington Peninsula: a local setup that pays",
      // 14 Dec 2026 (seo-loop-seam): search title and description lead with "google ads mornington" (7.2, 273 impressions).
      seoTitle: "Google Ads Mornington: a local setup for tradies",
      path: "/blog/google-ads-tradies-mornington-peninsula",
      description: "Google Ads in Mornington and across the Mornington Peninsula for tradies: target the towns you serve, set schedules, block waste and track real calls.",
      published: "2026-11-07", modified: "2026-12-14",
      intro: [
        "The Mornington Peninsula is a long stretch of towns, from Mount Eliza and Mornington down to Rosebud, Rye and Sorrento, and across to Hastings. Most tradies do not want to drive all of it for every job. Google Ads can put you at the top of the page for the towns and jobs you choose, but only if the account is set up for the peninsula rather than for all of Melbourne.",
        "This guide covers a practical local setup, using Google's own guidance.",
      ],
      sections: [
        { title: "Google Ads in Mornington: the short answer", paragraphs: [
          "Google Ads works for Mornington tradies when the account targets only the peninsula towns you will travel to, runs when someone can answer the phone, blocks searches that will never be paid work, and counts real calls and quote forms rather than clicks. The sections below cover each of those steps, using Google's own guidance.",
          "If you would rather have it run for you, we manage Google Ads for trades from Mount Eliza, next door to Mornington, and judge the account on enquiries, not clicks. Our Google Ads management page explains how it works, including a free video audit of an existing account within one business day of read-only access.",
        ] },
        { title: "Target the towns you will travel to", paragraphs: [
          "Set your location targeting to the towns or a radius you are genuinely happy to cover. If a job in Sorrento is not worth the drive from Mornington, leave it out, or put it in a separate campaign with a lower budget. You can add individual suburbs and postcodes, or a radius around your base.",
          "Google lets you target people who are in or regularly in your locations, or people who have shown interest in them. For local trade work, the presence option usually avoids paying for clicks from people elsewhere who are reading about the peninsula, such as someone in another state researching a holiday house.",
        ], checklist: ["Towns or radius you actually service.", "Presence: people in or regularly in your locations.", "Far towns in their own campaign, if at all."] },
        { title: "Split campaigns by job", paragraphs: [
          "Urgent jobs and planned jobs behave differently. A burst pipe or power outage needs an ad that runs whenever you can answer the phone. A deck, fence or bathroom renovation can run during the hours people plan projects. Separate campaigns or ad groups let you set budgets and bids by what each job is worth.",
          "Write ad text that matches each job and mentions the area, such as servicing Mornington and Mount Martha, so local searchers see you are close.",
          "Set budgets by what each job is worth to you. A switchboard upgrade, a full bathroom or a new fence is worth far more than a small repair, so it can justify a higher cost per enquiry. Bidding the same for every job usually means paying too much for small work and too little for the jobs you want.",
        ] },
        { title: "Run ads when you can answer", paragraphs: [
          "By default, ads can run all day. An ad schedule lets you show ads only when someone can pick up or return calls quickly. A call that goes to voicemail while you are on a roof in Dromana is a paid click that often goes to the next tradie.",
          "The peninsula is also seasonal in places. Southern towns get busier over summer and holiday periods, so check your results by month and adjust budgets and towns when demand changes, rather than leaving the account on the same settings all year.",
        ] },
        { title: "Choose keywords and block waste", paragraphs: [
          "Start with phrase and exact match keywords built around the job and the area, such as a service plus Mornington or Mornington Peninsula. Google says broad match is the default and reaches the widest range of related searches; it works best once conversion tracking is reliable and Smart Bidding has data.",
          "Add negative keywords for searches that will never be paid work: jobs, apprenticeships, courses, wages, DIY and parts. Negative keywords do not match close variants, so add plurals and similar forms. Then read the search terms report weekly at first to see what people actually searched.",
        ], checklist: ["Phrase and exact match on main jobs and towns.", "Negatives for jobs, courses, DIY and parts.", "Search terms reviewed weekly at first."] },
        { title: "Land people on a local page", paragraphs: [
          "Send each campaign to a page about that job, with your phone number at the top, the towns you cover, photos of your own work and a short quote form. If the ad says Mornington and the page never mentions the peninsula, people leave.",
          "Ads work best alongside a strong Google Business Profile and website, because many people check reviews and the map before calling. Paid and organic visibility support each other.",
        ] },
        { title: "Track calls and forms", paragraphs: [
          "Count calls from ads with a minimum call length and completed quote forms as conversions, not taps on a phone number. Then compare cost per enquiry by job and town and move budget to what pays.",
          "Seam Media is based on the Mornington Peninsula. Our page for a digital marketing agency in Mount Eliza covers how we work with peninsula businesses, our page on SEO on the Mornington Peninsula explains how trades can also show up in the free results across the towns they serve, and our tradie marketing and Google Ads management pages explain how we run Google Ads for trades, including our enquiry guarantee for new Google Ads clients, with the full terms on those pages.",
        ] },
      ],
      sources: [googleLocationTargeting, googleAdSchedule, googleMatchTypes, googleNegatives, googleSearchTerms, googleCalls],
      links: [{ title: "Digital marketing agency in Mount Eliza", path: "/mount-eliza" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }],
    },
  },
  {
    date: "2026-11-08",
    category: "NDIS & allied health",
    excerpt: "NDIS provider marketing in Cranbourne and Casey: clear supports and areas, capacity and funding details, coordinator-friendly referrals, ethical promotion and real tracking.",
    guide: {
      title: "NDIS provider marketing in Cranbourne and Casey: a practical local plan",
      path: "/blog/ndis-provider-marketing-cranbourne",
      description: "NDIS provider marketing in Cranbourne and Casey: supports and areas, capacity, funding types, referrals from coordinators, ethical promotion and tracking.",
      published: "2026-11-08", modified: "2026-11-08",
      intro: [
        "Cranbourne and the wider City of Casey cover a large, fast-growing part of south-east Melbourne, from Cranbourne and Clyde North to Berwick and Narre Warren. NDIS participants, families and support coordinators there are often comparing several providers, and they want to know quickly whether you can help, where you go and when you can start.",
        "This guide sets out a practical local marketing plan for NDIS providers in the area, and the rules that shape how NDIS services are promoted.",
      ],
      sections: [
        { title: "Say what you offer and where", paragraphs: [
          "List your supports in plain language, the age groups you work with and the suburbs you cover, such as Cranbourne, Clyde, Clyde North, Berwick, Narre Warren or Lynbrook. Say whether you work in homes, schools, the community or a clinic. Casey is large, so be honest about travel limits.",
          "Write a page for each main support, such as therapy for children, community access or daily living support. Each page should say who it is for, how a first session or meeting works and what a participant or family needs to have ready. Use the words families use, not only NDIS category names.",
        ], checklist: ["Supports listed in plain language.", "Suburbs covered, with travel limits.", "Settings you work in: home, school, community, clinic."] },
        { title: "Be upfront about capacity and funding", paragraphs: [
          "Capacity is often the first question. Keep a short, current note on your website about availability by support type and area. If there is a waitlist, say roughly how long it is.",
          "Say whether you are a registered NDIS provider and which plan types you can work with. Agency-managed participants need a registered provider, while self-managed and plan-managed participants can generally choose registered or unregistered providers. Clear information saves coordinators and families a phone call.",
        ] },
        { title: "Make referrals simple", paragraphs: [
          "Support coordinators and plan managers refer a lot of work. Give them a referrals page with a short form, the documents you need, your response time and a named contact. Reply quickly and keep them updated once a participant starts, with the participant's consent.",
          "A complete Google Business Profile also helps. Google says local results depend mainly on relevance, distance and prominence, so accurate categories, services, hours and service areas matter. Mobile providers can hide their address and list the areas they serve.",
        ], checklist: ["Referrals page with a short form.", "Documents needed and response time stated.", "Business Profile service areas matching your website."] },
        { title: "Promote ethically", paragraphs: [
          "The NDIS Code of Conduct applies to registered and unregistered providers and their workers. It includes acting with integrity, honesty and transparency and respecting people's right to make their own decisions. In practice, avoid pressure tactics, gifts or inducements for choosing your service, and claims you cannot back up. Registered providers also meet the NDIS Practice Standards.",
          "If your team includes Ahpra-registered practitioners, such as occupational therapists, physiotherapists or psychologists, Ahpra's advertising guidelines also apply: no testimonials about clinical care and no promised outcomes.",
        ] },
        { title: "Use ads carefully", paragraphs: [
          "Google Ads can bring participant and coordinator enquiries, but NDIS searches include many people looking for the portal, payments or jobs. Target supports plus suburbs, block admin and job searches, and read the search terms report regularly. Google's personalised advertising policy also restricts targeting people based on health, so search ads are usually the right starting point.",
          "Send each ad to the page about that support, not your homepage, and make sure the page says which Casey suburbs you cover and whether you have capacity now. An ad that brings a coordinator to a page with a full waitlist wastes their time and your budget.",
        ] },
        { title: "Track real enquiries", paragraphs: [
          "Count calls of a reasonable length, completed enquiry forms and referral forms, then look at which supports and suburbs bring participants you can help. In one allied health account Seam Media audited, taps on a phone number made up 97% of the reported conversions, which hid what was really working.",
          "Ask new participants and coordinators how they found you, and record it. Word of mouth, coordinator referrals, Google Maps and your website often work together, and a simple note at intake shows which ones to put more time into.",
          "Seam Media works with NDIS providers across south-east Melbourne. Our page on SEO in Cranbourne explains how we help local businesses rank in Cranbourne and Casey, and our NDIS marketing page covers websites, Google Maps and Google Ads for providers, including the written 60-day review for new Google Ads clients, with the details on that page. If your supports also reach Dandenong, Doveton or Hallam, our page on SEO in Dandenong covers how we work in that area.",
        ] },
      ],
      sources: [ndisCode, ndisPracticeStandards, googleLocal, googleServiceArea, googlePersonalisedAds],
      links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "SEO in nearby Dandenong", path: "/dandenong/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, { title: "Allied health and NDIS Google Ads", path: "/allied-health-marketing" }],
    },
  },
  {
    date: "2026-11-09",
    category: "Trades",
    excerpt: "SEO for electricians in Dandenong: a complete Business Profile, a page for each job, honest suburb coverage, reviews and measuring calls from search.",
    guide: {
      title: "SEO for electricians in Dandenong: showing up for local call-outs and bigger jobs",
      path: "/blog/seo-electricians-dandenong",
      description: "SEO for electricians in Dandenong: Business Profile set-up, job pages, suburb coverage, commercial work in Dandenong South, reviews and call tracking.",
      published: "2026-11-09", modified: "2026-11-09",
      intro: [
        "Electricians around Dandenong see two very different kinds of search. Homeowners in Dandenong North, Noble Park or Keysborough want someone today for a power fault, or a quote for a switchboard upgrade. Businesses in the Dandenong South industrial area want a reliable contractor for maintenance, fit-outs and three-phase work. Good SEO helps you show up for the work you want, not just for your business name.",
        "This guide covers where to focus, in the order that usually pays off.",
      ],
      sections: [
        { title: "Start with your Google Business Profile", paragraphs: [
          "For urgent searches, the map results often decide who gets the call. Choose the primary category that best describes you, add the services you actually do and set your real service areas. Google says local results depend mainly on relevance, distance and prominence, so complete, accurate details and genuine reviews both count.",
          "Keep your business name as it appears on your van and invoices. Adding keywords or suburbs to the name breaks Google's guidelines and can get a profile suspended.",
        ], checklist: ["Correct primary category and service list.", "Real service areas around Dandenong.", "Business name exactly as you trade."] },
        { title: "Give each job its own page", paragraphs: [
          "Emergency call-outs, switchboard upgrades, rewires, lighting, EV chargers, smoke alarms and commercial maintenance are different searches. A page each lets you explain what the job involves, what affects the cost and how quickly you can attend. One page listing everything rarely ranks for any of it.",
          "Show your electrical licence number and that you provide the required compliance certificate for the work. That detail reassures people comparing electricians.",
          "Link every job page from your menu or homepage, and link related pages to each other, such as switchboard upgrades to safety switches. Pages that are hard to reach from the rest of the site are harder for Google to find and for visitors to use. Keep each page fast on a phone, with your number at the top.",
        ], links: [{ title: "SEO for plumbers: the same job-page approach for plumbing", path: "/blog/seo-for-plumbers" }] },
        { title: "Treat commercial work separately", paragraphs: [
          "If you want commercial and industrial work in Dandenong South, Keysborough or Braeside, give it its own pages. Business buyers look for different things: after-hours availability so work does not stop production, maintenance contracts, test and tag, three-phase and fit-out experience, and insurance details. Project examples with the type of site and scope, shared with the client's permission, help a lot.",
        ], checklist: ["Separate commercial service pages.", "After-hours and maintenance options explained.", "Commercial project examples, with permission."] },
        { title: "Cover suburbs without thin pages", paragraphs: [
          "Name the suburbs you cover on your homepage and contact page, and keep them consistent with your Business Profile. If you add area pages, make each one genuinely useful, such as the jobs you often do there, rather than copies with the suburb swapped. Google says it aims to show content made to help people, not pages written mainly to rank.",
          "Clear page titles help too. Google uses the title element, headings and other page content to build the title shown in search results, so a title that names the job and area, written for people, is a good start.",
        ] },
        { title: "Earn reviews steadily", paragraphs: [
          "Ask every customer for a Google review, ideally with a short link by text after the job. Google lets you share a link or QR code that takes customers straight to your review form. Do not offer incentives and do not ask only happy customers, which Google's policies prohibit. Reply to every review calmly and helpfully.",
          "Photos help as well. Add real photos of your work, your van and your team to your Business Profile and website, and keep adding them as you finish jobs. A profile that looks active and local gives people more confidence to call than one with a logo and nothing else.",
        ] },
        { title: "Measure calls from search", paragraphs: [
          "Rankings vary by suburb and change daily, so do not judge SEO on one ranking check. Track calls and forms from your profile and website, and check Search Console monthly to see which searches and pages bring visitors.",
          "Seam Media works with trades across Dandenong and south-east Melbourne. Our page on SEO in Dandenong explains how we help local businesses rank in Dandenong and Dandenong South, and our electrician marketing page covers how SEO, Google Maps and Google Ads fit together for electrical businesses, including our enquiry guarantee for new Google Ads clients, with the full terms on that page. For the wider picture, including your website, ads and social content, see our Dandenong marketing agency page.",
        ] },
      ],
      sources: [googleLocal, googleProfileRules, googleHelpful, googleTitleLinks, googleReviews, googleReviewPolicy],
      links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing agency in Dandenong", path: "/dandenong" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-10",
    category: "NDIS & allied health",
    excerpt: "NDIS provider marketing in Frankston: what to fix first for participants and coordinators in Frankston and nearby suburbs, and the few numbers worth reporting each month.",
    guide: {
      title: "NDIS provider marketing in Frankston: what to fix first and what to measure",
      path: "/blog/ndis-provider-marketing-frankston",
      description: "NDIS provider marketing in Frankston: supports and suburbs, capacity, coordinator referrals, ethical promotion and the numbers worth reporting each month.",
      published: "2026-11-10", modified: "2026-11-10",
      intro: [
        "If you are an NDIS provider around Frankston, your enquiries can come from several directions at once: a parent searching on a phone in Carrum Downs, a support coordinator looking for someone with capacity in Langwarrin, or a plan manager passing on your name. A marketing plan only helps if it makes you easy to find and easy to choose for each of them, and if you can tell which of those paths is actually working.",
        "This guide covers what to fix first, how to promote your service within the rules, and a short monthly report that shows whether the effort is paying off.",
      ],
      sections: [
        { title: "Be clear about supports and suburbs", paragraphs: [
          "Start with the page people land on. Say which supports you provide, who they are for and where you deliver them, in plain words. Name the areas you really cover, such as Frankston, Frankston South, Seaford, Carrum Downs, Langwarrin or Skye, and say where your travel limits are. If you work in homes, schools, the community or a clinic, say so.",
          "Give each main support its own page, explaining who it suits, how the first meeting works and what a family or coordinator needs to have ready. A single services page listing everything gives Google and visitors very little to go on.",
        ], checklist: ["Supports listed in the words families use.", "Real service areas, with travel limits.", "One page for each main support."] },
        { title: "Answer the capacity question", paragraphs: [
          "Coordinators and families often want to know one thing first: can you start soon? Keep a short, dated note on your website with current availability by support and area. If you have a waitlist, say roughly how long it is. An honest answer saves everyone a phone call and sets you apart from providers whose websites say nothing.",
          "Also say whether you are a registered NDIS provider and which plan types you can work with. That is one of the first filters a coordinator applies.",
        ] },
        { title: "Make referrals easy", paragraphs: [
          "Add a referrals page with a short form, the documents you need, your response time and a named contact. Reply quickly, and with the participant's consent let the coordinator know how things are going once someone starts. Referrers remember the providers who make their job easier.",
          "Complete your Google Business Profile as well. Google says local results depend mainly on relevance, distance and prominence, so accurate categories, services and hours matter. If you are mobile, you can hide your address and list the areas you serve, and those areas should match your website.",
        ], checklist: ["Referrals page with a short form.", "Response time you can keep.", "Business Profile areas matching your website."] },
        { title: "Promote within the rules", paragraphs: [
          "The NDIS Code of Conduct applies to registered and unregistered providers and their workers, and it includes acting with integrity, honesty and transparency and respecting people's right to make their own decisions. In practice that means no pressure tactics, no inducements for choosing your service and no claims you cannot back up. Registered providers also meet the NDIS Practice Standards.",
          "If your team includes Ahpra-registered practitioners, such as occupational therapists, physiotherapists or psychologists, Ahpra's advertising guidelines apply too, including no testimonials about clinical care.",
        ] },
        { title: "Keep the monthly report short", paragraphs: [
          "Most NDIS providers do not need a long marketing report. They need a page that answers whether the marketing brought people they can help. Five numbers are usually enough: calls of a reasonable length, completed enquiry forms, referral forms, how many of those became new participants, and where each one said they found you.",
          "Be careful with what counts as an enquiry. Taps on a phone number are often reported as leads even when no call took place. In one allied health account we audited, taps made up 97% of the reported conversions, so the numbers looked far better than they were.",
          "Search Console and your Business Profile performance can sit underneath those numbers. Check them monthly for which searches and pages bring visitors, not to chase any single ranking, because rankings vary by suburb and from day to day.",
        ], checklist: ["Calls of a reasonable length.", "Enquiry and referral forms.", "New participants started, by source.", "Support and suburb for each enquiry."] },
        { title: "Decide what to do next", paragraphs: [
          "Use the report to make one decision each month. If most enquiries ask for one support, improve that page. If a suburb brings calls you cannot service, change your service areas. If you are full, pause ads rather than paying for enquiries you cannot take.",
          "Seam Media is based on the Mornington Peninsula and works with local businesses across Frankston. Our page for a digital marketing agency in Frankston covers how we work in the area, our page on SEO services in Frankston explains how we help local providers show up when people search for supports nearby, and our NDIS marketing page explains websites, Google Maps and Google Ads for providers, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "Digital marketing agency in Frankston", path: "/frankston" }, { title: "SEO services in Frankston", path: "/frankston/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }] },
      ],
      sources: [ndisCode, ndisPracticeStandards, ahpraGuidelines, googleLocal, googleServiceArea],
      links: [{ title: "Digital marketing agency in Frankston", path: "/frankston" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-11",
    category: "Trades",
    excerpt: "Google Ads for builders on the Mornington Peninsula: targeting the towns you build in, reaching homeowners planning big jobs, filtering small work and tracking real enquiries.",
    guide: {
      title: "Google Ads for builders on the Mornington Peninsula: reaching homeowners planning big jobs",
      path: "/blog/google-ads-builders-mornington-peninsula",
      description: "Google Ads for builders on the Mornington Peninsula: town targeting, job-based campaigns, negatives for small work, landing pages and real enquiry tracking.",
      published: "2026-11-11", modified: "2026-11-11",
      intro: [
        "A builder's Google Ads account works differently from an emergency trade's. Nobody books a new home or a second-storey extension in a hurry. People search for months, compare builders and look closely at your past work, and one good job can be worth more than a year of small repairs. On the Mornington Peninsula, where a house in Mount Martha, a beach house in Rye and a rural build near Red Hill can all be very different jobs, the account needs to reflect the work you actually want.",
        "This guide covers how to set up Google Ads for a peninsula builder so the budget goes towards those conversations, using Google's own guidance.",
      ],
      sections: [
        { title: "Choose towns before keywords", paragraphs: [
          "Start with where you are happy to build. Set your location targeting to those towns or a radius around your base, and use Google's presence setting, which targets people in or regularly in your locations. Be aware of what that excludes: some peninsula builds are planned by owners who live in Melbourne, so if holiday homes and investment builds are part of your work, test a separate campaign for people showing interest in the area, with its own budget.",
        ], checklist: ["List the towns you will build in.", "Start with presence targeting.", "Test interest targeting separately for out-of-area owners."] },
        { title: "Split campaigns by the job", paragraphs: [
          "New homes, knockdown rebuilds, extensions, second storeys and major renovations are different searches with different budgets. Put each in its own campaign or ad group, so you can set spending by what the job is worth and write ads that match it. Someone searching for a second-storey extension in Mornington should see an ad about exactly that, not a general line about quality homes.",
          "Avoid bidding on broad words such as builder or renovations on their own. They bring plenty of clicks from people wanting small repairs, materials or other trades.",
        ] },
        { title: "Filter out work you do not want", paragraphs: [
          "Negative keywords stop your ads showing for searches that will never be your kind of job. For most builders the list starts with jobs, apprenticeships, courses, salaries, handyman, cheap, plans, kit homes and DIY. Negative keywords do not match close variants, so include plurals and similar forms.",
          "Then read the search terms report, which shows what people actually typed. Check it weekly at first. Google says broad match reaches the widest range of related searches, so if you use it, this report matters even more, and broad match works best once your conversion tracking is reliable.",
        ], checklist: ["Negatives for jobs, courses, DIY and small work.", "Search terms read weekly at first.", "Phrase and exact match to start with."] },
        { title: "Send people to a page that sells the job", paragraphs: [
          "Homeowners planning a big job want evidence. Send each campaign to a page about that job, with real projects from the peninsula where the client has given permission, the towns you work in, the way your process runs from first meeting to handover and a short enquiry form that asks about the site, the scope and the timing.",
          "Show your registration too. In Victoria, the Building and Plumbing Commission says homeowners need a registered builder for domestic work worth more than $10,000, and it tells them to check a practitioner's ID card. Putting those details on the page answers that question early.",
        ] },
        { title: "Be patient, and count the right things", paragraphs: [
          "Long decision times mean a builder's ads can look quiet for weeks and then produce a very good enquiry. Count calls of a reasonable length and completed forms as conversions, not taps on a phone number or visits to a contact page. Then ask each enquiry where it came from, what the job is and roughly what it is worth, and note which ones become site visits and quotes.",
          "A low cost per enquiry is not the goal if those enquiries are for small jobs. A smaller number of serious conversations about the right builds is usually the better result, so judge each campaign on the jobs it brings, not on clicks.",
          "Run ads when someone can answer. An ad schedule limits your ads to set hours, and if you are on site all day, make sure enquiries get a prompt call back, because the homeowner is likely talking to other builders too.",
        ], checklist: ["Calls and completed forms as conversions.", "Job type and rough value noted for each enquiry.", "Site visits and quotes tracked by campaign."] },
        { title: "Support the ads with local search", paragraphs: [
          "People who click an ad often check your Google reviews, your Business Profile and your website before they call, so those need to look as good as the ad promises. Over time, local search can also bring enquiries you do not pay for each time.",
          "Seam Media is based on the Mornington Peninsula. Our page on SEO on the Mornington Peninsula explains how we help local businesses show up across the towns, and our builder marketing and Google Ads management pages cover how we run ads for builders, including our enquiry guarantee for new Google Ads clients, with the full terms on those pages. For commercial or contract work further into the city, see our page for a construction marketing agency in Melbourne.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for builders", path: "/builder-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, { title: "Construction marketing agency in Melbourne", path: "/construction-marketing" }] },
      ],
      sources: [googleLocationTargeting, googleMatchTypes, googleNegatives, googleSearchTerms, googleAdSchedule, googleCalls, bpcEngagingBuilder],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for builders", path: "/builder-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, { title: "Google Ads in Mornington for tradies", path: "/blog/google-ads-tradies-mornington-peninsula" }],
    },
  },
  {
    date: "2026-11-12",
    category: "NDIS & allied health",
    excerpt: "A website for NDIS providers on the Mornington Peninsula: plain-English service pages, honest coverage of the towns you reach, accessibility and a page that makes referrals simple.",
    guide: {
      title: "Website for NDIS providers on the Mornington Peninsula: writing service pages in plain English",
      path: "/blog/website-ndis-providers-mornington-peninsula",
      description: "A website for NDIS providers on the Mornington Peninsula: plain-English service pages, towns you cover, accessibility, referrals and what to measure.",
      published: "2026-11-12", modified: "2026-11-12",
      intro: [
        "On the Mornington Peninsula, the distance between towns shapes how NDIS supports work. A family in Rosebud and a family in Mount Eliza may both find your website, but they need to know whether you can get to them, what you actually do and whether you have room. Too many provider websites answer with NDIS category names and a contact form.",
        "This guide covers how to write service pages people can understand, what a peninsula provider's website should say about coverage, and the small details that make it easier to use and to refer to.",
      ],
      sections: [
        { title: "Write for the person reading", paragraphs: [
          "Many visitors are parents, carers, participants themselves or support coordinators. Some are new to the NDIS and do not know its terms. Lead each page with what the support is in everyday language, then include the official term once so that coordinators can match it to a plan. \"Help getting out in the community, such as shopping, appointments and activities\" says more than a category name by itself.",
          "Use short sentences and short paragraphs, define any abbreviation the first time you use it and avoid sales language. People are making a decision about someone's care, so clear and calm writing does more than big claims.",
        ], checklist: ["Everyday words first, official term second.", "Abbreviations explained.", "Short paragraphs with clear headings."] },
        { title: "Give each support its own page", paragraphs: [
          "A good service page answers the questions your team already gets on the phone. Who is this support for? What happens in a session or a shift? Where does it take place? What should someone have ready? How do they start, and how long might they wait? Answering them on the page gives participants and coordinators what they need, and gives Google a clear topic to understand.",
          "Give the page a heading and title that says the support and the area in a natural way, and link it from your menu. Google says it aims to show content made to help people, so write the page for the family reading it rather than repeating town names.",
        ] },
        { title: "Be honest about the peninsula", paragraphs: [
          "Say where you go, town by town, and where you stop. Mornington, Mount Martha, Dromana, Rosebud, Hastings and Somerville can be very different trips from the same base. If you only reach Sorrento or Portsea on certain days, say that. Accurate coverage saves families from calling for nothing and helps coordinators refer with confidence.",
          "Keep that list consistent with your Google Business Profile. Mobile providers can hide their address and list the areas they serve. Google says local results depend mainly on relevance, distance and prominence, so listing a town helps people understand your coverage but does not guarantee you will show there.",
        ], checklist: ["Towns listed plainly, with limits.", "Days or conditions noted for distant areas.", "Same areas on your website and Business Profile."] },
        { title: "Make the site easy to use", paragraphs: [
          "Your audience includes people with disability, so accessibility is part of doing the job well. The Web Content Accessibility Guidelines are the common reference. Start with readable text sizes, strong colour contrast, descriptive link text, captions on videos, descriptions on meaningful images, and forms that work with a keyboard and a screen reader.",
          "Offer more than one way to contact you, such as phone, email and a form, and say how someone can get help with the form. Test the site on a phone, since that is how many people will find you. Ask someone outside your organisation to find a support and make an enquiry while you watch, because the places they get stuck are usually the things to fix first.",
        ], links: [{ title: "NDIS website checklist", path: "/blog/ndis-provider-website-checklist" }] },
        { title: "Add the details coordinators look for", paragraphs: [
          "A short referrals page does a lot of work: what you need to receive, who to send it to and how quickly you reply. Add your registration status, the plan types you can work with and a dated note on current capacity. Registered or not, the NDIS Code of Conduct applies, so keep everything accurate and avoid promises about outcomes. If your team includes Ahpra-registered practitioners, Ahpra's advertising guidelines also apply to the website.",
        ], checklist: ["Referrals page with named contact.", "Registration status and plan types stated.", "Dated capacity note."] },
        { title: "Check that it brings the right enquiries", paragraphs: [
          "Send yourself a test enquiry every few months, and ask new participants how they found you. Check Search Console monthly to see which searches and pages bring visitors. If people keep asking the same question on the phone, add the answer to the page.",
          "Seam Media is based on the Mornington Peninsula. Our page on SEO in Mornington explains how we help local businesses show up on the peninsula, our page on web design in Mornington covers how we build sites here, and our NDIS marketing page explains how websites, Google Maps and Google Ads fit together for providers.",
        ], links: [{ title: "SEO in Mornington", path: "/mornington/seo" }, { title: "Web design in Mornington", path: "/mornington/web-design" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }] },
      ],
      sources: [wcag, googleHelpful, googleLocal, googleServiceArea, ndisCode, ahpraGuidelines],
      links: [{ title: "SEO in Mornington", path: "/mornington/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-13",
    category: "Trades",
    excerpt: "Facebook ads or Google Ads for tradies in Frankston: how the two platforms differ, which suits urgent and planned jobs, what to set up first and how to compare them fairly.",
    guide: {
      title: "Facebook ads for tradies in Frankston: do them first, or start with Google Ads?",
      path: "/blog/facebook-ads-tradies-frankston",
      description: "Facebook ads or Google Ads for tradies in Frankston: urgent and planned jobs, local targeting, what to set up first and how to compare them fairly.",
      published: "2026-11-13", modified: "2026-11-13",
      intro: [
        "Tradies around Frankston hear conflicting advice about advertising. Some swear by Google Ads, others say Facebook is cheaper and brings plenty of leads. Both can work, because they do different jobs. Google Ads reaches people searching for your service right now. Facebook and Instagram ads, run through Meta, put your business in front of local people who were not searching at all.",
        "This guide gives you a practical way to decide which comes first for your trade, how to set each one up for Frankston and nearby suburbs, and how to compare them on enquiries rather than opinions.",
      ],
      sections: [
        { title: "Start with how customers buy your work", paragraphs: [
          "If people need you urgently or know exactly what they want, they usually search. A burst pipe in Seaford, a power fault in Carrum Downs or a blocked drain in Frankston South starts with a phone and a search. For that kind of work, Google Ads is generally the first place to spend.",
          "If people have not yet decided, or a good photo can spark the idea, Meta ads can suit you better. Landscaping, decks, fencing, painting, renovations and solar are often planned over weeks, and a clear before and after can get someone thinking about their own place.",
        ], checklist: ["Urgent or specific jobs: Google Ads first.", "Planned and visual jobs: consider Meta alongside Google.", "Mixed trade: start with your highest-value urgent or quoted job."] },
        { title: "What each platform needs from you", paragraphs: [
          "Google Ads needs a sensible keyword list, negatives, a page for each job and someone to answer the phone. It can bring enquiries quickly, but clicks in a competitive trade can be expensive, so wasted searches matter.",
          "Meta ads need creative: real photos or short videos of your work, a clear offer of what you do and where, and a simple way to enquire. The enquiry is often less urgent, so expect to follow up quickly and to get some people who are only curious. A fast call back makes a real difference on these leads.",
          "Budget and time count too. Running either platform badly costs more than running one of them well, so if you have one person and limited hours, pick one, set it up properly and check it every week. Read the search terms in Google Ads and the comments and messages on your Meta ads, since people often ask questions there that turn into jobs if someone replies.",
        ] },
        { title: "Set them up for Frankston, not Melbourne", paragraphs: [
          "On Google Ads, target the suburbs or radius you really service, and choose the presence option, which targets people in or regularly in your locations. Google's ad schedule then lets you run ads only when someone can answer.",
          "On Meta, choose locations at the ad set level by city, region or radius. Meta says it may reach people who live in, recently visited or often visit a place, and that location accuracy is not guaranteed, so name your suburbs in the ad itself so people outside your area can rule themselves out.",
        ], checklist: ["Suburbs or radius you actually work in.", "Ad schedule matching when you can answer.", "Suburbs named in the ad text."] },
        { title: "Compare them fairly", paragraphs: [
          "Comparing cost per lead on its own can mislead. Count calls of a reasonable length and completed forms as conversions on each platform, then record which enquiries became quotes and jobs and what those jobs were worth. A dearer enquiry that turns into a paid job often beats three cheap ones that never answer the phone.",
          "Give any test long enough to produce real numbers, and change one thing at a time. Also ask every caller how they found you, because someone may see your Facebook ad, then search your name on Google a week later.",
        ], checklist: ["Same definition of an enquiry on both platforms.", "Quotes and jobs recorded by source.", "Callers asked how they found you."] },
        { title: "A sensible order for most trades", paragraphs: [
          "For most Frankston trades, a reasonable order is: fix your Google Business Profile and website first, start Google Ads on your best job, then add Meta once you can answer the extra enquiries. That order is a starting point, not a rule. A landscaper or renovator with strong photos may do well trying Meta sooner.",
          "On our packages, Growth at $235 a week plus GST includes management of one ad platform, Google Ads or Meta Ads, and Complete Growth at $350 a week plus GST includes both. Ad spend is separate and paid directly to the platform.",
          "Seam Media runs both for local businesses. Our page on digital marketing in Frankston covers how we work in the area, and our tradie marketing page explains our approach for trades, including our enquiry guarantee for new Google Ads clients, with the full terms on that page. If you would rather build enquiries you do not pay for each time, our page on SEO in Frankston covers Google Maps and organic search. For a worked example of the search ads side, see our guide to Google Ads in Frankston, written for electricians.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, packagesLink, { title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Google Ads in Frankston: a local setup", path: "/blog/google-ads-electricians-frankston" }] },
      ],
      sources: [googleLocationTargeting, googleAdSchedule, googleCalls, metaLocations],
      links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-14",
    category: "NDIS & allied health",
    excerpt: "Marketing for support coordination businesses in Dandenong: being clear on levels and plan types, areas covered, capacity, ethical promotion and the local relationships that bring referrals.",
    guide: {
      title: "Support coordination marketing in Dandenong: how to be found and trusted locally",
      path: "/blog/support-coordination-marketing-dandenong",
      description: "Support coordination marketing in Dandenong: levels and plan types, areas and capacity, languages, Google Business Profile, ethical promotion and referrals.",
      published: "2026-11-14", modified: "2026-11-14",
      intro: [
        "A support coordination business has an unusual marketing job. You are not selling a set service to a stranger so much as asking a participant or family to trust you with their whole plan. Around Dandenong, Noble Park, Springvale and Hallam, that trust is often built through community connections, languages spoken and word of mouth as much as through Google.",
        "This guide covers what a local support coordination business should make clear, how to be found, and how to build referrals within the rules.",
      ],
      sections: [
        { title: "Explain what you do and at which level", paragraphs: [
          "Many participants do not know what a support coordinator does. Explain it plainly first. The NDIS describes three levels that can be included in a plan: support connection, support coordination and specialist support coordination, which is for participants with complex needs. Say which of those you provide and give an everyday example of what your help looks like.",
          "Then be clear about plan types. NDIS guidance says unregistered support coordinators can work only with participants who self-manage or plan-manage their funding, and registered coordinators are needed for NDIA-managed participants. The NDIS website notes that its information is being updated to reflect new legislation, so check the current guidance when you write this part of your own site.",
        ], checklist: ["Plain explanation of support coordination.", "Levels you provide.", "Registration status and plan types."] },
        { title: "Show the people and the local knowledge", paragraphs: [
          "Because the relationship matters so much, introduce your coordinators by name where they are comfortable with it: their background, the areas they work in and the kinds of situations they know well. If your team speaks other languages or has experience working with particular communities around Dandenong, say so clearly, and explain how you work with interpreters.",
          "Show what you know locally. Services, community groups and mainstream supports you regularly connect people with are more convincing than a generic promise of personalised care. A short example of how you helped someone find the right supports can also explain your role well, as long as it is anonymous and shared with consent.",
        ] },
        { title: "Answer the practical questions", paragraphs: [
          "Say which suburbs you cover, whether you meet face to face or remotely, and whether you have capacity now. If you are full, say when that might change. Participants changing coordinators often need to move quickly, and an out-of-date website wastes their time.",
          "Add a simple way to get in touch, with a phone number, a short form and your response time. Tell people what the first conversation involves and what to have ready, such as their plan if they are comfortable sharing it.",
        ], checklist: ["Areas and meeting options stated.", "Dated capacity note.", "What the first conversation involves."] },
        { title: "Get found on Google without overclaiming", paragraphs: [
          "Complete your Google Business Profile with accurate categories, services, hours and areas. If you see people at their homes rather than at an office, you can hide your address and list your service areas. Google says local results depend mainly on relevance, distance and prominence, so accurate details and genuine reviews both help.",
          "Keep your name as you actually trade, without added keywords, since Google's guidelines do not allow that. When you ask for reviews, ask everyone in the same way, and remember people may prefer to keep their involvement with a support coordinator private. Never pressure anyone or offer anything in return.",
          "If you try Google Ads, keep the campaign small and targeted, and check the search terms report often, because NDIS searches include plenty of people looking for jobs, portals and payments.",
        ] },
        { title: "Build referral relationships carefully", paragraphs: [
          "Referrals are likely to remain your main source of work. Keep in regular contact with plan managers, local area coordinators, allied health practices and community organisations, and be useful to them: clear updates, quick replies and honest answers when you cannot help.",
          "Stay within the rules while you do it. The NDIS Code of Conduct includes acting with integrity, honesty and transparency and respecting people's right to make their own decisions. Participants should choose their providers freely, so avoid arrangements that could look like steering someone towards a service because of a commercial relationship, and be open about any connection between your business and another provider.",
        ], checklist: ["Regular contact with local referrers.", "Open about any related businesses.", "No gifts or inducements for referrals."] },
        { title: "Measure what matters", paragraphs: [
          "Ask every new participant and referrer how they found you and record it. Over a few months that will show whether Google, particular referrers or community connections are doing the work, and where your time is best spent.",
          "Seam Media helps local businesses with websites, Google Maps and Google Ads. Our page for a digital marketing agency in Dandenong covers how we work in the area, our page on SEO in Dandenong explains how we help local businesses show up in Google searches, and our NDIS marketing page explains our approach for providers, including a written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }] },
      ],
      sources: [ndisSupportCoordinators, ndisCode, googleLocal, googleServiceArea, googleProfileRules, googleReviewPolicy, googleSearchTerms],
      links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-15",
    category: "Trades",
    excerpt: "Electrician website design in Frankston: a checklist of what customers look for before they call, from licence details and job pages to suburbs covered, speed and tracking.",
    guide: {
      title: "Electrician website design in Frankston: a checklist before you pay for one",
      path: "/blog/electrician-website-design-frankston",
      description: "Electrician website design in Frankston: job pages, licence and REC details, suburbs covered, tap-to-call on mobile and tracking, as a checklist.",
      published: "2026-11-15", modified: "2026-11-15",
      intro: [
        "When an electrician's website is working, nobody notices the design. A homeowner in Frankston South with half the house out of power finds your number in seconds, sees that you cover their street and calls. Someone planning a switchboard upgrade or an EV charger in Langwarrin looks a little longer, checks you are licensed and asks for a quote.",
        "Before you pay for a new website, or if you want to check the one you have, use this checklist. It covers what customers look for before they call and what to ask whoever is building the site.",
      ],
      sections: [
        { title: "Make the phone number impossible to miss", paragraphs: [
          "Many electrical searches happen on a phone, some of them in a hurry. Put a tap-to-call number at the top of every page, keep it visible as people scroll and make sure the page loads quickly on mobile data. Say whether you take after-hours or emergency work, and what hours you actually answer.",
          "If you are often on site, tell people how quickly you return missed calls, and have a short quote form for those who would rather not call. Name, phone, suburb and a line about the job is usually enough.",
        ], checklist: ["Tap-to-call at the top of every page.", "After-hours work clearly stated.", "Short form with four or so fields."] },
        { title: "Give every paying job its own page", paragraphs: [
          "Power faults, switchboard upgrades, safety switches, rewires, lighting, EV chargers, smoke alarms and commercial maintenance are searched for separately. Each deserves a page that says what the job involves, what affects the cost and what the customer should have ready. A single page listing everything rarely shows up for any of them.",
          "Start with the work you most want. If switchboards and EV chargers are worth more than changing a light, those are the pages to write first, and a good builder should ask you about that before designing anything.",
        ] },
        { title: "Put your licence details where people look", paragraphs: [
          "In Victoria, an electrician must work for a Registered Electrical Contractor to do work for a customer, and Energy Safe Victoria explains that a Certificate of Electrical Safety records the details of the work done. Show your registration and licence details in the footer and on your contact page, and mention the certificate on relevant job pages. It reassures a careful customer, and it is an easy way to stand out from sites that say nothing.",
          "Add genuine Google reviews and photos of your own work, with permission where a customer's property can be identified. Stock photos of a stranger in a hard hat do not persuade anyone.",
        ], checklist: ["REC and licence details visible.", "Certificate mentioned on relevant pages.", "Real photos and genuine reviews."] },
        { title: "Say which suburbs you really cover", paragraphs: [
          "Name your main areas on the homepage and contact page, such as Frankston, Seaford, Carrum Downs, Langwarrin or Mount Eliza, and note where your range ends. Keep the list the same as your Google Business Profile service areas.",
          "Be wary of a website proposal built on dozens of suburb pages with the name swapped. Google says it aims to show content made to help people, so a smaller number of area pages with real local detail, such as the jobs you commonly do there, is a better use of your budget. Older homes needing switchboard work and newer estates wanting EV chargers are different conversations, and a page can say so if that matches your experience.",
        ] },
        { title: "Questions to ask before you pay", paragraphs: [
          "A new website should be yours to keep working with, and it should not lose whatever you have already built up on Google. Ask these before you sign anything. If a designer cannot answer them plainly, keep looking.",
        ], checklist: ["Who owns the domain and the website?", "If this replaces an old site, will old pages be redirected?", "Will each job get its own page, with a clear title and heading?", "How will calls and forms be tracked?", "What does ongoing care cost, and who makes small changes?", "Who writes the words on the pages?"] },
        { title: "Check it after launch", paragraphs: [
          "Send a test enquiry and confirm it reaches the right inbox. Then check Search Console every month to see which searches and pages are bringing visitors, and record calls and forms so you can tell whether the site is bringing work. For an example of how a trade website's search visibility can grow, our South East Fencer case study shows clicks from Google rising from about 3 a day in August 2025 to more than 20 a day by mid-2026. Clicks are visits, not confirmed jobs, so judge any site on the enquiries it brings.",
          "Seam Media builds and manages websites for local businesses. Our page on web design in Frankston covers how we work in the area, our page on SEO in Frankston covers getting a new site found in Frankston searches, and our electrician marketing page explains how the website, Google Maps and Google Ads fit together for electrical businesses. For everything planned as one, see our page on digital marketing in Frankston. If you plan to advertise once the site is live, our guide to Google Ads in Frankston for electricians covers suburbs, budgets and which page each ad should open.",
        ], links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }, { title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Google Ads in Frankston for electricians", path: "/blog/google-ads-electricians-frankston" }, fencerLink] },
      ],
      sources: [energySafeCoes, googleHelpful, googleSeoStarter, googleServiceArea, googleLocal],
      links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "Web design for tradies: a page-by-page plan", path: "/blog/tradie-website-design" }, packagesLink],
    },
  },
  {
    date: "2026-11-16",
    category: "NDIS & allied health",
    excerpt: "Allied health marketing in Mount Eliza and nearby: how the approach differs for a clinic and a mobile service, from Google Business Profile and pages to referrals and advertising rules.",
    guide: {
      title: "Allied health marketing in Mount Eliza: clinic or mobile, and how to market each",
      path: "/blog/allied-health-marketing-mount-eliza",
      description: "Allied health marketing in Mount Eliza: how a clinic and a mobile service differ on Google Business Profile, pages, referrals and advertising rules.",
      published: "2026-11-16", modified: "2026-11-16",
      intro: [
        "Mount Eliza sits between Frankston and Mornington, with a village centre and both larger centres a short drive away. That makes it a practical base for allied health, whether you see people in a clinic room or travel to their homes, aged care residences and schools. The right marketing depends on which of those you are, because people find and choose the two models in different ways.",
        "This guide compares the two, including what changes if you run both.",
      ],
      sections: [
        { title: "If you run a clinic", paragraphs: [
          "A clinic's advantage is a real place. People search nearby and judge by distance, opening hours and how easy it is to get there. Show your address on your Google Business Profile, set your hours accurately, add real photos of the rooms and entrance and say what parking and access are like. Those practical details matter a great deal to older patients and to anyone with limited mobility.",
          "On your website, make booking easy and say which practitioners are available on which days. A patient comparing a clinic in Mount Eliza with one in Frankston or Mornington often decides on how soon they can be seen.",
        ], checklist: ["Address, hours and accurate categories on your profile.", "Parking and access explained.", "Booking link on every page."] },
        { title: "If you are mobile", paragraphs: [
          "A mobile service has no shopfront, so the job is making your coverage clear. Google's guidelines let service-area businesses hide their address and list the areas they serve. Do that if patients do not come to you, and keep the same areas on your website. Say honestly where your range ends, and name the kinds of places you visit, such as homes, residential aged care, schools or kindergartens.",
          "Setting a service area does not guarantee you will show in every suburb listed, because Google still weighs distance. Mobile services often do best by covering a sensible area well and building referrals, rather than claiming the whole peninsula.",
        ], checklist: ["Address hidden if patients do not visit you.", "Real suburbs listed, with limits.", "Places you visit named clearly."] },
        { title: "If you do both", paragraphs: [
          "Keep it simple for visitors. Give clinic and mobile services separate pages, with different information about what to expect and how to book. Do not create a second Business Profile for the mobile side. Google's guidelines are about representing your business as it really operates, so check them before you change your listing or add a location.",
          "Make the choice easy on your homepage with two clear paths: come to the clinic, or we come to you. Explain who each one suits, such as mobile visits for people who find travel difficult, and note any difference in wait times or the areas you reach. That saves your reception team from explaining it on every call.",
        ] },
        { title: "Referrals work differently too", paragraphs: [
          "Most clinics get a mix of searches, repeat patients and GP referrals. A short, useful note to nearby GPs on who you treat and how to refer often does more than an advertising campaign. Mobile services tend to depend even more on referrers, such as support coordinators, aged care managers, case managers and schools, who need to know your areas, your capacity and how to refer.",
          "For both, give referrers their own page with a form, what you need from them, your wait time and a named contact, and keep your capacity note up to date.",
        ] },
        { title: "Advertising rules still apply", paragraphs: [
          "Physiotherapists, occupational therapists, psychologists and podiatrists are registered through Ahpra, so its advertising guidelines apply to their websites, social media and ads. That includes no testimonials about clinical care and no misleading claims or implied guaranteed results. Speech pathologists and exercise physiologists are not Ahpra-registered, but general consumer law still applies, and their professional bodies have their own standards.",
          "Be careful with reviews on your own website, and check each practitioner's registration details are correct wherever they are named. If you offer NDIS services, the NDIS Code of Conduct applies as well.",
        ], checklist: ["Website and social posts checked against Ahpra's guidelines.", "No outcome promises.", "Practitioner details accurate."] },
        { title: "Use ads to match the model", paragraphs: [
          "If you use Google Ads, a clinic can target a tight radius around the door. A mobile service should target the suburbs it visits, with ads naming those areas, and run them only when it has capacity. Google's personalised advertising policy restricts targeting people based on health, so search ads are usually the right starting point.",
          "Then count calls of a reasonable length, completed bookings and referral forms rather than taps on a phone number, and ask new patients how they found you.",
          "Seam Media is based on the Mornington Peninsula. Our page on SEO in Mount Eliza explains how we help local businesses show up here, our page on SEO on the Mornington Peninsula covers practices that draw patients from Mornington and Mount Martha too, and our allied health page covers websites, Google Maps and Google Ads for practices, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO in Mount Eliza", path: "/mount-eliza/seo" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleProfileRules, ahpraGuidelines, ahpraBoards, googlePersonalisedAds, googleLocationTargeting, ndisCode],
      links: [{ title: "SEO in Mount Eliza", path: "/mount-eliza/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "SEO and digital marketing agency in Mount Eliza", path: "/mount-eliza" }, packagesLink],
    },
  },
  {
    date: "2026-11-17",
    category: "Trades",
    excerpt: "Marketing for concreters on the Mornington Peninsula: the Google Business Profile, job pages, project photos, reviews and tracking that turn driveway and slab searches into quotes.",
    guide: {
      title: "Marketing for concreters on the Mornington Peninsula",
      path: "/blog/marketing-concreters-mornington-peninsula",
      description: "Marketing for concreters on the Mornington Peninsula: Google Business Profile, a page per job, project photos, reviews, ads for planned work and tracking.",
      published: "2026-11-17", modified: "2026-11-17",
      intro: [
        "Concreting is rarely an emergency. A homeowner in Mornington, Mount Martha or Rosebud planning a new driveway, a shed slab or an exposed aggregate path usually looks at a few businesses, compares photos and asks two or three for a quote. The concreter who looks most reliable, shows the right kind of work and answers quickly usually wins the job.",
        "This guide covers what to put in place so peninsula homeowners and builders can find you, trust you and get in touch, and how to tell which parts are bringing work.",
      ],
      sections: [
        { title: "Get your Google Business Profile right first", paragraphs: [
          "When someone searches \"concreter near me\" or \"driveways Mornington\", Google shows a map with three businesses before the regular results. Those come from Google Business Profiles. Google says local results depend mainly on relevance, distance and prominence, so a complete profile with the right category, your real services and genuine reviews gives you the best chance.",
          "If you work from home or a yard, set service areas instead of showing your address, and list the suburbs you actually want work in. Keep your business name exactly as you trade. Adding \"Mornington Peninsula Concreting\" to the name when that is not your registered name breaks Google's guidelines and can get the profile suspended.",
        ], checklist: ["Primary category that matches concreting.", "Each service listed: driveways, slabs, paths, exposed aggregate, repairs.", "Real service areas, with your address hidden if customers don't visit."] },
        { title: "Let your photos do the selling", paragraphs: [
          "Concrete is visual. People want to see finishes, colours and edges before they call. Add photos of finished jobs to your profile and website regularly, with a short note on the job and suburb, such as \"exposed aggregate driveway, Mount Eliza\". A steady flow of real project photos also shows Google the profile is active.",
          "Take a before, during and after set where you can. Formwork and reinforcement shots tell a careful customer you do the parts they never see properly, which is often what separates you from the cheapest quote.",
        ], checklist: ["Photos after every job worth showing.", "Suburb and finish noted on each.", "Before, during and after where possible."] },
        { title: "Give each type of job its own page", paragraphs: [
          "Driveways, house slabs, shed slabs, paths, pool surrounds and decorative finishes are different searches with different customers. A page for each lets you explain what is involved, what affects the price, such as access, excavation, thickness and finish, and how long the job usually takes. One services page listing everything rarely shows up for any of them.",
          "If builders are part of your work, give them their own page too, covering the slab and footing work you do, your crew size and how far ahead you usually book. Builders compare concreters differently from homeowners.",
        ] },
        { title: "Cover the peninsula honestly", paragraphs: [
          "The peninsula is long, and travel time matters for concrete. Say which areas you cover, from Frankston and Mount Eliza down to Rosebud or Sorrento, and where your range ends. Keep the same areas on your website and your Business Profile.",
          "Resist a pile of near-identical suburb pages with only the name changed. Google says it aims to show content written to help people, so a few area pages with real detail, such as the jobs you commonly do there or the conditions on sloping blocks, are worth more than dozens of copies.",
        ] },
        { title: "Reviews, quotes and quick replies", paragraphs: [
          "Ask every happy customer for a Google review once the job has cured and they are pleased with it, ideally with a short link by text. Ask everyone in the same way, and never offer a discount in exchange, which Google's review policy does not allow. Reply to reviews calmly, including the occasional unhappy one.",
          "Make quoting easy. A short form asking for the suburb, the type of job, rough size and a photo of the area saves a site visit for jobs you don't want and helps you reply faster to the ones you do. Many homeowners pick whoever comes back first with a clear answer.",
        ], checklist: ["Review request sent after every finished job.", "Quote form with suburb, job type, size and photo upload.", "A reply within a working day."] },
        { title: "Ads for planned work, and tracking what pays", paragraphs: [
          "If you try Google Ads, advertise the jobs you want most, such as driveways and decorative finishes, rather than \"concreting\" in general. Target the suburbs you actually serve and check the search terms report each week, because concrete searches attract DIY questions and job seekers. Count calls and completed quote forms as results, not clicks.",
          "Then ask every new customer how they found you. After a few months you'll know whether the profile, the website or the ads are doing the work. Seam Media is based on the peninsula, and our page on SEO on the Mornington Peninsula explains how we help local businesses show up here, with more on the streets around our base on our page for SEO in Mount Eliza. Our tradie marketing page covers the full approach for trades, including an enquiry guarantee for new Google Ads clients, with the terms on that page. If you want one team for your website, Google Maps and ads, see how we work as an SEO agency in Mount Eliza.",
        ], links: [{ title: "SEO agency in Mount Eliza", path: "/mount-eliza" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "SEO in Mount Eliza", path: "/mount-eliza/seo" }, { title: "Marketing for tradies", path: "/tradie-marketing" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleProfileRules, googleHelpful, googleReviewPolicy, googleSearchTerms, googleLocationTargeting],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, fencerLink, packagesLink],
    },
  },
  {
    date: "2026-11-18",
    category: "NDIS & allied health",
    excerpt: "NDIS provider marketing in Dandenong: being clear about supports, areas and capacity, showing languages and community links, getting found on Google and building referrals within the Code of Conduct.",
    guide: {
      title: "NDIS provider marketing in Dandenong: reaching participants and coordinators",
      path: "/blog/ndis-provider-marketing-dandenong",
      description: "NDIS provider marketing in Dandenong: supports, areas and capacity, languages, Google Business Profile, referrals from coordinators and ethical promotion.",
      published: "2026-11-18", modified: "2026-11-18",
      intro: [
        "Dandenong and the suburbs around it, from Noble Park and Springvale to Doveton and Hallam, are home to many NDIS participants and families from a wide range of cultural and language backgrounds. A provider that is easy to find, clear about what it offers and able to communicate well with the people it supports has a real advantage.",
        "This guide covers how an NDIS provider can reach participants, families and support coordinators around Dandenong, and the rules that shape how NDIS services should be promoted.",
      ],
      sections: [
        { title: "Say plainly what you do and for whom", paragraphs: [
          "Start your website and Google Business Profile with the supports you actually provide, in everyday words. \"Support with daily tasks at home\" or \"help getting to work, study and community activities\" is clearer to a family than a list of NDIS category names. Add the category names further down for coordinators and plan managers who look for them.",
          "Say who you work with, such as age groups or particular needs, and be clear about whether you are registered and which funding types you accept. Agency-managed participants need a registered provider, so that one line saves a lot of wasted enquiries.",
        ], checklist: ["Supports described in plain words.", "Who you work with.", "Registration status and funding types accepted."] },
        { title: "Show languages and community connections", paragraphs: [
          "If your team speaks languages other than English, list them clearly on your website and in your Business Profile description, and mention how you work with interpreters. Around Dandenong this can be the deciding factor for a family, and it is often the first thing a coordinator asks.",
          "Show genuine local knowledge too: the community organisations, services and activities you regularly help people connect with. Introduce your team where they are comfortable with it, with photos and a line about each person. Families choosing support for someone they love want to see who will turn up.",
        ] },
        { title: "Keep areas and capacity up to date", paragraphs: [
          "Name the suburbs you cover, such as Dandenong, Noble Park, Springvale, Keysborough, Hallam and Endeavour Hills, and where your range ends. If you have limited capacity, or a waitlist for some supports, say so with a date. Coordinators looking for a provider at short notice will often skip a website that doesn't say whether you can take anyone on.",
        ], checklist: ["Suburbs covered, with limits.", "Capacity note with the date it was updated.", "Response time for new enquiries."] },
        { title: "Get found on Google", paragraphs: [
          "Complete your Google Business Profile with accurate categories, services, hours and areas. If participants don't visit you, hide your address and list service areas instead. Google says local results depend mainly on relevance, distance and prominence, so accurate details and genuine reviews both help.",
          "Keep your business name exactly as you trade, without added suburbs or keywords. When you ask for reviews, ask in the same way each time and respect that many participants and families prefer to keep their supports private. Never pressure anyone, and never offer anything in return for a review.",
        ] },
        { title: "Make referrers' jobs easy", paragraphs: [
          "Support coordinators, plan managers, local area coordinators and allied health practices refer people to providers they trust to communicate well. Give them a referral page with a short form, what information you need, your current capacity and a named contact. Confirm every referral quickly and keep the referrer updated, with the participant's consent.",
          "Build those relationships honestly. The NDIS Code of Conduct includes acting with integrity, honesty and transparency, and participants have the right to choose their own providers. Don't offer gifts or payments for referrals, and be open about any connection between your business and another provider.",
        ], checklist: ["Referral page with form and named contact.", "Every referral acknowledged quickly.", "No inducements, and related businesses disclosed."] },
        { title: "Advertise carefully and measure", paragraphs: [
          "If you use Google Ads, keep the campaign small, target the suburbs you serve and check the search terms report often, since NDIS searches include many people looking for jobs, the portal or payment information. Google's personalised advertising policy restricts targeting people based on health conditions, so search ads that match what people type are usually the right place to start.",
          "Ask every new participant and referrer how they found you, and record it. Seam Media helps local businesses with websites, Google Maps and Google Ads. Our page for a digital marketing agency in Dandenong explains how we work in the area, our page on SEO in Dandenong covers how we help local businesses show up in Google searches, and our NDIS marketing page covers our approach for providers, including a written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }] },
      ],
      sources: [ndisCode, ndisPracticeStandards, googleLocal, googleServiceArea, googleProfileRules, googleReviewPolicy, googleSearchTerms, googlePersonalisedAds],
      links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-19",
    category: "Trades",
    excerpt: "Website for electricians in Cranbourne: what Casey homeowners and builders check before they call, from licence details and job pages to suburbs covered, mobile speed and tracking.",
    guide: {
      title: "Website for electricians in Cranbourne: what Casey customers check before calling",
      path: "/blog/website-electricians-cranbourne",
      description: "Website for electricians in Cranbourne: what Casey customers check before calling, from licence details and job pages to suburbs, mobile speed and tracking.",
      published: "2026-11-19", modified: "2026-11-19",
      intro: [
        "Cranbourne and the City of Casey have a lot of newer estates and new homes, alongside older streets in the original town centre. That makes for a wide mix of electrical work: EV chargers, extra power points, lighting and solar-related jobs in the new estates, and switchboard upgrades and safety switches in older homes.",
        "Whatever the job, customers check an electrician's website before they call. This guide covers what they look for, so your site turns that visit into a phone call or a quote request.",
      ],
      sections: [
        { title: "Answer the first three questions fast", paragraphs: [
          "Most visitors want to know three things within seconds: do you do this job, do you cover my suburb, and how do I reach you. Put all three at the top of the homepage, with a tap-to-call number visible on a phone without scrolling. Say whether you take urgent or after-hours work and what hours you actually answer.",
          "Add a short quote form for people who would rather not call: name, phone, suburb and a line about the job. Tell them when you will get back to them, and then do.",
        ], checklist: ["Services, areas and phone number above the fold on mobile.", "Urgent and after-hours work stated.", "Short form with a promised response time."] },
        { title: "Write a page for each job you want", paragraphs: [
          "EV charger installation, switchboard upgrades, safety switches, lighting, power points, smoke alarms, rewires and fault finding are all searched separately. Give your most valuable jobs a page each: what is involved, what affects the cost and what the customer should have ready, such as photos of the switchboard or the car's charging details.",
          "Builders and property managers in a growing area like Casey also look for maintenance and new-build electricians. If that work suits you, a page explaining what you take on and how far ahead you book will do more than a line on the homepage.",
        ] },
        { title: "Show your licence and your work", paragraphs: [
          "In Victoria, an electrician must work for a Registered Electrical Contractor to do work for a customer, and Energy Safe Victoria explains that a Certificate of Electrical Safety records the work done. Show your REC and licence details in the footer and on the contact page, and mention the certificate on relevant job pages. Careful customers look for it.",
          "Use photos of your own jobs, such as neat switchboards and installed chargers, with permission where a home can be identified, and show genuine Google reviews. They persuade far more than stock photos or claims about being the best.",
        ], checklist: ["REC and licence details visible.", "Real job photos.", "Genuine reviews, not hand-picked quotes with no source."] },
        { title: "Name the suburbs you really cover", paragraphs: [
          "List your main areas, such as Cranbourne, Cranbourne North, Clyde, Clyde North, Botanic Ridge, Narre Warren South and Berwick, and say where your range ends. Keep the list the same as your Google Business Profile service areas.",
          "Avoid dozens of near-identical suburb pages with only the name swapped. Google says it aims to show content made to help people. A few area pages with real detail, such as the work you commonly do in newer estates compared with older homes, are more useful to customers and to Google.",
        ] },
        { title: "Get the technical basics right", paragraphs: [
          "Make sure the site loads quickly on mobile data, that every page has a clear title and heading naming the job, and that the menu links to every important page. Google's SEO starter guide is a good plain-English checklist.",
          "If you are paying someone to build the site, ask who owns the domain and the website, whether old pages will be redirected if this replaces an existing site, how calls and forms will be tracked and what ongoing changes cost.",
        ], checklist: ["Fast on a phone.", "Clear title and heading on every page.", "You own the domain and the site."] },
        { title: "Check that it brings work", paragraphs: [
          "Send yourself a test enquiry and confirm it arrives. Then check Search Console monthly to see which searches and pages bring visitors, and keep a simple record of calls and forms. For an example of how a trade website's search visibility can grow, our South East Fencer case study shows clicks from Google rising from about 3 a day in August 2025 to more than 20 a day by mid-2026. Clicks are visits, not confirmed jobs, so judge the site on the enquiries it brings.",
          "Seam Media builds and manages websites for local trades. Our page on SEO in Cranbourne covers how we help businesses in Casey show up on Google, and our electrician marketing page explains how the website, Google Maps and Google Ads work together for electrical businesses. If you also take jobs around Dandenong and Dandenong South, our page on SEO in Dandenong covers that area.",
        ], links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "SEO in nearby Dandenong", path: "/dandenong/seo" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, fencerLink] },
      ],
      sources: [energySafeCoes, googleHelpful, googleSeoStarter, googleServiceArea, googleLocal],
      links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "SEO in nearby Dandenong", path: "/dandenong/seo" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "Websites for tradies", path: "/tradie-websites" }, packagesLink],
    },
  },
  {
    date: "2026-11-20",
    category: "NDIS & allied health",
    excerpt: "Occupational therapy marketing in Frankston: being clear about who you see and where, reaching families and referrers, staying within Ahpra's advertising rules and tracking enquiries.",
    guide: {
      title: "Occupational therapy marketing in Frankston: reaching families and referrers",
      path: "/blog/occupational-therapy-marketing-frankston",
      description: "Occupational therapy marketing in Frankston: who you see and where, Google Business Profile, referrers, Ahpra advertising rules and tracking enquiries.",
      published: "2026-11-20", modified: "2026-11-20",
      intro: [
        "Occupational therapy covers a lot of ground, which makes it hard to market. One OT practice in Frankston might see children with developmental needs, adults after an injury and older people who want to stay safe at home. Families and referrers searching for an OT usually want one specific thing, so the practices that make it easy to see whether they help with that thing tend to get the call.",
        "This guide covers how an OT practice or mobile OT around Frankston can be found, chosen and referred to, within the advertising rules for registered health practitioners.",
      ],
      sections: [
        { title: "Be specific about who you help", paragraphs: [
          "Lead with the people you see and the problems you help with, in plain words: \"children who find handwriting, dressing or play hard\", \"home assessments and equipment for older people\", \"return to work after injury\". Give each main area its own page so a parent or a case manager can see straight away that you are the right fit.",
          "Then say how people can pay or be funded, such as privately, through NDIS funding or through other schemes you work with, and whether you have capacity now. Those are usually the next questions.",
        ], checklist: ["A page for each main client group.", "Funding and payment options stated.", "Dated capacity or waitlist note."] },
        { title: "Clinic, mobile or both", paragraphs: [
          "If people come to you, show your address, hours, parking and access on your Google Business Profile and website. If you visit homes, schools, kindergartens or aged care, set service areas on your profile and hide the address if clients don't come to you. Name the suburbs you actually reach, such as Frankston, Seaford, Carrum Downs, Langwarrin and Mount Eliza, and say where your range ends.",
          "Google says local results depend mainly on relevance, distance and prominence. Accurate categories, the services you really offer and genuine reviews all help, but setting a wide service area won't make you appear everywhere.",
          "If you do both, keep one Business Profile for the clinic and explain home and school visits on your website, with the suburbs you reach and any difference in wait times. Parents and referrers can then pick the option that suits them without a phone call to find out.",
        ], links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }] },
        { title: "Reach referrers, not just searchers", paragraphs: [
          "Much OT work comes through referrers: GPs, paediatricians, support coordinators, schools, case managers and other allied health practitioners. Give them a referral page with a short form, what you need from them, your current wait time and a named contact. Acknowledge every referral quickly.",
          "A short, useful note to local GPs and schools about who you see and how to refer often does more than an advertising campaign. Keep it factual, and keep your capacity information current so referrers trust it.",
        ], checklist: ["Referral page with form and named contact.", "Wait time kept current.", "Every referral acknowledged."] },
        { title: "Stay within Ahpra's advertising rules", paragraphs: [
          "Occupational therapists are registered through Ahpra, so the guidelines for advertising a regulated health service apply to your website, social media, Google Business Profile posts and ads. That includes no testimonials about clinical aspects of care and no misleading claims, implied guaranteed outcomes or pressure to book.",
          "In practice, describe what you do and how you work rather than promising results. Be careful about quoting reviews on your own website, and check each practitioner's registration details are correct wherever they are named. If you provide NDIS supports, the NDIS Code of Conduct applies too.",
        ], checklist: ["Website and posts checked against Ahpra's guidelines.", "No outcome promises.", "Practitioner details accurate."] },
        { title: "Use ads carefully", paragraphs: [
          "If you advertise on Google, start with search ads for the services you have capacity for, in the suburbs you serve. Google's personalised advertising policy restricts targeting people based on health, so match what people type rather than trying to reach a health audience. Check the search terms report often, because OT searches attract students and job seekers.",
          "Count calls of a reasonable length, booking requests and referral forms as results, not clicks, and pause ads when your books are full.",
        ] },
        { title: "Measure where new clients come from", paragraphs: [
          "Ask every new client or referrer how they found you and record it. After a few months you'll know whether search, particular referrers or word of mouth is doing the work, and where to spend your time.",
          "Seam Media is a local agency for the south-east, and our page on SEO in Frankston explains how we help Frankston businesses show up on Google. Our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page. For the whole mix, from the website to social content, see our page on digital marketing in Frankston.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }] },
      ],
      sources: [ahpraGuidelines, ahpraBoards, googleLocal, googleServiceArea, googlePersonalisedAds, googleSearchTerms, ndisCode],
      links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-21",
    category: "Trades",
    excerpt: "SEO for landscapers on the Mornington Peninsula: a complete Google Business Profile, project photos, a page for each service, real area pages and reviews that turn garden plans into quote requests.",
    guide: {
      title: "SEO for landscapers on the Mornington Peninsula",
      path: "/blog/seo-landscapers-mornington-peninsula",
      description: "SEO for landscapers on the Mornington Peninsula: Google Business Profile, project photos, service and area pages, reviews and tracking quote requests.",
      published: "2026-11-21", modified: "2026-11-21",
      intro: [
        "People plan landscaping for weeks before they ask for a quote. A homeowner in Mount Martha thinking about a new backyard, or a holiday-home owner in Rye who wants low-maintenance gardens, will search, scroll through photos and save a few businesses. SEO for a landscaper is about being one of those businesses for the work and the parts of the peninsula you want.",
        "This guide covers what local SEO means for a landscaping business, in the order that usually matters most.",
      ],
      sections: [
        { title: "Start with your Google Business Profile", paragraphs: [
          "Searches like \"landscaper Mornington\" or \"landscaping Mount Eliza\" show a map with three businesses first. Those come from Google Business Profiles. Choose the primary category that best describes your business, list each service you offer, and set service areas that match where you want to work. Google says local results depend mainly on relevance, distance and prominence.",
          "Keep the business name exactly as you trade. Google's guidelines don't allow extra keywords or suburbs in the name, and breaking them can get the profile suspended.",
        ], checklist: ["Right primary category.", "Every service listed, from paving to garden design.", "Service areas that match where you want work."] },
        { title: "Photos are your best content", paragraphs: [
          "Landscaping is bought on looks. Add photos of finished projects to your profile and website often, with a line on the job and the suburb, such as \"coastal garden and decking, Mount Martha\". Before and after pairs work especially well. Ask the owner's permission where the property can be identified.",
          "On your website, give your best projects a short write-up: what the client wanted, the site challenges, such as a slope, sandy soil or salt wind, and what you built. That kind of detail is useful to the next customer and gives Google real content to show.",
          "Name image files and add short descriptions that say what the photo shows, such as \"sandstone retaining wall in Mornington\", rather than leaving camera file names. It helps people using screen readers and gives search engines context for each photo.",
        ] },
        { title: "A page for each service", paragraphs: [
          "Garden makeovers, paving, retaining walls, decking, turf, irrigation and garden maintenance attract different customers and searches. Give your most valuable services a page each, explaining what is involved, what affects the price and how long the work usually takes. A single services page listing everything rarely ranks for any of them.",
          "Start with the jobs you most want more of. If retaining walls and full makeovers are worth more to you than mowing, write those pages first.",
        ], checklist: ["Pages for your three to five most valuable services.", "Price factors explained, without making up figures.", "Each page linked from the menu."] },
        { title: "Area pages with real local detail", paragraphs: [
          "The peninsula covers very different places, from Mornington and Mount Eliza to Red Hill and the back beaches. If you want work across several areas, write a few area pages with genuinely local detail: the kinds of blocks and soils you deal with, the projects you do there and how you handle coastal conditions.",
          "Avoid near-identical pages with the suburb name swapped. Google says it aims to show content made to help people, and copies give it little reason to show any of them.",
        ] },
        { title: "Reviews and quick replies", paragraphs: [
          "Ask every happy client for a Google review when the project is finished, ideally by text with a short link and a photo of the result. Ask everyone the same way and never offer anything in return, which Google's review policy doesn't allow. Reply to every review.",
          "Reply to quote requests quickly too. A short form asking for the suburb, the type of work, a rough budget range and photos of the area helps you prioritise the jobs you want and answer faster.",
        ] },
        { title: "Measure the quotes, not the rankings", paragraphs: [
          "Rankings differ from suburb to suburb and day to day, so judge SEO on calls and quote requests from your profile and website, and on the searches Search Console shows bringing visitors. Give new pages a few months before deciding whether they are working.",
          "For an example of local search work for a trade business, our South East Fencer case study shows clicks from Google rising from about 3 a day in August 2025 to more than 20 a day by mid-2026. Seam Media is based on the peninsula: our page on SEO on the Mornington Peninsula explains how we work locally, our page on SEO in Mount Eliza covers landscapers working the streets around our home base, and our landscaper marketing page covers SEO, websites and Google Ads for landscapers. SEO is only one part of it: our guide to marketing for landscapers covers photos, enquiry forms and quiet seasons too.",
        ], links: [{ title: "Marketing for landscapers: the full guide", path: "/blog/marketing-for-landscapers" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "SEO in Mount Eliza", path: "/mount-eliza/seo" }, { title: "Marketing for landscapers", path: "/landscaper-marketing" }, fencerLink] },
      ],
      sources: [googleLocal, googleProfileRules, googleServiceArea, googleHelpful, googleSeoStarter, googleReviewPolicy],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for landscapers", path: "/landscaper-marketing" }, { title: "SEO for tradies", path: "/tradie-seo" }, { title: "SEO and digital marketing agency in Mount Eliza", path: "/mount-eliza" }, packagesLink],
    },
  },
  {
    date: "2026-11-22",
    category: "NDIS & allied health",
    excerpt: "Paediatric therapy marketing in Casey and Cranbourne: what parents look for, clinic and mobile visits, referrers, Ahpra and other professional rules, careful ads and tracking.",
    guide: {
      title: "Paediatric therapy marketing in Casey and Cranbourne: reaching parents",
      path: "/blog/paediatric-therapy-marketing-casey",
      description: "Paediatric therapy marketing in Casey and Cranbourne: what parents check, clinic or mobile, referrers, advertising rules, careful ads and tracking.",
      published: "2026-11-22", modified: "2026-11-22",
      intro: [
        "Casey has many young families, and parents looking for a paediatric OT, speech pathologist, physio or psychologist often start on Google, usually on a phone, sometimes after a teacher or GP has raised a concern. They are often anxious and short on time. The practices that explain clearly who they help, how soon they can see a child and what the first visit involves tend to get the call.",
        "This guide covers how a paediatric therapy practice in Cranbourne, Clyde, Berwick or Narre Warren can reach parents and referrers, within the rules for health advertising.",
      ],
      sections: [
        { title: "Write for the worried parent", paragraphs: [
          "Describe what you help with in the words parents use: \"not talking as much as other kids\", \"finds handwriting hard\", \"struggles with dressing or eating\", \"clumsy or tires quickly\". Then explain which of your therapists helps with that, and what happens at the first appointment.",
          "Answer the practical questions on the same page: ages you see, how parents can pay or be funded, whether a referral is needed, and your current wait time. A dated capacity note saves families from calling a practice that can't see them for months.",
        ], checklist: ["Concerns described in parents' words.", "Ages, funding options and referral needs stated.", "Dated wait time."] },
        { title: "Clinic, home, kinder or school", paragraphs: [
          "Say where you see children. If families come to you, show the address, hours, parking and what the room is like on your Google Business Profile and website. If you visit homes, kindergartens or schools, list the suburbs you reach, such as Cranbourne, Clyde North, Botanic Ridge, Berwick and Narre Warren South, and where your range ends.",
          "Google lets businesses that only visit clients hide their address and set service areas instead. If you do both, keep one profile for the clinic and explain mobile visits on your website.",
        ] },
        { title: "Know which advertising rules apply", paragraphs: [
          "Occupational therapists, physiotherapists and psychologists are registered through Ahpra, so the guidelines for advertising a regulated health service apply to their websites, social media and ads. Those rules restrict testimonials about clinical care and misleading claims, including implied guaranteed outcomes. Speech pathologists are not Ahpra-registered, but consumer law still applies, and Speech Pathology Australia has its own standards for members.",
          "With children involved, be extra careful with photos and stories. Get written permission from parents before showing a child, and never share details that could identify a family without consent. If you provide NDIS supports, the NDIS Code of Conduct also applies.",
        ], checklist: ["Each profession's rules checked.", "No outcome promises or clinical testimonials.", "Written parental consent for any photo or story."] },
        { title: "Build referrals from people parents trust", paragraphs: [
          "GPs, paediatricians, maternal and child health nurses, kindergarten teachers, school wellbeing staff and support coordinators all point families to therapists. Give them a referral page with a short form, what you need, your wait time and a named contact, and acknowledge every referral quickly.",
          "A short, practical note to local kinders and schools about who you see and how to refer can bring more of the right families than advertising. Keep it informative rather than promotional.",
          "Keep referrers in the loop too. With the parent's consent, a brief note confirming the child has been seen helps the referrer trust you with the next family, and it costs only a few minutes.",
        ] },
        { title: "Use ads with care", paragraphs: [
          "If you use Google Ads, run search ads for the services you have capacity for, in the suburbs you serve. Google's personalised advertising policy restricts targeting people based on health, and its healthcare policy has extra rules for some services, so match what parents type rather than trying to target a health audience. Check the search terms report for students and job seekers.",
          "Turn ads down or off when your waitlist is long. Paying for enquiries you can't take helps nobody.",
        ] },
        { title: "Track where families come from", paragraphs: [
          "Ask every new family how they found you and record it, along with referrals by source. After a few months you'll know whether search, particular kinders or schools, or GPs are bringing the families you can help.",
          "Seam Media works with businesses across the south-east. Our page on SEO in Cranbourne explains how we help Casey businesses show up on Google, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Allied health marketing", path: "/allied-health-marketing" }] },
      ],
      sources: [ahpraGuidelines, ahpraBoards, nasrhpMembers, speechPathologyAustralia, googleServiceArea, googlePersonalisedAds, googleHealthAds, ndisCode],
      links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-23",
    category: "Trades",
    excerpt: "Google Ads for plumbers in Dandenong: target the suburbs you can reach in time, bid by job value, block wasted searches, schedule around your hours and count real calls.",
    guide: {
      title: "Google Ads for plumbers in Dandenong: local targeting and job-value bids",
      path: "/blog/google-ads-plumbers-dandenong",
      description: "Google Ads for plumbers in Dandenong: target suburbs you can reach in time, bid by job value, add negatives, schedule ads and track real calls.",
      published: "2026-11-23", modified: "2026-11-23",
      intro: [
        "A plumber in Dandenong works in one of the busiest parts of Melbourne's south-east, with homes, factories and shops from Noble Park to Dandenong South. Google Ads can put you at the top of the page for urgent plumbing searches across that area. It can also spend your budget on clicks from suburbs you can't reach in time, or on searches for jobs you don't do.",
        "This guide covers the local settings that matter most for a Dandenong plumbing business: where your ads show, what you bid for each job, which searches you block and how you count results.",
      ],
      sections: [
        { title: "Target the area you can actually reach", paragraphs: [
          "Set your location targeting to the suburbs or radius you can reach quickly, such as Dandenong, Dandenong North, Noble Park, Keysborough, Springvale, Hallam and Doveton, rather than all of Melbourne. For urgent work, travel time is everything: a customer with a burst pipe in Frankston will hire someone closer.",
          "Check the location option too. Google Ads can show ads to people who are in your area or who show interest in it. For a plumber, people who are actually in or regularly in your area are usually the better choice. Google's help page explains the options.",
        ], checklist: ["Targeting limited to suburbs you can reach fast.", "Location option set to presence, not just interest.", "Ad text that names your area."] },
        { title: "Split urgent and planned jobs", paragraphs: [
          "Emergency searches, such as burst pipes, blocked drains and no hot water, behave differently from planned jobs, such as bathroom renovations, gas appliance installs or hot water replacements. Put them in separate campaigns or ad groups so each gets its own ads, budget and bids.",
          "Write each ad for that situation. An emergency ad should say how quickly you can attend and show your phone number. A planned-job ad can talk about quotes, brands you install and your licence.",
        ] },
        { title: "Bid by what the job is worth", paragraphs: [
          "A hot water replacement or a commercial maintenance contract is worth far more to you than a dripping tap. Set higher bids and budgets for the jobs that pay best, and lower ones, or none, for small jobs you'd rather not chase. If you also do commercial work in Dandenong South's industrial areas, give it its own campaign with its own ads and contact details.",
          "Send each ad to the matching page on your website, not the homepage. Someone who searched for hot water replacement should land on a page about hot water, with your phone number at the top, the brands you install and the suburbs you cover. A focused page usually turns more clicks into calls, which makes every dollar of the budget go further.",
        ] },
        { title: "Block searches that waste money", paragraphs: [
          "Add negative keywords for searches that will never become work: jobs, apprenticeships, courses, DIY, \"how to\", parts and suppliers, and any services you don't offer. Then check the search terms report every week for the first couple of months and add new negatives as they appear.",
          "Use match types deliberately. Broad match can find useful searches you didn't think of, but it needs close watching on a small budget. Phrase and exact match give more control while you learn what works.",
        ], checklist: ["Starter negative list in place before launch.", "Search terms checked weekly.", "Match types chosen deliberately."] },
        { title: "Run ads when someone can answer", paragraphs: [
          "An urgent call that goes to voicemail is wasted money. Use ad scheduling to run your emergency ads only when someone can answer the phone, and lower bids at times you'd struggle to attend. If you offer genuine after-hours service, say so in the ad and make sure the phone is covered.",
        ] },
        { title: "Count calls and forms, not clicks", paragraphs: [
          "Set up conversion tracking for calls from your ads and website, and for completed forms. Google Ads lets you count calls only above a minimum length, which filters out wrong numbers. Without tracking, you can't tell which jobs or suburbs are paying for themselves.",
          "Seam Media manages Google Ads for local trades, with an ad, budget and bid for each type of plumbing job. Our page for a digital marketing agency in Dandenong covers how we work in the area, our page on SEO in Dandenong covers showing up in the local results below the ads, and our plumber marketing page explains our approach, including an enquiry guarantee for new Google Ads clients, with the terms on that page. For the free side of Google, our guide to SEO for plumbers explains how a plumbing business ranks in the map and the results underneath it.",
        ], links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "SEO for plumbers", path: "/blog/seo-for-plumbers" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }] },
      ],
      sources: [googleLocationTargeting, googleNegatives, googleSearchTerms, googleMatchTypes, googleAdSchedule, googleCalls],
      links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2026-11-24",
    category: "NDIS & allied health",
    excerpt: "Marketing for psychologists in Dandenong: clear pages for what you help with, a complete Google profile, Ahpra and Psychology Board rules, referrers, careful ads and tracking.",
    guide: {
      title: "Marketing for psychologists in Dandenong: being easy to find and choose",
      path: "/blog/marketing-psychologists-dandenong",
      description: "Marketing for psychologists in Dandenong: clear service pages, a complete Google profile, Ahpra rules, GP referrals, careful ads and tracking.",
      published: "2026-11-24", modified: "2026-11-24",
      intro: [
        "People looking for a psychologist in Dandenong, Noble Park, Springvale or Keysborough are often searching at a hard moment, sometimes after a GP has suggested it and sometimes after putting it off for months. They want to know quickly whether you help with what they are going through, whether they can get in soon, what it costs and how to start. A practice that answers those questions plainly is easier to choose.",
        "This guide covers how a psychology practice in the Dandenong area can be easy to find and choose, within the rules that apply to advertising a regulated health service.",
      ],
      sections: [
        { title: "Say who you help, in plain words", paragraphs: [
          "Describe what you help with in the words people use, not only clinical terms: \"feeling anxious all the time\", \"low mood\", \"grief\", \"relationship problems\", \"stress at work\", \"teenager struggling at school\". Give the main areas their own page, explaining who on your team works with that concern and what the first session involves.",
          "Add a short profile for each psychologist with their areas of interest, the ages they see, session types (in person, telehealth or both) and any languages other than English they work in. Many people choose a person, not a practice, so this is often the most-read part of the site.",
        ], checklist: ["A page for each main area you help with.", "A profile for each psychologist, with languages and session types.", "Plain words first, clinical terms second."] },
        { title: "Answer the practical questions up front", paragraphs: [
          "Put fees, any rebate or funding options you work with, what referral is needed and how to book on one easy-to-find page. Add a dated note on current wait times, so people don't call a practice that can't see them for months.",
          "Be clear that your practice is not a crisis service, and give the numbers to call instead: 000 in an emergency and Lifeline on 13 11 14. Someone in distress who lands on your site should never have to search for that.",
        ], checklist: ["Fees, funding options and referral needs on one page.", "Dated wait time.", "Crisis numbers on every contact page."] },
        { title: "Make your Google Business Profile do the first job", paragraphs: [
          "Many people find a practice on Google Maps before they see a website. Choose the right primary category, list your services, add accurate hours and show the address, parking and accessibility details for your rooms. Photos of the waiting room and entrance help people feel prepared, especially for a first visit. Never use photos of clients.",
          "Reviews need care. Ahpra's guidance says practitioners are not expected to remove unsolicited reviews on sites they don't control, but you must not quote reviews about clinical care in your own advertising. When you reply to a review, never confirm that the reviewer is or was a client: keep replies short, polite and general.",
        ] },
        { title: "Know the advertising rules", paragraphs: [
          "Psychologists are registered through Ahpra and the Psychology Board of Australia, so the guidelines for advertising a regulated health service apply to your website, social media, Google profile and ads. They prohibit misleading claims, testimonials about clinical care and anything that creates unreasonable expectations of benefit, such as promising that therapy will fix a problem within a set number of sessions.",
          "Be precise with titles. Only describe someone as a clinical psychologist, or with another area of practice endorsement, if they hold that endorsement, which anyone can check on the public register. Keep qualifications and memberships accurate and current on every profile.",
        ], checklist: ["No outcome promises or clinical testimonials.", "Endorsed titles only where the register shows them.", "Profiles checked whenever someone joins or leaves."] },
        { title: "Make referring easy for GPs and others", paragraphs: [
          "GPs, paediatricians, school wellbeing staff, employers and NDIS support coordinators all send people to psychologists. Give them a referral page that says what you need, how to send it securely, who sees which concerns and your current wait time, with a named contact.",
          "Acknowledge each referral promptly and, with the client's consent, let the referrer know they have been seen. A referrer who hears back is far more likely to send the next person.",
        ] },
        { title: "Use ads carefully and track enquiries", paragraphs: [
          "If you advertise on Google, use search ads for the services you have capacity for, in the suburbs you serve. Google's personalised advertising policy restricts targeting people based on health conditions, so match what people type rather than trying to reach a health audience. Check the search terms report for students, job seekers and searches you don't help with, and pause ads when your waitlist is full.",
          "Ask every new client how they found you and record referrals by source. After a few months you'll know whether search, GPs or other referrers bring the people you can help. Seam Media works with businesses across the south-east: our page for a digital marketing agency in Dandenong explains how we help local businesses get found, our page on SEO in Dandenong covers local search for practices in the area, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }] },
      ],
      sources: [ahpraGuidelines, psychologyBoard, ahpraAdvertising, googlePersonalisedAds, googleHealthAds, googleSearchTerms],
      links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-25",
    category: "Trades",
    excerpt: "SEO for roofers in Frankston: a Google profile set up for leak calls, a page for each roofing job, honest area pages, project photos, reviews and tracking real calls.",
    guide: {
      title: "SEO for roofers in Frankston: showing up for leaks and re-roofs",
      path: "/blog/seo-roofers-frankston",
      description: "SEO for roofers in Frankston: Google profile, a page for each roofing job, real area pages, project photos, reviews and tracking calls, not rankings.",
      published: "2026-11-25", modified: "2026-11-25",
      intro: [
        "Roofing work comes from two very different searches. One is the homeowner in Seaford or Carrum Downs with water coming through the ceiling after a storm, phone in hand, calling the first roofer that looks local and reliable. The other is the homeowner in Frankston South or Mount Eliza planning a re-roof or restoration, who will compare several roofers over weeks before asking for quotes.",
        "SEO for a roofer in Frankston means showing up well for both. This guide covers the Google Business Profile, website pages, photos, reviews and tracking that matter most.",
      ],
      sections: [
        { title: "Set up your Google profile for leak calls", paragraphs: [
          "Urgent roofing searches like \"roof leak repair Frankston\" or \"roofer near me\" show the map results first, and those come from your Google Business Profile. Choose the primary category that best fits your business, list every service you offer and set real service areas, such as Frankston, Seaford, Carrum Downs, Langwarrin, Skye and Frankston South.",
          "Keep your business name exactly as you trade. Adding suburbs or keywords to the name breaks Google's guidelines and can get the profile suspended. Add your hours honestly, and if you take storm calls out of hours, make sure someone actually answers.",
        ], checklist: ["Correct primary category and full service list.", "Real service areas that match your website.", "Business name exactly as you trade."] },
        { title: "Give each roofing job its own page", paragraphs: [
          "Leak repairs, storm damage, re-roofing, roof restoration, Colorbond roofing, and gutters and downpipes are different searches with different customers. A page for each lets you explain what the job involves, signs that it is needed, what affects the cost and how quickly you can attend.",
          "Write each page for the person in that situation. Someone with a leak wants to know you can come soon and stop the water getting in. Someone planning a re-roof wants to see finished roofs, materials you work with and how you manage the job from quote to clean-up.",
        ], checklist: ["One page for each high-value roofing job.", "Answer the questions customers ask on the phone.", "Phone number at the top of the urgent pages."] },
        { title: "Cover your areas without copying pages", paragraphs: [
          "It is tempting to make a page for every suburb with the name swapped in. Near-identical pages give Google little reason to show them. Write fewer area pages with real local detail: jobs you have done there, the kinds of homes and roofs common in that area, and how quickly you can usually get there.",
          "Link each area page to your service pages, and keep the areas consistent with your Google profile.",
          "If you travel further afield, such as Mornington or Cranbourne, but only for bigger jobs, say that on the page: \"re-roofs and restorations across the Mornington Peninsula, leak repairs in Frankston and nearby suburbs\". It tells customers what to expect and keeps urgent calls within reach.",
        ] },
        { title: "Show finished roofs and your credentials", paragraphs: [
          "Roofing sells on proof. Add before and after photos of your own jobs, with the suburb and what was done, to your website and your Google profile. Ask the homeowner's permission first and avoid showing house numbers. A few short project write-ups do more than a long list of claims.",
          "Show your registration or licence details where they apply, and your insurance, near the top of your service pages. Homeowners check those before letting someone on their roof.",
          "Short videos work well too. A quick walk around a finished roof, filmed safely, gives homeowners a better sense of your work than a single photo, and it suits both your website and your Google profile.",
        ], links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }] },
        { title: "Ask for reviews the right way", paragraphs: [
          "Ask every happy customer for a Google review, ideally with a short link sent by text once the job is finished. Google's policies don't allow offering discounts or gifts for reviews, or asking only happy customers in a way that filters out the rest. Reply to every review calmly, including the occasional negative one.",
          "Read your reviews for patterns. If several customers mention how tidy you left the site or how quickly you came out after a storm, lead with those points on your pages, because they are what your next customer cares about.",
        ] },
        { title: "Track calls, not rankings", paragraphs: [
          "Rankings change from suburb to suburb and day to day, so a single ranking report can mislead. Track calls and quote requests from your profile and website, and check Search Console each month to see which searches and pages bring visitors. Over three to six months those numbers show whether the work is paying off.",
          "Seam Media does local SEO for trades across the Mornington Peninsula and south-east. Our page on SEO in Frankston explains how we help local businesses show up on Google, our pages on SEO in Mount Eliza and SEO on the Mornington Peninsula cover roofers working further down the peninsula, and our roofer marketing page covers websites, Google Maps and Google Ads for roofers, including an enquiry guarantee for new Google Ads clients, with the terms on that page. For roofers outside Frankston, our guide to marketing and SEO for roofing companies covers the same ground without the local detail. Roof plumbers who also take general plumbing work can use our guide to SEO for plumbers for those jobs.",
        ], links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "SEO in Mount Eliza", path: "/mount-eliza/seo" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Local SEO for tradies", path: "/blog/seo-for-tradies" }, { title: "SEO for roofing companies", path: "/blog/marketing-for-roofers" }, { title: "Marketing for roofers", path: "/roofer-marketing" }, { title: "SEO for plumbers", path: "/blog/seo-for-plumbers" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleProfileRules, googleReviews, googleReviewPolicy, googleSeoStarter],
      links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for roofers", path: "/roofer-marketing" }, fencerLink, packagesLink],
    },
  },
  {
    date: "2026-11-26",
    category: "NDIS & allied health",
    excerpt: "What a website for an NDIS provider in Cranbourne needs: clear supports and service areas, dated capacity, registration details, accessibility and a referral path for coordinators.",
    guide: {
      title: "Website for NDIS providers in Cranbourne: what Casey families and coordinators look for",
      path: "/blog/website-ndis-providers-cranbourne",
      description: "A website for NDIS providers in Cranbourne: clear supports, service areas, dated capacity, registration details, accessibility and easy referrals.",
      published: "2026-11-26", modified: "2026-11-26",
      intro: [
        "An NDIS provider's website in Cranbourne has several audiences at once. Participants and families want to know whether you can help and when. Support coordinators and plan managers want to know what you offer, whether you have capacity and how to refer. Many will look at your site on a phone, and some will use a screen reader or need larger text.",
        "This guide covers what a website for an NDIS provider in the City of Casey needs, so the right people can find you, trust you and get in touch.",
      ],
      sections: [
        { title: "Say exactly what you offer and where", paragraphs: [
          "List the supports you provide in plain language, with a short page for each main one, such as daily living support, community access, therapy supports or support coordination. Say who each support suits and what the first step is.",
          "Lead with what the support looks like day to day, such as help with shopping and cooking or getting to a weekly class, and put the formal NDIS name underneath. Participants and families don't always know the official terms.",
          "Name the suburbs you cover, such as Cranbourne, Cranbourne East, Clyde North, Botanic Ridge, Lynbrook and Narre Warren South, and be honest about where your range ends. If you work from an office, give the address, parking and access details. If you visit people at home, say so and set matching service areas on your Google Business Profile.",
        ], checklist: ["A page for each main support.", "Suburbs covered, and where your range ends.", "The same areas on your website and Google profile."] },
        { title: "Show current capacity, with a date", paragraphs: [
          "Support coordinators spend a lot of time calling providers who turn out to be full. A short, dated capacity note, such as \"Taking new participants for community access in Cranbourne and Clyde North, updated 26 November\", saves everyone time and makes you the provider they call first next time.",
          "If you are full for a support, say so and offer a waitlist or another way to stay in touch, rather than leaving the page silent.",
          "Coordinators also value knowing what you can't do. A line saying which supports or locations you don't cover helps them refer elsewhere quickly, and they will remember you for being straight with them.",
        ] },
        { title: "Be clear about registration and how people can use you", paragraphs: [
          "Say whether you are a registered NDIS provider and, if so, which supports you are registered to deliver. This matters because participants whose plans are managed by the NDIA can only use registered providers, while self-managed and plan-managed participants can choose. A clear line on your site answers that question before anyone has to ask.",
          "Registered providers must meet the NDIS Practice Standards, and every provider and worker must follow the NDIS Code of Conduct, which includes acting with integrity, honesty and transparency. Your website is part of that: describe your supports accurately and never pressure or offer incentives to sign up.",
        ], checklist: ["Registration status stated plainly.", "Registered supports listed if registered.", "No pressure, incentives or overstated claims."] },
        { title: "Make the site accessible", paragraphs: [
          "Build to the Web Content Accessibility Guidelines (WCAG): good colour contrast, text that can be enlarged, headings in order, descriptive link text, images with alt text, captions on videos and forms that work with a keyboard and screen reader. Test it on a phone, because that is how most people will see it.",
          "Write in plain language and keep pages short. If you can, offer an Easy Read version of key information, such as your services and how to make a complaint, and list other ways to contact you, such as phone, text or email.",
        ], checklist: ["WCAG basics checked on every template.", "Plain-language pages, with Easy Read where you can.", "Several ways to get in touch."], links: [{ title: "The full NDIS website checklist", path: "/blog/ndis-provider-website-checklist" }] },
        { title: "Give coordinators a referral path", paragraphs: [
          "Make a referral page for support coordinators, plan managers and allied health professionals. Include a short form, the information you need, how quickly you respond and a named contact. Then acknowledge every referral promptly, even when the answer is that you are full.",
          "Use photos and stories only with written consent, and never share details that could identify a participant without it.",
        ] },
        { title: "Help Google find you, and track enquiries", paragraphs: [
          "Give each page a clear title and heading that names the support and the area, keep your Google Business Profile complete, and link your support pages from the homepage. Then record where each enquiry came from, whether a coordinator, Google or word of mouth, so you know what is working.",
          "Keep the site current. Old staff lists, an out-of-date capacity note or a broken form tell visitors nobody is minding the business. A monthly reminder to update the capacity note and test the form takes ten minutes.",
          "Seam Media builds websites and runs local search for providers across the south-east. Our page on SEO in Cranbourne explains how we help Casey businesses show up on Google, and our NDIS marketing page covers websites, Google Maps and Google Ads for providers, including a written 60-day review for new Google Ads clients, with the details on that page. If you also support participants around Dandenong, our page on SEO in Dandenong covers how we work in that area.",
        ], links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "SEO in nearby Dandenong", path: "/dandenong/seo" }, { title: "NDIS provider marketing", path: "/ndis-marketing" }] },
      ],
      sources: [ndisPracticeStandards, ndisCode, wcag, googleServiceArea, googleTitleLinks],
      links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "SEO in nearby Dandenong", path: "/dandenong/seo" }, { title: "NDIS provider marketing", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-27",
    category: "Trades",
    excerpt: "Google Ads for landscapers in Frankston: target the suburbs you work in, put budget on makeovers and hardscaping, land on photo-rich pages, block wasted searches and track quotes.",
    guide: {
      title: "Google Ads for landscapers in Frankston: planned jobs and local targeting",
      path: "/blog/google-ads-landscapers-frankston",
      description: "Google Ads for landscapers in Frankston: local targeting, budget on bigger jobs, photo-rich landing pages, negative keywords and tracking quotes.",
      published: "2026-11-27", modified: "2026-11-27",
      intro: [
        "Landscaping is mostly planned work. A homeowner in Frankston South or Langwarrin thinking about a backyard makeover, new paving or a retaining wall will usually look at several landscapers, scroll through their photos and ask two or three for quotes. Google Ads can put you in front of them at the moment they start searching, but only if the ads, pages and settings are built around the jobs you actually want.",
        "This guide covers the settings that matter most for a landscaping business around Frankston: where your ads show, which jobs get the budget, where the clicks land and how you count results.",
      ],
      sections: [
        { title: "Target the suburbs you want to work in", paragraphs: [
          "Set your location targeting to the suburbs or radius you are happy to travel to, such as Frankston, Frankston South, Langwarrin, Carrum Downs, Seaford, Skye and Mount Eliza, rather than all of Melbourne. A landscaping job runs for days or weeks, so travel time matters.",
          "Check the location option as well. Google Ads can show ads to people in your area or to people who show interest in it. For a local landscaper, people who are actually in, or regularly in, your area are usually the better choice. Google's help page explains the difference.",
        ], checklist: ["Targeting limited to the suburbs you want.", "Location option set to presence, not just interest.", "Ad text that names your area."] },
        { title: "Put the budget on the bigger jobs", paragraphs: [
          "A full backyard makeover or a run of retaining walls is worth far more than mowing or a one-off tidy-up. Split your campaigns or ad groups by job type, such as garden design and makeovers, paving and retaining walls, decking, and turf, so each gets its own ads, budget and bids.",
          "Give the most budget to the jobs that pay best and that you have the crew for. Small maintenance work can usually be left to your Google Business Profile and word of mouth.",
          "Write ads that match each job. A paving ad can mention the materials you lay and link to your paving gallery, while a makeover ad can talk about design and managing the whole project. Ads that match the search usually attract more of the right clicks.",
        ] },
        { title: "Send clicks to pages full of your work", paragraphs: [
          "Landscaping sells on photos. Send each ad to the matching page on your website, not the homepage: a paving ad to a page of paving jobs, a makeover ad to finished backyards. Show the suburb, what was done and, where you can, before and after photos taken with the owner's permission.",
          "Keep a short quote form near the top, asking for name, phone, suburb, the type of job and a rough timeframe, with an option to upload a photo of the yard. Make the phone number tap-to-call on mobile.",
        ], checklist: ["One landing page per job type.", "Recent project photos on every page.", "Short quote form with photo upload."], links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }] },
        { title: "Block searches that waste money", paragraphs: [
          "Add negative keywords before you launch for searches that will never become work: jobs, apprenticeships, courses, DIY, \"how to\", landscape supplies, plants, soil, mulch and services you don't offer. Then check the search terms report every week for the first couple of months and add new negatives as they appear.",
          "Use match types deliberately. Broad match can find useful searches you hadn't thought of, but it needs watching closely on a small budget. Phrase and exact match give more control while you learn which searches turn into quotes.",
        ], checklist: ["Starter negative list in place before launch.", "Search terms checked weekly.", "Match types chosen deliberately."] },
        { title: "Plan around the season and your capacity", paragraphs: [
          "Demand for outdoor work tends to rise as people plan for the warmer months, and your crew's calendar fills accordingly. When you are booked out for weeks, lower your budget or say so in your ads, rather than paying for enquiries you can't take on. When the calendar has gaps, lift it again.",
          "Ad scheduling can also help. Show ads mainly when someone can answer the phone or reply to quote requests quickly, because an enquiry answered the same day is far more likely to become a job than one answered next week.",
        ] },
        { title: "Count quote requests, not clicks", paragraphs: [
          "Set up conversion tracking for completed quote forms and for calls from your ads and website, counting only calls above a minimum length. Then note which enquiries became jobs. After a few months you will know which job types and suburbs pay for themselves.",
          "Give it time. Landscaping enquiries often take weeks to turn into a signed job, so judge the campaign on quote requests and jobs won over two or three months, not on the first fortnight.",
          "Seam Media manages Google Ads for local trades. Our page on digital marketing in Frankston explains how we work with local businesses, our page on SEO in Frankston covers showing up in the unpaid results and on Google Maps as well, and our landscaper marketing page covers websites, Google Maps and Google Ads for landscapers, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
          "For the same settings worked through for another local trade, see our guide to Google Ads in Frankston for electricians. For everything around the ads, from project photos to following up quotes, see our guide to marketing for landscapers.",
        ], links: [{ title: "Marketing for landscapers: the full guide", path: "/blog/marketing-for-landscapers" }, { title: "Digital marketing in Frankston", path: "/frankston" }, { title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for landscapers", path: "/landscaper-marketing" }, { title: "Google Ads in Frankston for electricians", path: "/blog/google-ads-electricians-frankston" }] },
      ],
      sources: [googleLocationTargeting, googleNegatives, googleSearchTerms, googleMatchTypes, googleAdSchedule, googleCalls],
      links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Marketing for landscapers", path: "/landscaper-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2026-11-28",
    category: "NDIS & allied health",
    excerpt: "Podiatry marketing on the Mornington Peninsula: pages for the problems people search, clinics and home visits across the peninsula, funding info, Ahpra rules, referrers and tracking.",
    guide: {
      title: "Podiatry marketing on the Mornington Peninsula: clinics, home visits and referrals",
      path: "/blog/podiatry-marketing-mornington-peninsula",
      description: "Podiatry marketing on the Mornington Peninsula: pages for common problems, clinic and home visits, funding info, Ahpra rules, referrers and tracking.",
      published: "2026-11-28", modified: "2026-11-28",
      intro: [
        "People find a podiatrist on the Mornington Peninsula in a few different ways. A runner in Mount Martha searches for heel pain treatment. A parent in Mornington looks for someone to check a child's feet. A family member in Rosebud looks for a podiatrist who visits an older parent at home. A GP or home care provider refers a client with diabetes for regular foot checks.",
        "Each of them needs different information, across a long region where travel time matters. This guide covers how a podiatry practice on the peninsula can be easy to find and choose, within the rules for health advertising.",
      ],
      sections: [
        { title: "Write pages for the problems people search", paragraphs: [
          "People search for the problem, not the profession: \"heel pain\", \"ingrown toenail\", \"orthotics\", \"diabetic foot check\", \"sports injury\", \"kids' feet\". Give the main ones their own page, explaining who on your team helps with it, what the first appointment involves and how to book.",
          "Keep the explanations factual and calm. A page that clearly explains what happens at an assessment is more reassuring than one full of promises.",
          "Add a short profile for each podiatrist with their areas of interest, such as sports, children's feet or diabetes care, and which clinics or areas they cover. People often choose a practitioner they feel suits them, and referrers like to know who they are sending a client to.",
        ], checklist: ["A page for each main problem or service.", "What the first appointment involves.", "Booking options on every page."] },
        { title: "Be clear about clinics and home visits", paragraphs: [
          "The peninsula is long, and people want someone close. If you have clinics, give each real location its own Google Business Profile with accurate hours, parking and access details. If you visit people at home or in aged care, list the areas you cover, such as Mornington, Mount Martha, Dromana, Rosebud, Hastings and Somerville, and say where your range ends.",
          "Google lets businesses that only visit clients hide their address and set service areas instead. If you do both, keep one profile per clinic and explain home visits on your website.",
          "For home visits, explain how booking works, how far ahead you are booked and what the client needs to have ready, such as a chair, good light and any referral paperwork. Families arranging care for a parent value knowing this before they call.",
        ] },
        { title: "Explain how people can pay", paragraphs: [
          "Many podiatry clients are funded through more than one source. If you see clients under GP-referred Medicare plans, the Department of Veterans' Affairs, the NDIS, home care packages or private health cover, say which ones you accept and what the client needs to bring or arrange first. Keep the details current, and link to the official source rather than rewording the rules yourself.",
          "List your standard fees or price ranges where you can. Clear pricing saves phone calls and builds trust.",
        ], checklist: ["Funding options you accept, listed plainly.", "What clients need to bring.", "Fees or price ranges where possible."] },
        { title: "Know the advertising rules", paragraphs: [
          "Podiatrists are registered through Ahpra and the Podiatry Board of Australia, so the guidelines for advertising a regulated health service apply to your website, Google profile, social media and ads. They prohibit misleading claims, testimonials about clinical care and anything that creates unreasonable expectations, such as \"pain gone in one visit\".",
          "Use before and after photos with care and written consent, and make sure they are genuine and not misleading. Google reviews you don't control can stay, but don't quote clinical reviews in your own advertising.",
        ], checklist: ["No outcome promises or clinical testimonials.", "Written consent for any photo.", "Accurate qualifications on every profile."] },
        { title: "Build referrals from the people who send clients", paragraphs: [
          "GPs, diabetes educators, aged care and home care providers, physios and local sports clubs all send people to podiatrists. Give them a referral page with a short form, what you need, how quickly you can see new clients and which areas you visit, with a named contact. Acknowledge every referral promptly.",
          "Many referrers prefer a phone call or secure email to a web form, so list those options too. Where the client agrees, a short note back after the first appointment helps the referrer trust you with the next person.",
        ] },
        { title: "Use ads carefully and track where clients come from", paragraphs: [
          "If you run Google Ads, use search ads for the services you have capacity for, in the areas you cover. Google's personalised advertising policy restricts targeting people based on health conditions, so match what people type instead. Ask every new client how they found you and record referrals by source.",
          "Seam Media is an SEO agency in Mount Eliza that works with businesses across the Mornington Peninsula. Our page on SEO on the Mornington Peninsula explains how we help local businesses show up on Google, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO agency in Mount Eliza", path: "/mount-eliza" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }] },
      ],
      sources: [ahpraGuidelines, podiatryBoard, ahpraAdvertising, googleServiceArea, googlePersonalisedAds, googleHealthAds],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-11-29",
    category: "Trades",
    excerpt: "What a builder's website in Mount Eliza needs: real project pages, registration details, a clear process, an enquiry form that qualifies leads and tracking where enquiries come from.",
    guide: {
      title: "Website for builders in Mount Eliza: showing peninsula homeowners your work",
      path: "/blog/website-builders-mount-eliza",
      description: "A website for builders in Mount Eliza: real project pages, registration details, a clear process, a qualifying enquiry form and tracking.",
      published: "2026-11-29", modified: "2026-11-29",
      intro: [
        "Homeowners in Mount Eliza planning an extension, renovation or new home rarely call the first builder they find. They look at websites and Google profiles for weeks, compare finished projects, check registration and reviews, and then contact two or three builders. Your website is where most of that comparison happens.",
        "This guide covers what a builder's website needs to win that comparison on the Mornington Peninsula, and how to tell whether it is bringing the right enquiries.",
      ],
      sections: [
        { title: "Lead with the work you want more of", paragraphs: [
          "Start the homepage with the types of project you want, such as extensions, renovations, new homes or knockdown rebuilds, and the areas you build in, such as Mount Eliza, Mornington, Mount Martha and Frankston South. Give each project type its own page, explaining what you do, how you work and what homeowners should think about first.",
          "If you don't take small jobs, say so politely. It saves you time and helps the right homeowners recognise you as a fit.",
          "Answer the questions homeowners ask while planning: how long an extension usually takes, whether they can stay in the house, which approvals are likely and how you handle variations. Those answers are what people search for, and they show you know the work.",
        ] },
        { title: "Make project pages your best pages", paragraphs: [
          "A builder's website has one main job: prove you have done this before. Give each finished project a page with good photos, the suburb, the brief, what made it tricky, such as a sloping block, a coastal site or living in the house during the works, and how you handled it.",
          "Ask clients' permission before publishing, avoid showing house numbers, and add a short quote from the owner only with their consent. Ten honest project pages do more than a gallery of unlabelled photos.",
        ], checklist: ["A page for each finished project.", "Suburb, brief and challenge described.", "Permission from each owner."] },
        { title: "Show registration and insurance clearly", paragraphs: [
          "The Building and Plumbing Commission says homeowners need a registered builder for domestic building work worth more than $10,000, and that registered practitioners carry a photo ID card showing their category of registration. Homeowners who know this will look for it.",
          "Show your registration details and insurance near the top of your project and contact pages, and explain in plain language what happens at contract stage. It answers questions before they're asked and sets you apart from anyone who hides those details.",
        ] },
        { title: "Explain your process", paragraphs: [
          "Most homeowners have never built before and worry about the unknowns. A clear process page, from first meeting and site visit through design, permits, contract, building and handover, helps them picture working with you. Give honest timeframe ranges and explain what can change them.",
          "Say who they will deal with at each stage, how often you will update them and how changes are handled once building starts. Communication is one of the things homeowners worry about most, and a clear answer helps them choose.",
          "Avoid fixed prices or timeframes you can't promise for every job. Explain instead what affects cost, such as size, site conditions, finishes and approvals.",
        ], checklist: ["Step-by-step process page.", "Honest timeframe ranges.", "What affects cost, without fixed promises."] },
        { title: "Ask the right questions in the enquiry form", paragraphs: [
          "A builder's enquiry form can do some early qualifying. Ask for name, phone, suburb, project type, rough budget range, when they hope to start and whether they have plans or permits yet. Keep it to one short page, and say when you will be in touch.",
          "Put your phone number and the form on every project page as well as the contact page, because that is where homeowners decide to get in touch.",
          "Reply quickly, even if only to book a call. A homeowner who has contacted three builders often goes with the first one who gets back with a clear next step.",
        ] },
        { title: "Get the basics right for Google, and track enquiries", paragraphs: [
          "Give each page a clear title and heading that names the project type and area, make sure the site loads quickly on a phone, and link your project and service pages from the menu. Keep your Google Business Profile complete, with project photos and genuine reviews. Then record where each enquiry came from and which became jobs.",
          "Search Console, which is free, shows which searches bring people to each page. Check it monthly, and when a project page starts appearing for searches in a suburb you want more work in, add another project from that area.",
          "Seam Media builds websites and runs local search for builders across the peninsula. Our page for a digital marketing agency in Mount Eliza explains how we work with local businesses, our page on SEO on the Mornington Peninsula covers how builders can show up for searches in the towns they build in, and our builder marketing page covers websites, Google Maps and Google Ads for builders, including an enquiry guarantee for new Google Ads clients, with the terms on that page. Builders who also do commercial or contract work can read our page on marketing for construction companies in Melbourne.",
        ], links: [{ title: "Digital marketing agency in Mount Eliza", path: "/mount-eliza" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for builders", path: "/builder-marketing" }, { title: "Marketing for construction companies in Melbourne", path: "/construction-marketing" }] },
      ],
      sources: [bpcEngagingBuilder, googleHelpful, googleTitleLinks, googleSeoStarter],
      links: [{ title: "Digital marketing agency in Mount Eliza", path: "/mount-eliza" }, { title: "Marketing for builders", path: "/builder-marketing" }, { title: "Web design in Mount Eliza", path: "/mount-eliza/web-design" }, packagesLink],
    },
  },
  {
    date: "2026-11-30",
    category: "NDIS & allied health",
    excerpt: "Speech pathology marketing in Dandenong: pages in families' words, clinic, school and telehealth options, the right professional rules, referrers, careful ads and tracking.",
    guide: {
      title: "Speech pathology marketing in Dandenong: reaching families and schools",
      path: "/blog/speech-pathology-marketing-dandenong",
      description: "Speech pathology marketing in Dandenong: pages in families' words, where you see clients, the right professional rules, referrers, ads and tracking.",
      published: "2026-11-30", modified: "2026-11-30",
      intro: [
        "Families in Dandenong, Noble Park, Springvale and Keysborough often look for a speech pathologist after a kinder teacher, maternal and child health nurse or GP raises a concern. Adults and their families search too, after a stroke or for help with voice or swallowing. Most start on Google, on a phone, and want to know quickly whether you can help, where and when.",
        "This guide covers how a speech pathology practice in the Dandenong area can reach families, schools and referrers, and which professional rules apply.",
      ],
      sections: [
        { title: "Describe what you help with in families' words", paragraphs: [
          "Parents rarely search for clinical terms. They type \"toddler not talking\", \"child stutters\", \"can't say some sounds\" or \"struggling with reading\". Give the main areas their own page, explaining who you help, what the first appointment involves and what parents can expect.",
          "If you see adults, give that work its own pages too, such as speech and language after a stroke, voice and swallowing, so those searches don't land on a children's page.",
          "Short, practical explanations help too, such as what happens at an assessment, how families can practise at home between sessions and how therapy is usually scheduled at your practice. Keep them general and avoid promising results.",
        ], checklist: ["A page for each main area, in everyday words.", "Separate pages for adult services.", "What the first appointment involves."] },
        { title: "Say where and how you see people", paragraphs: [
          "Explain whether you see clients in a clinic, at kinder or school, at home or by telepractice, and list the suburbs you reach, such as Dandenong, Noble Park, Springvale, Keysborough, Doveton and Endeavour Hills. If you have a clinic, keep its Google Business Profile complete with hours, parking and access details.",
          "If you offer telepractice, explain what families need, such as a laptop or tablet and a quiet space, and which services suit it.",
          "If any of your speech pathologists work in languages other than English, or you regularly work with interpreters, say so on the relevant pages. For many local families, that is the deciding detail.",
        ] },
        { title: "Answer the practical questions", paragraphs: [
          "Put fees, the funding options you work with, whether a referral is needed and how to book on one easy-to-find page. Add a dated note on current wait times for each service. Families often contact several practices at once and choose the one that can see their child soonest.",
          "Explain how you keep families informed, such as written goals after the assessment and regular progress updates, so parents know what they are signing up for.",
        ], checklist: ["Fees and funding options on one page.", "Referral requirements stated.", "Dated wait times."] },
        { title: "Know which rules apply", paragraphs: [
          "Speech pathologists are not registered through Ahpra, so the Ahpra advertising guidelines don't apply to speech pathology in the way they do to physios or OTs. Speech pathology is self-regulated: Speech Pathology Australia sets standards and a code of ethics for its members, and it is a member of the National Alliance of Self Regulating Health Professions. Consumer law still applies to every claim you make.",
          "If your practice also includes Ahpra-registered professions, such as occupational therapists or psychologists, their advertising rules apply to their pages. If you provide NDIS supports, the NDIS Code of Conduct applies too. Avoid outcome promises, and get written consent from parents before using any photo or story about a child.",
        ], checklist: ["Rules checked for each profession in the practice.", "No outcome promises.", "Written parental consent for photos and stories."] },
        { title: "Build referrals from kinders, schools and GPs", paragraphs: [
          "Maternal and child health nurses, kinder and school staff, GPs, paediatricians and support coordinators send many families to speech pathologists. Give them a referral page with a short form, what you need, your current wait times and a named contact.",
          "Acknowledge every referral promptly and, with the parent's consent, let the referrer know the child has been seen. A short, practical note to local kinders about who you see and how to refer can bring more of the right families than advertising.",
          "Keep a simple record of referrals by source each month. If one kinder or GP clinic sends many families, a thank-you and an update on your wait times keeps that relationship strong.",
        ] },
        { title: "Use ads carefully and track where families come from", paragraphs: [
          "If you run Google Ads, use search ads for services you have capacity for, in the suburbs you serve. Google's personalised advertising policy restricts targeting people based on health, so match what parents type instead. Check the search terms report for students and job seekers, and pause ads when your waitlist is long. Ask every new family how they found you.",
          "Seam Media works with businesses across the south-east. Our page on SEO in Dandenong explains how we help local businesses show up on Google, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page. If you also want help with social content or a new website, our Dandenong marketing agency page shows how the pieces fit together.",
        ], links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing agency in Dandenong", path: "/dandenong" }, { title: "Allied health marketing", path: "/allied-health-marketing" }] },
      ],
      sources: [speechPathologyAustralia, nasrhpMembers, ahpraBoards, ndisCode, googlePersonalisedAds, googleSearchTerms],
      links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing agency in Dandenong", path: "/dandenong" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-01",
    category: "Trades",
    excerpt: "SEO for builders in Frankston: a page for each project type, project pages by suburb, a complete Google Business Profile, registration shown clearly, honest reviews and tracking which searches bring enquiries.",
    guide: {
      title: "SEO for builders in Frankston: getting found for new homes, extensions and renovations",
      // 28 Dec 2026: search title without Frankston, because this guide was showing at 50-90 for the "seo frankston" searches that /frankston/seo answers.
      seoTitle: "SEO for Builders: extensions, rebuilds and new homes",
      path: "/blog/seo-builders-frankston",
      description: "SEO for builders in Langwarrin, Frankston South and nearby: a page per project type, suburb project pages, Google Maps, registration, reviews and tracking.",
      published: "2026-12-01", modified: "2026-12-28",
      intro: [
        "A homeowner in Frankston South planning a second storey, or a couple in Langwarrin looking at a knockdown rebuild, usually starts with Google. They search for the project, often with a suburb, and spend weeks reading builders' websites and Google profiles before they make a call. The builders who show up in those searches, with real work to look at, get onto the shortlist.",
        "This guide covers the parts of SEO that matter most for a building business around Frankston: what pages to build, how Google Maps fits in and how to tell whether any of it is bringing enquiries.",
      ],
      sections: [
        { title: "SEO in Langwarrin and Frankston South: where a builder should start", paragraphs: [
          "Start with three things: a page for each type of project you want, a finished job from Langwarrin or Frankston South you can show, and a Google Business Profile with a service area that matches where you really build. Google's local results are based mainly on relevance, distance and prominence, so a builder based nearby with clear, specific pages gives Google more to work with than one long list of suburbs.",
          "You don't need a separate page for every suburb. One strong extensions page linked to a real Langwarrin project says more than five near-identical suburb pages, which Google's spam policies treat as doorway pages.",
          "This guide is for builders doing the work themselves. If you run another kind of business in Langwarrin or Frankston, or want it done for you, our Frankston SEO page is the better place to start.",
        ], checklist: ["One page per project type.", "One finished local project to show.", "A service area that matches where you build."], links: [{ title: "SEO in Frankston and Langwarrin", path: "/frankston/seo" }] },
        { title: "Give each project type its own page", paragraphs: [
          "People search for the job, not the trade: \"home extensions Frankston\", \"second storey additions\", \"knockdown rebuild builder\", \"bathroom renovation\". A single services page that lists everything gives Google very little to match. Give each type of project you want more of its own page, with a clear heading that names the project and the area.",
          "On each page, explain what the project usually involves, what affects cost and time, which approvals are often needed and how you handle living in the house during the works. Those are the questions homeowners type into Google while they are planning, and answering them well is what makes a page worth ranking.",
          "If you don't take small jobs or only build in certain suburbs, say so. It saves time on both sides and helps the right homeowners recognise you.",
        ], checklist: ["One page per project type you want more of.", "Headings that name the project and the area.", "Planning questions answered on each page."] },
        { title: "Turn finished jobs into suburb project pages", paragraphs: [
          "Project pages are a builder's strongest SEO asset. A page for an extension in Frankston South, a rebuild in Seaford or a renovation in Mount Eliza shows Google and homeowners that you actually work there. Include good photos, the suburb, the brief, what made the site tricky, such as a sloping block or a tight access lane, and how you solved it.",
          "Get the owner's permission first, leave out house numbers and add a short comment from them only with their consent. Link each project page to the matching service page, so a homeowner reading about extensions can see the extensions you have built.",
        ], checklist: ["A page for each finished project you can show.", "Suburb, brief and challenge on every page.", "Owner's permission before publishing."] },
        { title: "Complete your Google Business Profile", paragraphs: [
          "For searches like \"builder Frankston\", Google shows map results above the websites. Google says local results are based mainly on relevance, distance and prominence, so a complete, accurate profile matters. Choose the most accurate primary category, describe your services in plain words, add project photos regularly and keep your hours and phone number current.",
          "If you work from home or don't see clients at an office, Google lets you hide your address and set a service area instead. List the suburbs you actually build in, such as Frankston, Frankston South, Langwarrin, Seaford, Carrum Downs and Mount Eliza, rather than all of Melbourne.",
        ] },
        { title: "Show registration and reviews clearly", paragraphs: [
          "The Building and Plumbing Commission says homeowners need a registered builder for domestic building work worth more than $10,000. Homeowners who know this will look for your registration details, so show them on your contact and project pages along with your insurance.",
          "Ask every happy client for a Google review once the job is handed over, with a direct link and a short, friendly message. Google's rules don't allow offering anything in return for reviews or only asking clients you expect to be happy, so ask everyone, and reply to every review, including the occasional critical one, calmly and briefly.",
        ], checklist: ["Registration details on contact and project pages.", "A review request after every handover.", "A reply to every review."] },
        { title: "Get the technical basics right", paragraphs: [
          "Builders' websites are often slow because of large photos. Resize images before uploading, make sure the site works well on a phone and put your phone number and enquiry form on every project and service page, not just the contact page. Give each page a unique title that names the project type and area, because that title is what people see in the search results.",
          "Link your pages together sensibly: service pages to matching projects, projects back to services, and both to a clear contact page. Google's SEO starter guide explains these basics in plain language, and it is worth a read before you pay anyone for SEO.",
        ], links: [{ title: "Website design in Frankston", path: "/frankston/web-design" }] },
        { title: "Track which searches bring enquiries", paragraphs: [
          "Set up Google Search Console, which is free, and check monthly which searches bring people to each page and where those pages rank. When a project or service page starts showing up for a suburb you want more work in, add another project from that area and link to it.",
          "Record where each enquiry came from and which ones became contracts. Building SEO is slow to show results, because projects are planned months ahead, so judge it over six to twelve months on enquiries and jobs won rather than on rankings alone.",
          "Seam Media runs local search for building and trade businesses across the south-east. Our page on SEO in Frankston explains how we help local businesses show up on Google and Google Maps, our page on SEO services in Mount Eliza covers builders working the suburbs just south, our page on SEO on the Mornington Peninsula covers builders working Mornington, Mount Martha and the towns further down, and our builder marketing page covers websites, Google Maps and Google Ads for builders, including an enquiry guarantee for new Google Ads clients, with the terms on that page. If you want ads, your website and social content planned together, see our page on digital marketing in Frankston. If you take on commercial or contract work, see our page for a construction marketing agency in Melbourne.",
        ], links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "SEO services in Mount Eliza", path: "/mount-eliza/seo" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for builders", path: "/builder-marketing" }, { title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Construction marketing agency in Melbourne", path: "/construction-marketing" }] },
      ],
      sources: [bpcEngagingBuilder, googleLocal, googleServiceArea, googleReviews, googleReviewPolicy, googleSeoStarter, googleTitleLinks, googleSpam],
      faqs: [
        { q: "Do I need a separate page for Langwarrin?", a: "Only if you have something real to put on it, such as finished projects there, the types of homes you work on and answers to local questions. Otherwise, name Langwarrin in your service area and on the project pages for jobs you have done there." },
        { q: "Can a builder show on Google Maps in Langwarrin without an office there?", a: "Yes, it is possible. Google lets a business that visits its customers hide its address and set a service area. Distance still counts in local results, so expect to show up more easily close to where you are based." },
        { q: "How long does SEO take for a builder?", a: "Judge it over six to twelve months. Building projects are planned well ahead, so look at enquiries and jobs won as well as where your pages rank." },
      ],
      links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for builders", path: "/builder-marketing" }, fencerLink, packagesLink],
    },
  },
  {
    date: "2026-12-02",
    category: "NDIS & allied health",
    excerpt: "Exercise physiology marketing on the Mornington Peninsula: pages for the conditions and goals people search, clinic, gym and home sessions, funding explained, the right professional rules, referrers and tracking.",
    guide: {
      title: "Exercise physiology marketing on the Mornington Peninsula: reaching clients and referrers",
      path: "/blog/exercise-physiology-marketing-mornington-peninsula",
      description: "Exercise physiology marketing on the Mornington Peninsula: pages for what people search, where you work, funding, the right rules, referrers and tracking.",
      published: "2026-12-02", modified: "2026-12-02",
      intro: [
        "Most exercise physiology clients on the Mornington Peninsula arrive through someone else. A GP suggests it for a client with diabetes or a heart condition, a support coordinator looks for help with an NDIS participant's mobility goals, or a physio refers someone who needs a longer program after rehab. Others search themselves, for help after a joint replacement or to get moving again with back pain.",
        "Both groups check your website and Google profile before they book or refer. This guide covers how an exercise physiology practice on the peninsula can be easy to find and choose, and which rules apply.",
      ],
      sections: [
        { title: "Write pages for what people are trying to do", paragraphs: [
          "People rarely search for \"exercise physiologist\" alone. They search for the problem or the goal: \"exercise for diabetes\", \"rehab after knee replacement\", \"exercise for back pain\", \"strength program for older adults\". Give your main areas their own page, explaining who the program suits, what the first session involves and how a program is usually structured at your practice.",
          "Add a short profile for each exercise physiologist with their areas of interest and where they work. Referrers like to know who they are sending a client to, and clients like to feel they have chosen someone who understands their situation.",
        ], checklist: ["A page for each main condition or goal.", "What the first session involves.", "A profile for each practitioner."] },
        { title: "Be clear about where you see people", paragraphs: [
          "The peninsula is long, and travel time matters to clients who may not drive. Explain whether you see people in a clinic, a gym, a hydrotherapy pool, at home or in aged care, and list the areas you cover, such as Mornington, Mount Martha, Dromana, Rosebud, Hastings and Somerville. Say where your home-visit range ends.",
          "Give each real clinic or gym location its own Google Business Profile with accurate hours, parking and access details. If you only visit people at home, Google lets you hide your address and set a service area instead.",
          "Group classes are worth their own page too, with the day, time, place, who they suit and how to join. They are often how a client first tries exercise physiology.",
        ] },
        { title: "Explain funding in plain words", paragraphs: [
          "Exercise physiology clients are often funded through more than one source. If you see clients under GP-referred Medicare plans, the Department of Veterans' Affairs, the NDIS, home care packages, WorkSafe, TAC or private health cover, say which ones you accept and what the client needs to arrange first. Link to the official source rather than rewording the rules yourself.",
          "List your standard fees for an assessment and a session where you can. Clients and coordinators comparing providers often choose the one whose costs are easiest to understand.",
        ], checklist: ["Funding options you accept, listed plainly.", "What clients need to bring or arrange.", "Fees where you can show them."] },
        { title: "Know which rules apply", paragraphs: [
          "Exercise physiologists are not registered through Ahpra, so the Ahpra advertising guidelines don't apply to exercise physiology the way they do to physios or OTs. The profession is self-regulated: Exercise and Sports Science Australia accredits exercise physiologists, and it is a full member of the National Alliance of Self Regulating Health Professions. Consumer law still applies to every claim you make.",
          "If your practice includes Ahpra-registered professions, such as physiotherapists, their advertising rules apply to their pages. If you provide NDIS supports, the NDIS Code of Conduct applies too. Avoid promising outcomes, and get written consent before using any client's photo or story.",
        ], checklist: ["Rules checked for each profession in the practice.", "No outcome promises.", "Written consent for photos and stories."] },
        { title: "Make referring easy", paragraphs: [
          "GPs, physios, cardiac and pulmonary rehab programs, support coordinators and aged care providers all refer to exercise physiologists. Give them a referral page with a short form, what you need from them, how soon you can see new clients and which areas you cover, with a named contact and phone number.",
          "Acknowledge every referral promptly and, with the client's consent, send the referrer a short update after the first assessment. That habit builds more steady referrals than most advertising.",
          "Local connections matter on the peninsula. Short, practical visits to GP clinics and community health services, or a group class run with a local sports or walking club, help referrers and clients get to know you. Keep a simple record of referrals by source each month so you know which relationships to look after.",
        ] },
        { title: "Use ads carefully and track where clients come from", paragraphs: [
          "If you run Google Ads, use search ads for programs you have capacity for, in the areas you cover. Google's personalised advertising policy restricts targeting people based on health conditions, so match what people type instead. Ask every new client how they found you, and record referrals by source each month.",
          "Seam Media is an SEO agency in Mount Eliza that works with businesses across the Mornington Peninsula. Our page on SEO on the Mornington Peninsula explains how we help local businesses show up on Google, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO agency in Mount Eliza", path: "/mount-eliza" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }] },
      ],
      sources: [essa, nasrhpMembers, ahpraBoards, ndisCode, googleServiceArea, googlePersonalisedAds],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-03",
    category: "Trades",
    excerpt: "Google Ads for electricians in Frankston: target the suburbs you want, split urgent and planned work, bid by job value, send clicks to matching pages, block wasted searches and count calls that become jobs.",
    guide: {
      title: "Google Ads for electricians in Frankston: local targeting and job-value bids",
      seoTitle: "Google Ads Frankston: a local setup for electricians",
      path: "/blog/google-ads-electricians-frankston",
      description: "Google Ads in Frankston for electricians: target local suburbs, split urgent and planned work, bid by job value, block waste and track real calls.",
      published: "2026-12-03", modified: "2026-12-29",
      intro: [
        "Electrical work splits into two kinds of search. Someone in Seaford with no power or a tripping safety switch wants an electrician now and will call the first one who looks reliable. Someone in Mount Eliza planning a switchboard upgrade, solar battery or a kitchen rewire will compare a few electricians before asking for quotes. Google Ads can reach both, but they need different ads, pages and budgets.",
        "This guide covers the settings that matter most for an electrical business around Frankston, so your budget goes on the jobs you want.",
      ],
      sections: [
        { title: "Google Ads in Frankston: the short answer", paragraphs: [
          "Google Ads works for a Frankston electrician when the account targets only the suburbs you will drive to, keeps urgent call-outs and planned jobs in separate campaigns, puts more budget on the jobs worth most to you, blocks searches that will never be paid work, and counts real calls and quote forms rather than clicks. The sections below cover each of those steps, using Google's own guidance.",
          "If you would rather have it run for you, we manage Google Ads for trades from Mount Eliza, a short drive from Frankston, and judge the account on enquiries, not clicks. Our Google Ads management page explains how it works, including a free video audit of an existing account within one business day of read-only access.",
          "Running a different trade? Choosing suburbs, blocking wasted searches and counting real enquiries work the same way, but the jobs and the timing don't. We have separate Frankston guides for plumbers, where urgent calls matter most, and for landscapers and concreters, where people plan ahead and compare quotes.",
        ], links: [{ title: "Google Ads management", path: "/google-ads-management" }, { title: "Google Ads for plumbers in Frankston", path: "/blog/google-ads-plumbers-frankston" }, { title: "Google Ads for landscapers in Frankston", path: "/blog/google-ads-landscapers-frankston" }, { title: "Google Ads for concreters in Frankston", path: "/blog/google-ads-concreters-frankston" }] },
        { title: "Target the suburbs you actually want to drive to", paragraphs: [
          "Set location targeting to the suburbs or radius you are happy to cover, such as Frankston, Frankston South, Seaford, Carrum Downs, Langwarrin, Skye and Mount Eliza, rather than all of Melbourne. An urgent call-out 40 minutes away rarely pays for the travel.",
          "Check the location option too. Google Ads can show ads to people in your area or to people who show interest in it. For a local electrician, people who are in, or regularly in, your area are usually the right choice. Google's help page explains the difference.",
        ], checklist: ["Targeting limited to suburbs you want.", "Location option set to presence.", "Ad text that names your area."] },
        { title: "Split urgent work from planned work", paragraphs: [
          "Put urgent searches, such as \"emergency electrician\", \"no power\" or \"safety switch keeps tripping\", in their own campaign with call-focused ads and a budget you control. These searches are worth a lot when you can attend, and nothing when you can't.",
          "Put planned work, such as switchboard upgrades, rewiring, lighting, EV chargers and solar batteries, in a separate campaign. These people compare quotes, so ads should lead to pages with photos of similar jobs and a short quote form.",
          "Keeping the two apart lets you raise or cut each budget on its own, and see which one is actually bringing work.",
        ] },
        { title: "Bid and budget by job value", paragraphs: [
          "Not every enquiry is worth the same to you. A switchboard upgrade or full rewire is worth far more than replacing a single power point. Give the most budget to the jobs that pay best and that you have the time for, and lower or pause the rest.",
          "Start with manual control while the account is new, so a small budget isn't spent before you know which searches work. Once you are recording a steady number of genuine enquiries each month, automated bidding has enough data to work with.",
        ] },
        { title: "Send each ad to a matching page", paragraphs: [
          "Send urgent ads to a page that says plainly when you can attend, which suburbs you cover and how to call, with the phone number at the top and tap-to-call on mobile. Send planned-work ads to a page for that service, with real job photos, what affects the price and a short quote form.",
          "Show your licence details and that you provide a Certificate of Electrical Safety where the job needs one. Energy Safe Victoria explains to homeowners what that certificate is, and people who have read it will look for electricians who mention it.",
        ], checklist: ["Separate pages for urgent and planned work.", "Phone number at the top on mobile.", "Licence details on every landing page."] },
        { title: "Block searches that waste money", paragraphs: [
          "Add negative keywords before you launch for searches that will never become work: jobs, apprenticeships, courses, wages, DIY, \"how to\", parts and supplies, and services you don't offer. Then check the search terms report every week for the first couple of months and keep adding to the list.",
          "Use ad scheduling for the urgent campaign. If nobody answers the phone after 7 pm, don't pay for urgent clicks at 9 pm unless you actually offer after-hours work.",
          "Use match types deliberately. Broad match can find useful searches you hadn't thought of, but on a small budget it needs close watching. Phrase and exact match give more control while you learn which searches turn into jobs.",
        ], checklist: ["Starter negative list before launch.", "Search terms checked weekly.", "Urgent ads only when someone can answer."] },
        { title: "Count calls and quotes that become jobs", paragraphs: [
          "Set up conversion tracking for completed quote forms and for calls from your ads and website, counting only calls above a minimum length so wrong numbers don't count. Then note which enquiries became jobs and roughly what they were worth. After a couple of months you will know which campaign and which suburbs pay for themselves.",
          "Seam Media manages Google Ads for local trades. Our page on digital marketing in Frankston explains how we work with local businesses, our page for an SEO company in Frankston covers showing up without paying per click, and our electrician marketing page covers websites, Google Maps and Google Ads for electricians, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "SEO company in Frankston", path: "/frankston/seo" }, { title: "Marketing for electricians", path: "/electrician-marketing" }] },
      ],
      sources: [googleLocationTargeting, googleMatchTypes, googleNegatives, googleSearchTerms, googleAdSchedule, googleCalls, energySafeCoes],
      // 29 Dec 2026: FAQs added; prices match /marketing-packages and /google-ads-management (checked that day).
      faqs: [
        { q: "How much does Google Ads management cost in Frankston?", a: "With Seam Media, Google Ads management is part of the Growth package at $235 a week plus GST, which covers either Google Ads or Meta Ads, or Complete Growth at $350 a week plus GST, which covers both. Both packages are billed weekly and also include your website, social media and local SEO. Ad spend is separate and paid directly to Google." },
        { q: "How much should I spend on the ads themselves?", a: "There is no set minimum. Start from what a job is worth to you and what clicks cost for the searches you want, then pick a daily budget you can keep up for a couple of months. A free audit of an existing account shows the real search terms and where money is being wasted." },
        { q: "Who owns the Google Ads account?", a: "You should. When we manage an account, the account, its data and its billing stay in your name, and we are added as a manager so you can see everything we change." },
      ],
      links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2026-12-04",
    category: "NDIS & allied health",
    excerpt: "Physio marketing in Dandenong: pages for the problems people search, easy online booking, languages and funding, a complete Google profile, Ahpra advertising rules, referrers and careful ads.",
    guide: {
      title: "Physio marketing in Dandenong: being easy to find, choose and book",
      path: "/blog/physio-marketing-dandenong",
      description: "Physio marketing in Dandenong: pages for common problems, easy booking, languages and funding, Google profile, Ahpra rules, referrers and ads.",
      published: "2026-12-04", modified: "2026-12-04",
      intro: [
        "Someone in Dandenong, Noble Park or Keysborough with a sore back usually searches on their phone, looks at the map results, checks a couple of websites and books with whoever makes it easiest. Workers hurt on the job, people recovering from surgery and families looking for help for a parent all search a little differently, but they want the same things: someone nearby, available soon and easy to book.",
        "This guide covers how a physiotherapy practice in the Dandenong area can be easy to find and choose, within the rules for advertising a regulated health service.",
      ],
      sections: [
        { title: "Write pages for the problems people search", paragraphs: [
          "People search for the problem: \"back pain physio\", \"sports injury\", \"neck pain\", \"rehab after knee surgery\", \"headaches\". Give the main areas their own page, explaining who on your team helps with it, what the first appointment involves and how to book. Keep the language plain and calm.",
          "If you offer things like clinical Pilates, hydrotherapy, women's health or home visits, give each its own page too. These are often what sets one practice apart from another nearby.",
        ], checklist: ["A page for each main problem or service.", "What the first appointment involves.", "Booking button on every page."] },
        { title: "Make booking the easiest step", paragraphs: [
          "Online booking that shows real availability, linked from every page and from your Google Business Profile, wins appointments from people who search at night. Keep the phone number tap-to-call on mobile for people who would rather ring.",
          "Show whether you have early, late or weekend appointments. For many local workers that is the deciding detail.",
          "Keep the booking page short. Ask only for what you need to book the right practitioner and appointment length, and explain what to bring, such as referral letters, scans or claim numbers. A clear confirmation message with your address, parking details and what happens at the first visit cuts no-shows and late arrivals.",
        ] },
        { title: "Say which languages and funding you work with", paragraphs: [
          "Many families around Dandenong speak a language other than English at home. If any of your physios speak languages other than English, or you regularly book interpreters, say so on their profile and the relevant pages. For many local families, that is the reason they choose you.",
          "Explain how people can pay. If you see clients through WorkSafe, TAC, the Department of Veterans' Affairs, GP-referred Medicare plans, the NDIS or private health cover, list which ones and what the client needs to bring or arrange first. List your standard fees where you can.",
        ], checklist: ["Languages spoken by each practitioner.", "Funding options listed plainly.", "Fees shown where possible."] },
        { title: "Keep your Google Business Profile complete", paragraphs: [
          "For \"physio near me\" searches, the map results come first. Google says local results are based mainly on relevance, distance and prominence. Choose the right primary category, add every service, keep hours accurate, including public holidays, and add clear photos of the clinic, entrance and parking.",
          "Reviews matter, but ask carefully. Google doesn't allow offering anything in return for reviews or asking only happy clients. A short, general request after a course of treatment is fine. Reply to reviews without discussing anyone's treatment, because confidentiality applies online too.",
        ] },
        { title: "Follow the Ahpra advertising rules", paragraphs: [
          "Physiotherapists are registered through Ahpra and the Physiotherapy Board of Australia, so the guidelines for advertising a regulated health service apply to your website, Google profile, social media and ads. They prohibit misleading claims, testimonials about clinical care and anything that creates unreasonable expectations, such as \"back pain fixed in three sessions\".",
          "Google reviews you don't control can stay on Google, but don't quote clinical reviews on your own website or in ads. Make sure every practitioner's qualifications are described accurately, and avoid words like \"specialist\" unless the person holds that specialist title.",
        ], checklist: ["No outcome promises or clinical testimonials.", "Accurate qualifications and titles.", "No quoting clinical reviews in your own advertising."] },
        { title: "Build referrals and track where clients come from", paragraphs: [
          "GPs, surgeons, sports clubs, employers and support coordinators all send clients to physios. Give them a referral page with a short form, how quickly you can see new clients and a named contact. With the client's consent, a short update after the first appointment helps the referrer trust you with the next person.",
          "If you run Google Ads, use search ads for services you have capacity for, in the suburbs you serve. Google's personalised advertising policy restricts targeting people based on health, so match what people type instead. Ask every new client how they found you, and record it.",
          "Seam Media works with businesses across the south-east. Our page on SEO in Dandenong explains how we help local businesses show up on Google, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page. To see how search, ads, your website and social content work together, read our Dandenong marketing agency page.",
        ], links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing agency in Dandenong", path: "/dandenong" }, { title: "Allied health marketing", path: "/allied-health-marketing" }] },
      ],
      sources: [ahpraGuidelines, physioBoard, ahpraAdvertising, googleLocal, googleReviewPolicy, googlePersonalisedAds],
      links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing agency in Dandenong", path: "/dandenong" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-05",
    category: "Trades",
    excerpt: "What a plumber's website in Cranbourne needs: services in customers' words, the Casey suburbs and estates you cover, urgent and planned work split, licence and reviews, fast mobile pages and enquiry tracking.",
    guide: {
      title: "Website for plumbers in Cranbourne: what Casey customers check before calling",
      path: "/blog/website-plumbers-cranbourne",
      description: "A website for plumbers in Cranbourne: clear services, Casey suburbs covered, urgent vs planned work, licence and reviews, mobile speed and tracking.",
      published: "2026-12-05", modified: "2026-12-05",
      intro: [
        "Cranbourne and the growing estates around it, such as Clyde North, Cranbourne East, Botanic Ridge and Lynbrook, are full of newer homes and busy households. When a hot water system fails or a drain backs up, someone searches on their phone, opens two or three plumbers' websites and calls the one that makes it obvious they can help, nearby and soon.",
        "This guide covers what a plumbing website needs to win that call in Casey, and how to tell whether it is working.",
      ],
      sections: [
        { title: "Answer the three questions in the first screen", paragraphs: [
          "Before scrolling, a visitor should know what you do, where you work and how to reach you. A heading like \"Plumber in Cranbourne and Casey: blocked drains, hot water and leaks\" does more than a slogan. Put a tap-to-call phone number and a short enquiry button at the top of every page on mobile.",
          "Say when you can attend. If you offer same-day or after-hours work, say so plainly. If you don't, say what your usual lead time is. Customers with an urgent problem are deciding in seconds.",
        ], checklist: ["Services and area in the main heading.", "Tap-to-call number at the top on mobile.", "When you can attend, stated plainly."] },
        { title: "Give each main service its own page", paragraphs: [
          "People search for the job: \"hot water repairs Cranbourne\", \"blocked drain\", \"gas fitter\", \"leaking tap\". A page for each main service lets you explain what is included, what affects the price, how quickly you can attend and what the customer can do while they wait, such as turning off the water at the meter.",
          "Separate urgent work from planned work. A hot water breakdown page should lead with your phone number. A bathroom renovation or new home rough-in page can show photos of finished jobs and a short quote form.",
          "If new homes are a big part of your work, a page for new-estate issues is worth having: warranty defects, adding outdoor taps, rainwater tanks and gas appliance installs.",
        ], checklist: ["One page per main service.", "Urgent pages lead with the phone number.", "Planned-work pages show real job photos."] },
        { title: "Name the suburbs you actually cover", paragraphs: [
          "List the suburbs and estates you work in, such as Cranbourne, Cranbourne North, East, West and South, Clyde, Clyde North, Botanic Ridge, Lynbrook, Lyndhurst and Narre Warren South, and say where your range ends. Match that list to the service area in your Google Business Profile.",
          "Avoid thin copies of the same page with only the suburb name changed. Google's guidance on helpful content warns against pages made mainly to rank. A few genuine job write-ups from Casey suburbs, with photos and what was fixed, show the area far better.",
        ] },
        { title: "Show proof: licence, reviews and real work", paragraphs: [
          "Show your plumbing licence or registration number and insurance on your contact page and in the footer. Customers letting a stranger into their home want to know you are the real thing.",
          "Add your Google reviews, a few photos of real jobs and the people who will turn up. A photo of you with your van does more than stock images of smiling plumbers.",
        ], checklist: ["Licence or registration number visible.", "Real photos of jobs and the team.", "Recent Google reviews shown or linked."] },
        { title: "Make it fast and easy on a phone", paragraphs: [
          "Most people looking for a plumber are on a phone, often outside or under the sink. Keep pages light, compress photos, use large buttons and readable text, and keep the enquiry form to name, phone, suburb, the problem and an optional photo upload. Test the site on your own phone over mobile data.",
          "Give each page a unique title that names the service and the area, because that title is what people see in the search results before they decide which plumber to tap.",
          "Check the enquiry form actually works every month by sending yourself a test, and make sure enquiries reach a phone someone checks during the day. A form that quietly fails, or sits in an inbox nobody reads until the evening, loses jobs to the plumber who called back first.",
        ] },
        { title: "Track calls and enquiries", paragraphs: [
          "Set up call tracking and form tracking so you can see which pages bring enquiries, and check Search Console monthly for the searches each page appears for. Ask every new customer how they found you. Then put more effort into the services and suburbs that bring the jobs you want.",
          "Seam Media builds websites and runs local search for trades across Casey and the south-east. Our page on SEO in Cranbourne explains how we help local businesses show up on Google and Google Maps, and our plumber marketing page covers websites, Google Maps and Google Ads for plumbers, including an enquiry guarantee for new Google Ads clients, with the terms on that page. Our guide to SEO for plumbers goes further into job pages, suburb pages and reviews.",
        ], links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "SEO for plumbers", path: "/blog/seo-for-plumbers" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }] },
      ],
      sources: [googleHelpful, googleServiceArea, googleTitleLinks, googleSeoStarter, googleLocal],
      links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }, { title: "Tradie websites", path: "/tradie-websites" }, { title: "Web design for tradies: a page-by-page plan", path: "/blog/tradie-website-design" }, packagesLink],
    },
  },
  {
    date: "2026-12-06",
    category: "NDIS & allied health",
    excerpt: "NDIS provider marketing on the Mornington Peninsula: be clear about the areas you reach, keep Google profiles accurate, build support coordinator relationships, stay within the NDIS rules and track where participants come from.",
    guide: {
      title: "NDIS provider marketing on the Mornington Peninsula: reaching participants across a long region",
      path: "/blog/ndis-provider-marketing-mornington-peninsula",
      description: "NDIS provider marketing on the Mornington Peninsula: service areas, Google profiles, support coordinators, NDIS rules, careful ads and tracking.",
      published: "2026-12-06", modified: "2026-12-06",
      intro: [
        "The Mornington Peninsula is a long, spread-out region. A participant in Rosebud, a family in Hastings and a support coordinator in Mornington may all be looking for supports, but travel times, public transport and staff availability vary a lot from one end to the other. Providers who are clear about where they can actually help get chosen. Providers who say \"all areas\" and then can't staff a shift in Sorrento lose trust quickly.",
        "This guide covers how an NDIS provider on the peninsula can reach participants, families and coordinators, and stay within the rules while doing it.",
      ],
      sections: [
        { title: "Be honest about where you can help", paragraphs: [
          "List the towns you regularly support, such as Frankston, Mornington, Mount Martha, Dromana, Rosebud, Rye, Hastings and Somerville, and say where your range ends. If coverage differs by service, for example in-home support across the whole peninsula but therapy only near Mornington, say so on each service page.",
          "Keep that list matched to your Google Business Profile. Google lets providers who visit people at home hide their address and set a service area instead. If you also have an office or centre that people visit, give it a complete profile with accurate hours and access information.",
        ], checklist: ["Towns covered listed on each service page.", "Where your range ends, stated plainly.", "Service area in Google matching your website."] },
        { title: "Explain each support in plain words", paragraphs: [
          "Participants and families search for what they need, not NDIS category names: \"support worker Rosebud\", \"community access\", \"help at home\", \"respite\". Give each support its own page, explaining what it involves, who it suits, how matching with workers works and how to start.",
          "Say clearly whether you are a registered NDIS provider and which plan management types you work with. Coordinators and plan managers check this first, and it saves everyone time.",
          "Show availability honestly. A dated note such as \"taking new participants for weekday community access in Mornington\" helps far more than a general promise.",
          "Explain how you handle prices and service agreements, and how participants can give feedback or make a complaint. Families comparing providers often decide on these details, and being upfront about them is part of what the NDIS rules expect.",
        ] },
        { title: "Make it easy for support coordinators", paragraphs: [
          "Support coordinators help participants find and connect with providers, and many providers on the peninsula get most of their new participants through them. Give coordinators a referral page with a short form, the information you need, current availability by area and a named contact who answers the phone.",
          "Respond to every referral quickly, even if the answer is no. A coordinator who gets a clear \"we can't cover Rye on weekends right now\" will still send you the next participant you can help.",
        ], checklist: ["A coordinator referral page with a named contact.", "Availability by area, kept current.", "Every referral answered promptly."] },
        { title: "Stay within the NDIS rules", paragraphs: [
          "The NDIS Code of Conduct applies to all NDIS providers, registered or not, and asks for honesty, transparency and respect for participants' rights. In marketing, that means no misleading claims, no pressure, and clear information about prices and how to complain. Registered providers also need to meet the NDIS Practice Standards.",
          "Get written consent before using any participant's photo, name or story, and make sure they can withdraw it. Many participants and families would rather see your team and your community activities than themselves in your ads.",
        ] },
        { title: "Show up in the community, online and off", paragraphs: [
          "Local word of mouth carries a lot of weight on the peninsula. Keep your Google profile active with photos of real activities, with consent, and post updates about new services or capacity. Ask for reviews in a general way, without pressuring anyone, and reply to every review without discussing anyone's supports.",
          "Our guide to websites for NDIS providers on the Mornington Peninsula covers the website side in more detail, including what participants and coordinators check before getting in touch.",
        ], links: [{ title: "Website for NDIS providers on the Mornington Peninsula", path: "/blog/website-ndis-providers-mornington-peninsula" }] },
        { title: "Use ads carefully and track where participants come from", paragraphs: [
          "If you run Google Ads, use search ads for supports you have capacity for, in the towns you can staff. Google's personalised advertising policy restricts targeting people based on health or disability, so match what people type instead. Pause ads for any area where you are full.",
          "Record how every new participant found you: coordinator, Google, a family recommendation or another provider. After a few months you will know where to spend your time.",
          "Seam Media works with providers across the Mornington Peninsula. Our page on SEO on the Mornington Peninsula explains how we help local businesses show up on Google, and our NDIS marketing page covers websites, Google Maps and Google Ads for providers, including a written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }] },
      ],
      sources: [ndisCode, ndisPracticeStandards, ndisSupportCoordinators, googleServiceArea, googlePersonalisedAds],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-07",
    category: "Trades",
    excerpt: "Marketing for painters in Mount Eliza: a Google profile full of finished jobs, a website that shows your work by suburb, honest reviews, clear quoting, local Facebook ads and tracking which jobs come from where.",
    guide: {
      title: "Marketing for painters in Mount Eliza: winning peninsula repaints and new builds",
      path: "/blog/marketing-painters-mount-eliza",
      description: "Marketing for painters in Mount Eliza: Google profile, a website that shows finished jobs, honest reviews, clear quoting, local ads and tracking.",
      published: "2026-12-07", modified: "2026-12-07",
      intro: [
        "Painting work around Mount Eliza is often planned well ahead. A homeowner preparing to sell, a family repainting a weatherboard house exposed to the sea air, or a builder needing a painter for a new home all compare a few painters before choosing. They look at photos of finished work, read reviews and ask for quotes from the ones who look tidy and reliable.",
        "This guide covers how a painting business can be found and chosen across Mount Eliza and the peninsula, without wasting money on marketing that doesn't bring jobs.",
      ],
      sections: [
        { title: "Make your Google Business Profile do the first job", paragraphs: [
          "When someone searches \"painter Mount Eliza\", Google shows map results first. Google says local results depend mainly on relevance, distance and prominence, so fill in every part of your profile: the right primary category, each service you offer, interior, exterior, roofs, decks or commercial work, and the suburbs you cover.",
          "If you work from home, Google lets you hide your address and set a service area instead. List the areas you want, such as Mount Eliza, Mornington, Mount Martha, Frankston South and Langwarrin, rather than all of Melbourne.",
          "Add photos of finished jobs every few weeks. For a painter, photos are the strongest proof you have.",
        ], checklist: ["Every service listed in your profile.", "Service area set to suburbs you want.", "New job photos added regularly."] },
        { title: "Build a website that shows finished work", paragraphs: [
          "A painter's website doesn't need to be big. It needs a clear homepage naming your services and area, a page for each main service and a page for each good job you can show: the suburb, what was painted, the prep involved and before and after photos, taken with the owner's permission.",
          "Explain your preparation, because that is what separates a good paint job from one that peels in two years. Homeowners near the coast often ask about weather, salt air and timber, so a short honest section on how you prepare and which products you use for exposed homes answers questions before they're asked.",
        ], checklist: ["A page for each main service.", "Job pages with suburb and before and after photos.", "Your prep process explained."] },
        { title: "Collect honest reviews after every job", paragraphs: [
          "Ask every client for a Google review when the job is finished and they are happy with it, with a direct link and a short message. Google doesn't allow offering anything in return for reviews or only asking clients you expect to be happy, so ask everyone.",
          "Reply to every review, briefly and calmly. A thoughtful reply to an occasional critical review often reassures future clients more than a page of five stars.",
          "It also helps to mention the suburb and type of job in your own replies where it is natural, such as thanking a client for trusting you with their weatherboard repaint in Mount Eliza. Never include details the client wouldn't want public, such as their street.",
        ] },
        { title: "Make quoting easy and clear", paragraphs: [
          "Put a short quote form on every page asking for name, phone, suburb, interior or exterior, rough size and when they want it done, with an option to upload photos. Say how quickly you reply and when you can usually start.",
          "Explain what affects the price, such as prep needed, heights, number of colours and access, without promising fixed prices you can't keep. Clients who understand how you quote are more likely to accept a quote that isn't the cheapest.",
        ], checklist: ["Short quote form with photo upload.", "Reply time and lead time stated.", "What affects price, explained."] },
        { title: "Use local ads when you have gaps", paragraphs: [
          "Painting is well suited to Facebook and Instagram ads, because before and after photos stop people scrolling. Target the suburbs you want to work in, show real jobs and send people to your quote form. Meta lets you choose locations by suburb, postcode or radius.",
          "Google Ads can work too, for searches like \"house painter Mount Eliza\". Either way, run ads when your calendar has gaps and lower them when you are booked out, rather than paying for enquiries you can't take on.",
          "Builders and real estate agents can be steady sources of work. A tidy website with finished new-build and pre-sale jobs makes it easier for them to recommend you. If yours needs work, see our web design in Mount Eliza.",
        ], links: [{ title: "Web design in Mount Eliza", path: "/mount-eliza/web-design" }] },
        { title: "Track which jobs come from where", paragraphs: [
          "Ask every new client how they found you and record it with the job value: Google Maps, your website, a Facebook ad, a builder or a referral. After a few months you will know which marketing pays for itself.",
          "Seam Media helps trades across the peninsula get found and chosen. Our page for a digital marketing agency in Mount Eliza explains how we work with local businesses, our page on SEO in Mount Eliza covers how painters can show up for searches like \"painter Mount Eliza\" without paying for every click, and our tradie marketing page covers websites, Google Maps and Google Ads for trades, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
          "If most of your repaints are further down the peninsula, in Mornington, Mount Martha or beyond, our page on SEO on the Mornington Peninsula covers how we work across those towns.",
        ], links: [{ title: "Digital marketing agency in Mount Eliza", path: "/mount-eliza" }, { title: "SEO in Mount Eliza", path: "/mount-eliza/seo" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for tradies", path: "/tradie-marketing" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleReviews, googleReviewPolicy, metaLocations, googleHelpful],
      links: [{ title: "Digital marketing agency in Mount Eliza", path: "/mount-eliza" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, fencerLink, packagesLink],
    },
  },
  {
    date: "2026-12-08",
    category: "NDIS & allied health",
    excerpt: "Mobile OT marketing on the Mornington Peninsula: be clear about the towns you visit, keep a Google profile without a shopfront, make referrals easy for coordinators and aged care, follow Ahpra's advertising rules and track where clients come from.",
    guide: {
      title: "Mobile OT marketing on the Mornington Peninsula: reaching families, coordinators and aged care",
      path: "/blog/mobile-ot-marketing-mornington-peninsula",
      description: "Mobile OT marketing on the Mornington Peninsula: service areas, a Google profile without a clinic, referral pages, Ahpra rules and tracking.",
      published: "2026-12-08", modified: "2026-12-08",
      intro: [
        "A mobile occupational therapy practice on the Mornington Peninsula doesn't wait for people to walk in. It goes to homes, schools, aged care residences and workplaces from Frankston to Rosebud and Hastings. That changes how marketing works. Most new clients arrive through a support coordinator, a GP, an aged care provider or a family recommendation, and almost all of them check you on Google before they call.",
        "This guide covers how a mobile OT practice can be easy to find and easy to refer to across the peninsula, while staying within the rules that apply to registered health practitioners.",
      ],
      sections: [
        { title: "Say exactly where you travel", paragraphs: [
          "Distance matters more on the peninsula than in most parts of Melbourne. A trip from Mornington to Rye or Flinders takes a big part of a morning, so families and coordinators want to know straight away whether you can reach them and how long the wait is.",
          "List the towns you visit regularly, such as Frankston, Langwarrin, Mornington, Mount Martha, Dromana, Rosebud, Hastings and Somerville, and say where your range stops. If some services only run in part of the region, such as home modification assessments across the whole peninsula but paediatric sessions only near Mornington, say so on each service page.",
        ], checklist: ["Towns you visit, listed on each service page.", "Where your range stops, stated plainly.", "Current wait times, updated when they change."] },
        { title: "Set up Google properly without a clinic", paragraphs: [
          "Google lets businesses that visit customers hide their address and set a service area instead, so a mobile practice can still have a Google Business Profile. Choose the category that best describes the practice, list each service you offer and set the service area to the towns you really cover.",
          "Google says local results depend mainly on relevance, distance and prominence. A complete profile helps with relevance, and genuine reviews and activity help with prominence. Add photos of your team, your car and the equipment you bring, never clients, and keep hours and contact details current.",
        ], checklist: ["Address hidden, service area set to real towns.", "Every service listed in the profile.", "Team and equipment photos, no client photos."] },
        { title: "Give each type of work its own page", paragraphs: [
          "People search for the problem, not the profession. A family might search \"OT for kids Mornington\", an aged care manager \"home modifications assessment Frankston\" and a participant \"NDIS occupational therapist Rosebud\". One general services page can't answer all of those well.",
          "Write a page for each main area, such as paediatrics, NDIS functional capacity assessments, home modifications and equipment, aged care and driving assessments if you offer them. Explain who it is for, what happens at the first visit, what reports you provide and how funding works, whether through the NDIS, aged care packages, Medicare referrals or private fees.",
        ] },
        { title: "Make referrals easy for coordinators and aged care", paragraphs: [
          "Support coordinators, plan managers, discharge planners and aged care staff refer to the OTs who make their job easy. Give them a referral page with a short form, the information you need, current availability by area and a named person who answers.",
          "Reply to every referral quickly, including when you can't take it. A coordinator who hears \"we can't reach Sorrento until February\" on the same day is more likely to send the next one.",
          "Our guide to occupational therapy marketing in Frankston covers clinic-based referral relationships in more detail.",
        ], checklist: ["A referral page with a named contact.", "Availability by area, kept current.", "Same-day replies, even when the answer is no."], links: [{ title: "Occupational therapy marketing in Frankston", path: "/blog/occupational-therapy-marketing-frankston" }] },
        { title: "Follow the advertising rules for OTs", paragraphs: [
          "Occupational therapists are registered through Ahpra and the Occupational Therapy Board of Australia, so the advertising rules for regulated health services apply to your website, Google profile and social media. Ahpra's guidelines rule out misleading claims, offers that encourage unnecessary services and testimonials about clinical care in your advertising.",
          "In practice, describe what you do and who it helps in plain terms, avoid words like \"best\" or promises of outcomes, and get written consent before using any client's image or story. If you work with NDIS participants, the NDIS Code of Conduct also applies.",
        ] },
        { title: "Track where clients come from", paragraphs: [
          "Ask every new client or referrer how they found you and record it: coordinator, GP, aged care provider, Google, a family recommendation. Note the town too. After a few months you will see which relationships and which parts of the peninsula are worth more of your time.",
          "If you run Google Ads, keep them to the services and towns you can actually reach this month, and pause them when the waitlist is full. Google's personalised advertising policy limits targeting people based on health, so match what people search instead.",
          "Seam Media works with health practices across the peninsula. Our page on SEO on the Mornington Peninsula explains how we help local businesses show up on Google, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for allied health practices", path: "/allied-health-marketing" }] },
      ],
      sources: [googleServiceArea, googleLocal, otBoard, ahpraGuidelines, ndisCode, googlePersonalisedAds],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for allied health practices", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-09",
    category: "Trades",
    excerpt: "SEO for plumbers in Carrum Downs: a Google Business Profile set up for Frankston's north, a page for each plumbing job, real area pages, reviews, local listings and tracking calls, not rankings.",
    guide: {
      title: "SEO for plumbers in Carrum Downs: getting found across Frankston's north",
      path: "/blog/seo-plumbers-carrum-downs",
      description: "SEO for plumbers in Carrum Downs: Google profile, a page per plumbing job, real area pages, reviews, local listings and call tracking.",
      published: "2026-12-09", modified: "2026-12-09",
      intro: [
        "Carrum Downs sits between Frankston, Seaford, Skye and Patterson Lakes, with family homes on one side of town and a large industrial area on the other. That gives a plumber two quite different kinds of work close together: urgent household jobs like blocked drains and hot water, and commercial maintenance for factories and warehouses. People searching for either want someone nearby who can come soon.",
        "This guide covers the SEO that gets a plumber found for those searches across Carrum Downs and Frankston's north, and how to tell whether it is bringing calls.",
      ],
      sections: [
        { title: "Set your Google Business Profile up for the area", paragraphs: [
          "For searches like \"plumber Carrum Downs\" or \"blocked drain Skye\", Google shows map results first. Google says local results depend mainly on relevance, distance and prominence. Pick the primary category that fits, list every service you offer and set your service area to the suburbs you actually want, such as Carrum Downs, Skye, Sandhurst, Seaford, Langwarrin and Frankston.",
          "If you work from home, hide your address and use the service area instead. Keep the business name exactly as it appears on your van and invoices, because adding suburbs or keywords to the name breaks Google's guidelines.",
        ], checklist: ["Correct primary category and full service list.", "Service area set to the suburbs you want.", "Business name exactly as you trade."] },
        { title: "Give each plumbing job its own page", paragraphs: [
          "Blocked drains, hot water, burst pipes, gas fitting and leak detection are different searches from different people in different situations. A page for each lets you explain what you do, how quickly you can attend in Frankston's north and what affects the cost.",
          "If you do commercial work in the Carrum Downs industrial area, give it its own page too. Factory and warehouse managers look for different things from homeowners: maintenance agreements, after-hours availability, licence and insurance details and examples of similar sites.",
          "Our guide to SEO for plumbers covers the service page basics in more depth.",
        ], checklist: ["One page per high-value plumbing job.", "A separate page for commercial and industrial work.", "Attendance times and what affects cost on each page."], links: [{ title: "SEO for plumbers", path: "/blog/seo-for-plumbers" }] },
        { title: "Write area pages that say something real", paragraphs: [
          "A page for Carrum Downs and the suburbs around it can help, but only if it says something a copy for another suburb wouldn't. Mention the jobs you do most there, the types of homes and sites you see, and recent work in the area, with photos and the customer's permission.",
          "Avoid making dozens of near-identical suburb pages with the name swapped. Google's spam policies treat pages made only to rank for place names as doorway pages, and they rarely help.",
        ] },
        { title: "Get reviews and local listings working for you", paragraphs: [
          "Ask every customer for a Google review after the job, with a direct link sent by text. Google doesn't allow offering anything in return or only asking customers you expect to be happy, so ask everyone. Reply to each review calmly, and mention the job type where it is natural.",
          "Keep your business name, phone number and address the same on your website, your Google profile and the directories customers use, such as hipages, Oneflare and Yellow Pages. Local suppliers, builders and property managers you work with can link to your site too, which helps more than any bulk directory package.",
        ], checklist: ["A review request after every job.", "Consistent name, number and address everywhere.", "Links from businesses you already work with."] },
        { title: "Make the website easy to use on a phone", paragraphs: [
          "Urgent plumbing searches happen on phones, often in a hurry. Put a tap-to-call number at the top of every page, keep the quote form to a few fields and make sure the site loads quickly on mobile data. Show your licence details and the areas you cover where people can see them without scrolling far.",
          "Give each page a clear title that names the job and area, as Google's SEO starter guide recommends. That helps Google and the person reading the results understand what the page is about.",
        ] },
        { title: "Measure calls, not just rankings", paragraphs: [
          "Rankings change from street to street, so a single report can mislead. Track calls from your Google profile and website, completed forms and the searches in Search Console that bring visitors. If you run Google Ads, count calls as conversions so you can compare paid and free enquiries.",
          "Seam Media helps plumbers across Frankston and the south-east get found. Our page on SEO in Frankston explains how we work with local businesses, and our plumber marketing page covers local SEO, Google Maps and Google Ads for plumbers, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleProfileRules, googleReviewPolicy, googleSpam, googleSeoStarter, googleCalls],
      links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }, fencerLink, packagesLink],
    },
  },
  {
    date: "2026-12-10",
    category: "NDIS & allied health",
    excerpt: "Marketing for psychologists in Frankston: a calm, clear website, an accurate Google profile, information on fees and referrals, GP relationships, Ahpra's advertising rules and careful use of ads.",
    guide: {
      title: "Marketing for psychologists in Frankston: being easy to find and choose",
      path: "/blog/marketing-psychologists-frankston",
      description: "Marketing for psychologists in Frankston: a clear website, Google profile, fees and referrals explained, GP relationships, Ahpra rules and careful ads.",
      published: "2026-12-10", modified: "2026-12-10",
      intro: [
        "Choosing a psychologist is a personal decision, and people often put it off. When someone in Frankston, Seaford or Langwarrin finally searches for help, they usually look at a few practices, read about the psychologists and check practical things: availability, fees, whether they need a referral and whether telehealth is an option. The practice that answers those questions clearly and calmly is often the one they contact.",
        "This guide covers how a psychology practice in Frankston can be easy to find and easy to choose, within the rules that apply to registered health practitioners.",
      ],
      sections: [
        { title: "Answer the practical questions first", paragraphs: [
          "Many people delay booking because they're unsure about the process. Put the answers on your website where they're easy to find: current wait times, session fees, how rebates and referrals work at your practice, whether you see children, couples or adults, and whether sessions are in person, by telehealth or both.",
          "Keep it honest and current. If a psychologist has closed their books, say so and point people to someone who has availability. A dated note on availability saves calls for both sides.",
        ], checklist: ["Wait times and availability, kept current.", "Fees and how referrals work at your practice.", "In person, telehealth or both, stated clearly."], links: [{ title: "Website design for Frankston practices", path: "/frankston/web-design" }] },
        { title: "Introduce each psychologist properly", paragraphs: [
          "People want to know who they will be talking to. Give each psychologist a page or profile with a photo, their registration type, the areas they work with, such as anxiety, trauma or adolescents, and the approaches they use, in plain words.",
          "A short, warm introduction does more than a list of qualifications. Keep it factual, and avoid claims that one psychologist is better than another or that a treatment will work for everyone.",
        ] },
        { title: "Keep your Google profile accurate", paragraphs: [
          "Searches like \"psychologist Frankston\" show map results first. Fill in the primary category, the services you offer, accurate hours and your address, and make sure the details match your website. Google says local results depend mainly on relevance, distance and prominence, so a complete profile and genuine activity both help.",
          "Reviews are a sensitive area for psychologists. Ahpra's advertising guidelines restrict the use of testimonials about clinical care in advertising, and confidentiality matters when replying to any review. Reply in general terms, never confirm that the reviewer is a client, and invite them to contact the practice directly.",
        ], checklist: ["Category, services, hours and address complete.", "Details matching your website.", "Review replies that never confirm someone is a client."] },
        { title: "Build relationships with referrers", paragraphs: [
          "GPs, schools, community health services and other allied health practices in the Frankston area are a major source of new clients. Make referring easy: a page for referrers explaining how to refer, what you need, current availability by psychologist and who to contact.",
          "Keep referrers updated when a psychologist opens or closes their books. A short email to local GP practices each quarter is often enough.",
          "Our guide to marketing for psychologists in Dandenong covers referral relationships and multilingual information in more detail.",
        ], links: [{ title: "Marketing for psychologists in Dandenong", path: "/blog/marketing-psychologists-dandenong" }] },
        { title: "Follow Ahpra's advertising rules", paragraphs: [
          "Psychologists are registered through Ahpra and the Psychology Board of Australia, so the advertising rules for regulated health services apply to your website, Google profile, social media and ads. That rules out misleading claims, guarantees of outcomes, offers that encourage unnecessary sessions and testimonials about clinical care.",
          "Write in a calm, factual tone. Describe what you help with, how sessions work and how to book. That reads well to someone who is anxious about reaching out, and it stays inside the rules.",
        ] },
        { title: "Use ads carefully and measure enquiries", paragraphs: [
          "Google Ads can help when you have availability, especially for specific services such as adolescent or couples therapy. Google's personalised advertising policy restricts targeting people based on health conditions, so use search ads that match what people type, keep the wording factual and pause ads when books are closed.",
          "Ask every new client how they found you, and record it: GP, Google, a friend, another health practice. After a few months, you will know where to spend your time.",
          "Seam Media works with health practices in Frankston and across the south-east. Our page on digital marketing in Frankston explains how we help local businesses, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page. For the search side on its own, see our page on SEO services in Frankston.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Marketing for allied health practices", path: "/allied-health-marketing" }, { title: "SEO services in Frankston", path: "/frankston/seo" }] },
      ],
      sources: [psychologyBoard, ahpraGuidelines, ahpraAdvertising, googleLocal, googlePersonalisedAds, googleHealthAds],
      links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Marketing for allied health practices", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-11",
    category: "Trades",
    excerpt: "Google Ads for roofers in Mornington: separate campaigns for leak calls and planned re-roofs, tight local targeting, ad scheduling, negative keywords, call tracking and budgets that follow the weather.",
    guide: {
      title: "Google Ads for roofers in Mornington: storm calls, re-roofs and local targeting",
      path: "/blog/google-ads-roofers-mornington",
      description: "Google Ads for roofers in Mornington: leak and re-roof campaigns, local targeting, scheduling, negative keywords, call tracking and weather budgets.",
      published: "2026-12-11", modified: "2026-12-11",
      intro: [
        "Roofing work around Mornington comes in two very different shapes. After a storm, people with water coming through the ceiling search on their phone and call the first roofer who answers. The rest of the year, homeowners with older tile or tin roofs research re-roofs and restorations over weeks before asking for quotes. Google Ads can win both, but not with the same campaign.",
        "This guide covers how a roofer can set up Google Ads around Mornington and the peninsula so the budget goes to the jobs worth having.",
      ],
      sections: [
        { title: "Split urgent and planned work", paragraphs: [
          "Leak repairs and storm damage are urgent searches with short decisions. Re-roofs, restorations, guttering and roof painting are planned jobs with a higher value and a longer decision. Put them in separate campaigns, or at least separate ad groups, so each has its own budget, keywords, ads and landing page.",
          "That lets you spend more on the jobs that matter. A full re-roof is worth far more than a few replaced tiles, so it can justify a higher bid, while leak calls can be turned up when the weather turns.",
        ], checklist: ["A campaign or ad group for leaks and storm repairs.", "Another for re-roofs and restorations.", "A landing page that matches each one."] },
        { title: "Target the area you can reach quickly", paragraphs: [
          "Set your location targeting to the suburbs you want, such as Mornington, Mount Martha, Mount Eliza, Dromana and Frankston, or a radius around your base. Google Ads lets you target people in or regularly in your locations rather than people who have only shown interest in them, which avoids paying for clicks from far away.",
          "If a storm hits one part of the peninsula, you can add a bid adjustment for that area for a few days rather than raising the whole budget.",
        ] },
        { title: "Choose keywords and block the wrong ones", paragraphs: [
          "Start with searches that name the job and place: \"roof leak repair Mornington\", \"roof restoration Mount Martha\", \"re-roofing Mornington Peninsula\". Use phrase or exact match for the main keywords so Google doesn't stretch them to loosely related searches.",
          "Check the search terms report every week. Add negative keywords for searches you don't want, such as roofing jobs, courses, DIY, materials or suburbs you don't cover. Over a few weeks, the wasted spend falls a long way.",
        ], checklist: ["Job plus place keywords on phrase or exact match.", "Search terms report checked weekly.", "Negatives for jobs, DIY, materials and far suburbs."] },
        { title: "Run ads when you can answer", paragraphs: [
          "An urgent leak call that goes to voicemail is usually lost to the next roofer. Use ad scheduling so leak and storm ads run when someone can answer, and lower bids or pause them outside those hours. Planned-work ads can run more widely, because people researching re-roofs often fill in a form at night.",
          "Send ads to a page about that job, not your homepage. The page should show the phone number at the top, photos of your own roofs, the suburbs you cover, your licence or registration details where they apply and a short quote form.",
        ], links: [{ title: "SEO for roofers in Frankston", path: "/blog/seo-roofers-frankston" }] },
        { title: "Track calls and quotes, not clicks", paragraphs: [
          "Set up call tracking so Google Ads records calls from ads and from the website as conversions, along with completed quote forms. Without it, the account optimises for clicks, and clicks don't pay the bills.",
          "Once a month, compare the calls and forms against the jobs you quoted and won. If re-roof enquiries are converting and leak calls aren't, move budget toward re-roofs, and the other way around after a storm season.",
        ], checklist: ["Calls from ads counted as conversions.", "Quote forms tracked.", "Monthly check of enquiries against jobs won."] },
        { title: "Let the budget follow the weather and your calendar", paragraphs: [
          "Roofing demand jumps after storms and quietens in long dry spells. Keep a steady base budget for planned work, raise leak campaigns when storms are forecast and lower them when your crews are booked out. Paying for enquiries you can't take on wastes money and annoys people.",
          "Seam Media runs Google Ads for trades across the peninsula. Our page on SEO on the Mornington Peninsula explains how we help local businesses get found, our guide to SEO for roofing companies covers the unpaid side of Google for roofers, our Google Ads management page covers how we run accounts, and our roofer marketing page includes an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "SEO for roofing companies", path: "/blog/marketing-for-roofers" }, { title: "Marketing for roofers", path: "/roofer-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }] },
      ],
      sources: [googleLocationTargeting, googleMatchTypes, googleSearchTerms, googleNegatives, googleAdSchedule, googleCalls],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for roofers", path: "/roofer-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, { title: "Google Ads in Mornington for tradies", path: "/blog/google-ads-tradies-mornington-peninsula" }, packagesLink],
    },
  },
  {
    date: "2026-12-12",
    category: "NDIS & allied health",
    excerpt: "Website for allied health clinics in Dandenong: what clients and referrers check first, a page per service and practitioner, fees and funding explained, accessibility, clear language, the right advertising rules for each profession and online booking.",
    guide: {
      title: "Website for allied health clinics in Dandenong: what clients and referrers check",
      path: "/blog/website-allied-health-dandenong",
      description: "Website for allied health clinics in Dandenong: services, practitioners, fees and funding, accessibility, plain language, advertising rules and booking.",
      published: "2026-12-12", modified: "2026-12-12",
      intro: [
        "An allied health clinic in Dandenong serves a very culturally diverse community. Clients may be reading in their second or third language, using a phone with limited data or checking the site on behalf of a parent. GPs, support coordinators and plan managers referring to you want to know quickly whether you can help and how soon. A clinic website that answers those questions simply usually turns more visits into bookings than a bigger, fancier one.",
        "This guide covers what clients and referrers look for on an allied health clinic's website, and the rules to keep in mind when writing it.",
      ],
      sections: [
        { title: "Answer the first questions on the homepage", paragraphs: [
          "Most visitors want the same few things: what you treat, who works there, where you are, whether you have availability, what it costs and how to book. Put those near the top of the homepage, with a clear booking button and a tap-to-call number on mobile.",
          "Say which suburbs you mainly see clients from, such as Dandenong, Noble Park, Springvale, Keysborough and Doveton, and whether you offer home visits or telehealth.",
        ], checklist: ["Services, location and booking visible without scrolling far.", "Tap-to-call number on mobile.", "Home visits and telehealth stated clearly."] },
        { title: "A page for each service and practitioner", paragraphs: [
          "Physiotherapy, occupational therapy, speech pathology, dietetics and exercise physiology are different searches. Give each service its own page explaining who it helps, what happens at the first appointment and how long sessions run.",
          "Give each practitioner a short profile with a photo, the areas they work in and the languages they speak. Languages matter in Dandenong: a page that says a practitioner speaks Vietnamese, Dari or Khmer can be the reason a family chooses you.",
          "Our guide to physio marketing in Dandenong covers the Google and referral side for physiotherapists in more depth.",
        ], links: [{ title: "Physio marketing in Dandenong", path: "/blog/physio-marketing-dandenong" }] },
        { title: "Explain fees and funding plainly", paragraphs: [
          "Funding is often the deciding question. Explain which pathways you work with, such as private fees, private health, Medicare referrals, the NDIS, aged care packages or WorkSafe and TAC, and what the client needs to bring. If you are a registered NDIS provider, say so, and say which plan management types you accept.",
          "Publish standard fees or a clear range where you can. Referrers and families appreciate not having to call to find out.",
        ], checklist: ["Funding pathways listed in plain words.", "NDIS registration and plan types stated.", "Standard fees or ranges published."] },
        { title: "Write clearly and make the site accessible", paragraphs: [
          "Use short sentences, everyday words and headings that say what the section is about. Avoid clinical jargon on pages meant for clients. If many of your clients speak another language, consider a short page in that language covering the basics: services, fees, how to book and whether an interpreter can be arranged.",
          "Follow the main points of the Web Content Accessibility Guidelines: readable text sizes, good colour contrast, alt text on images, forms that work with a keyboard and screen reader, and pages that load quickly on a phone.",
        ] },
        { title: "Apply the right advertising rules for each profession", paragraphs: [
          "A clinic website often covers professions with different rules. Physiotherapists, occupational therapists and podiatrists are registered through Ahpra, and Ahpra's advertising guidelines apply to how their services are described, including limits on testimonials about clinical care and claims that could mislead. Speech pathologists, dietitians and exercise physiologists are not Ahpra-registered; they are self-regulated through their professional associations, which have their own codes.",
          "The simplest approach is to write every page to the Ahpra standard: factual descriptions, no promises of outcomes and no clinical testimonials. If you work with NDIS participants, the NDIS Code of Conduct also applies.",
        ] },
        { title: "Make booking and referring easy, then measure it", paragraphs: [
          "Offer online booking if your practice software supports it, plus a short enquiry form for people who prefer to be called. Give referrers their own page with a referral form, what you need and who to contact.",
          "Track bookings, calls and referral forms from the website, and ask every new client how they found you. Search Console shows which searches bring visitors to each page.",
          "Seam Media builds websites and runs local search for health practices in the south-east. Our page on SEO in Dandenong explains how we help local businesses get found, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page. If the website is one part of a bigger plan, our Dandenong marketing agency page covers search, ads and social content as well.",
        ], links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing agency in Dandenong", path: "/dandenong" }, { title: "Marketing for allied health practices", path: "/allied-health-marketing" }] },
      ],
      sources: [ahpraBoards, ahpraGuidelines, nasrhpMembers, ndisCode, wcag, googleHelpful],
      links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing agency in Dandenong", path: "/dandenong" }, { title: "Marketing for allied health practices", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-13",
    category: "Trades",
    excerpt: "SEO for concreters in Cranbourne: a Google profile full of finished driveways and slabs, a page for each concreting job, area pages for Casey's new estates, reviews, photos and tracking which searches bring quotes.",
    guide: {
      title: "SEO for concreters in Cranbourne: driveways, slabs and Casey's new estates",
      // 26 Dec 2026: search title without the suburb, because this guide was showing for "seo cranbourne" and "seo clyde north", which /cranbourne answers.
      seoTitle: "SEO for Concreters: driveways, slabs and quotes",
      path: "/blog/seo-concreters-cranbourne",
      description: "SEO for concreters: a Google profile full of finished work, a page per concreting job, real area pages, reviews, photos and tracking which searches bring quotes.",
      published: "2026-12-13", modified: "2026-12-26",
      intro: [
        "Cranbourne and the estates around it, such as Cranbourne East, Cranbourne North, Clyde, Clyde North and Botanic Ridge, are full of new homes that need driveways, paths, patios and shed slabs once the builder hands over the keys. Owners usually search Google, look at photos, check reviews and ask two or three concreters for quotes. The concreters who show up with good photos and clear information get most of those requests.",
        "This guide covers the SEO that helps a concreting business get found across Cranbourne and Casey, and how to tell whether it is bringing in quotes.",
      ],
      sections: [
        { title: "Fill your Google Business Profile with finished work", paragraphs: [
          "For searches like \"concreter Cranbourne\" or \"exposed aggregate driveway Clyde North\", Google shows map results first. Google says local results depend mainly on relevance, distance and prominence. Choose the right primary category, list each service you offer and set your service area to the suburbs you want.",
          "Add photos of finished jobs every few weeks: driveways, coloured and exposed aggregate finishes, paths, patios and slabs. For a concreter, photos are often what gets the call.",
          "This guide is written for concreters who want to do the work themselves. If you run another kind of business, or want it done for you, start with our Cranbourne page instead.",
        ], checklist: ["Correct primary category and full service list.", "Service area set to the suburbs you want.", "New job photos added every few weeks."], links: [{ title: "SEO in Cranbourne and Clyde North", path: "/cranbourne" }] },
        { title: "Give each concreting job its own page", paragraphs: [
          "Driveways, exposed aggregate, coloured concrete, house slabs, shed slabs and paths are different searches. A page for each lets you explain the finishes available, what affects the cost, how long the job takes, how long before the owner can drive on it and how you handle drainage and council requirements.",
          "Answer the questions you get asked on site. New-home owners often want to know about crossovers, when they can start after handover and how to avoid cracks. Those answers make a page genuinely useful, which is what Google says it wants to show.",
        ], checklist: ["One page per main concreting job.", "Finishes, timing and what affects cost on each page.", "Common customer questions answered."] },
        { title: "Write area pages for the estates you work in", paragraphs: [
          "A page about your work in Cranbourne and its new estates can help, as long as it says something real: the types of jobs you do there, finishes that suit the newer homes and photos of completed local work, with the owner's permission.",
          "Avoid near-identical pages for dozens of suburbs with only the name changed. Google's spam policies treat pages made only to rank for place names as doorway pages. A few strong area pages linked to your service pages do far more.",
          "Our guide to marketing for concreters on the Mornington Peninsula covers project photos and planned-work ads in more detail.",
        ], links: [{ title: "Marketing for concreters on the Mornington Peninsula", path: "/blog/marketing-concreters-mornington-peninsula" }] },
        { title: "Collect reviews after every pour", paragraphs: [
          "Ask every customer for a Google review once the job is finished and they're happy with it, with a direct link sent by text. Google doesn't allow offering anything in return or only asking customers you expect to be happy, so ask everyone.",
          "Reply to each review and mention the job and suburb where it is natural, such as thanking someone for their exposed aggregate driveway in Clyde North. Never include their street.",
        ] },
        { title: "Make the website do the quoting groundwork", paragraphs: [
          "Put a short quote form on every page asking for name, phone, suburb, the type of job, the rough size and photos of the area if they have them. Say how quickly you reply and how far ahead you are booked. Keep the site fast on a phone, because many owners look at it standing in their front yard.",
          "Give each page a clear title that names the job and area, as Google's SEO starter guide suggests, so it is obvious in the results what the page offers.",
        ], checklist: ["Quote form with photo upload on every page.", "Reply time and lead time stated.", "Clear titles naming the job and area."] },
        { title: "Track which searches bring quotes", paragraphs: [
          "Ask every new customer how they found you and record it with the job type and value. Check Search Console each month to see which searches and pages bring visitors, and Google Business Profile insights for calls and direction requests.",
          "Seam Media helps trades across Casey and the south-east get found on Google. Our page on SEO in Cranbourne explains how we work with local businesses, and our tradie marketing page covers websites, Google Maps and Google Ads for trades, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Marketing for tradies", path: "/tradie-marketing" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleHelpful, googleSpam, googleReviewPolicy, googleSeoStarter],
      links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, fencerLink, packagesLink],
    },
  },
  {
    date: "2026-12-14",
    category: "NDIS & allied health",
    excerpt: "Website for NDIS providers in Frankston: what participants, families and support coordinators check first, a page per support, registration and pricing explained, accessibility, consent and an easy referral path.",
    guide: {
      title: "Website for NDIS providers in Frankston: what participants and coordinators look for",
      path: "/blog/website-ndis-providers-frankston",
      description: "Website for NDIS providers in Frankston: supports, areas, registration, pricing, accessibility, consent and an easy referral path for coordinators.",
      published: "2026-12-14", modified: "2026-12-14",
      intro: [
        "Participants, families and support coordinators in Frankston usually look at several providers before making contact. A coordinator might have a participant in Carrum Downs who needs community access on weekdays, and a parent in Langwarrin might be looking for a support worker who can help after school. Both open your website on a phone and look for the same things: do you offer this support, do you cover this area, do you have availability and how do I get in touch.",
        "This guide covers what a Frankston NDIS provider's website needs so those people can find the answers in seconds, and how to stay within the NDIS rules while doing it.",
      ],
      sections: [
        { title: "Put the essentials where people look first", paragraphs: [
          "The top of the homepage should say what supports you provide, the areas you cover, whether you are taking new participants and how to contact you. A phone number that can be tapped on mobile and a short enquiry form should be on every page.",
          "Name the suburbs you actually cover, such as Frankston, Frankston North, Seaford, Carrum Downs, Langwarrin and Karingal, and say where your range ends. \"All of Melbourne\" makes coordinators wonder whether you can staff a shift in their participant's suburb.",
        ], checklist: ["Supports, areas and availability at the top of the homepage.", "Tap-to-call number and enquiry form on every page.", "Where your range ends, stated plainly."] },
        { title: "Give each support its own page", paragraphs: [
          "Participants and families search for what they need in everyday words: \"support worker Frankston\", \"community access\", \"help at home\", \"respite\". Give each support a page explaining what it involves, who it suits, how you match workers to participants and what the first steps are.",
          "Add an honest availability note to each page and update it when things change. A dated line such as \"taking new participants for weekday community access in Frankston\" is more useful than a general promise.",
        ] },
        { title: "Be clear about registration, pricing and agreements", paragraphs: [
          "Say plainly whether you are a registered NDIS provider and which plan management types you work with: NDIA-managed, plan-managed or self-managed. Coordinators and plan managers often check this before anything else.",
          "Explain how pricing works, how service agreements are set up and how participants can give feedback or make a complaint. The NDIS Code of Conduct asks all providers to be honest and transparent, and registered providers must also meet the NDIS Practice Standards, so clear information here is both good marketing and part of your obligations.",
        ], checklist: ["Registration status stated.", "Plan management types listed.", "Pricing, agreements and complaints explained."] },
        { title: "Make the site accessible and easy to read", paragraphs: [
          "Many visitors use screen readers, magnification or simplified layouts, and some are reading on behalf of someone else. Follow the main points of the Web Content Accessibility Guidelines: good colour contrast, readable text, alt text on images, captions on videos and forms that work with a keyboard.",
          "Write in plain language with short sentences and clear headings. Consider an Easy Read version of key pages, such as how to get started and how to make a complaint.",
        ], links: [{ title: "NDIS provider website checklist", path: "/blog/ndis-provider-website-checklist" }] },
        { title: "Use photos and stories only with consent", paragraphs: [
          "Real photos of your team and community activities build trust far more than stock images. Get written consent before using any participant's photo, name or story, explain where it will appear and make it easy to withdraw.",
          "Many providers find that photos of staff, vehicles and local places, like the Frankston foreshore or community venues, tell the story without featuring participants at all.",
          "Our guide to websites for NDIS providers in Cranbourne covers referral pages and availability notes in more depth.",
        ], links: [{ title: "Website for NDIS providers in Cranbourne", path: "/blog/website-ndis-providers-cranbourne" }] },
        { title: "Build an easy path for coordinators, then measure it", paragraphs: [
          "Give support coordinators their own referral page with a short form, the information you need, current availability by area and a named contact who replies quickly. Make sure every referral gets an answer, even when it is no.",
          "Track enquiries and referral forms from the website, and ask every new participant how they found you. Search Console shows which searches bring visitors to each page, and your Google Business Profile shows calls and website clicks.",
          "Seam Media builds websites for providers in Frankston and the south-east. Our page on web design in Frankston explains how we build local sites, and our NDIS marketing page covers websites, Google Maps and Google Ads for providers, including a written 60-day review for new Google Ads clients, with the details on that page. Once the site is live, our page on SEO services in Frankston covers getting its pages found on Google, and our page on digital marketing in Frankston shows how the website, ads and social content work together.",
        ], links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, { title: "SEO services in Frankston", path: "/frankston/seo" }, { title: "Digital marketing in Frankston", path: "/frankston" }] },
      ],
      sources: [ndisCode, ndisPracticeStandards, wcag, googleServiceArea, googleHelpful],
      links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-15",
    category: "Trades",
    excerpt: "SEO for electricians on the Mornington Peninsula: a Google profile set up for a long, spread-out area, a page per electrical job, honest town pages, reviews, trust signals and tracking calls.",
    guide: {
      title: "SEO for electricians on the Mornington Peninsula: getting found from Mornington to Rosebud",
      path: "/blog/seo-electricians-mornington-peninsula",
      description: "SEO for electricians on the Mornington Peninsula: Google profile, a page per job, honest town pages, reviews, trust signals and call tracking.",
      published: "2026-12-15", modified: "2026-12-15",
      intro: [
        "The Mornington Peninsula is long and spread out. An electrician based in Mornington might take jobs in Mount Martha, Dromana, Rosebud and Hastings, but a customer in Rye or Sorrento will usually search for someone close by. On top of that, the peninsula has a mix of work you don't see everywhere: permanent homes, holiday houses that need work between bookings, rural properties, and shops and cafes that get busy in summer.",
        "This guide covers the SEO that helps an electrician get found across the peninsula for the jobs they want, and how to tell whether it is turning into calls.",
      ],
      sections: [
        { title: "Set your Google Business Profile up for the peninsula", paragraphs: [
          "For searches like \"electrician Mornington\" or \"electrician Rosebud\", Google shows map results first. Google says local results depend mainly on relevance, distance and prominence. Distance is the one you can't change, so be realistic about where you can rank: your strongest results will usually be near your base.",
          "Pick the primary category that fits your main work, list every service you offer and set your service area to the towns you actually want to cover. If you work from home, hide your address and use the service area instead. Keep the business name exactly as it appears on your van and invoices, because adding towns or keywords to the name breaks Google's guidelines.",
        ], checklist: ["Primary category matching your main work.", "Every service listed, including smaller jobs you want more of.", "Service area set to the towns you really cover."] },
        { title: "Give each electrical job its own page", paragraphs: [
          "Switchboard upgrades, lighting, power points, EV charger installs, smoke alarms, fault finding and solar or battery work are separate searches made by different people. One page per job lets you explain what is involved, roughly how long it takes and what affects the price, without stuffing everything onto one services page.",
          "If you do commercial work for peninsula shops, wineries or cafes, give it its own page as well. Business owners want to know about after-hours work, testing and tagging, and how you keep disruption to a minimum in their busy season.",
          "Our guide to SEO for electricians in Dandenong goes into the job page approach in more detail.",
        ], checklist: ["One page per high-value job.", "A separate page for commercial work.", "What affects cost and timing on each page."], links: [{ title: "SEO for electricians in Dandenong", path: "/blog/seo-electricians-dandenong" }] },
        { title: "Write town pages that say something real", paragraphs: [
          "A page for Mornington and one for the southern peninsula towns can help, as long as each says something a copy for another town wouldn't. Mention the work you do most there, such as older homes that need switchboard upgrades, holiday houses with lighting and safety switch jobs, or rural properties with sheds and pumps, and show recent jobs with photos and the owner's permission.",
          "Avoid making a page for every town with only the name swapped. Google's spam policies treat pages made only to rank for place names as doorway pages, and they can hold the whole site back.",
        ] },
        { title: "Show the trust signals customers look for", paragraphs: [
          "People letting an electrician into their home want reassurance. Show your electrical licence number, insurance, any manufacturer accreditations for products you install, and real photos of your team and vans. Put these on every page, not just the about page.",
          "Explain the paperwork too. In Victoria, customers can ask about the Certificate of Electrical Safety for their job, and Energy Safe Victoria has a plain-language page for consumers you can link to. A short note on what you provide when the job is finished answers a question before it is asked.",
        ], checklist: ["Licence number and insurance on every page.", "Real photos of your team and work.", "A note on the certificates and paperwork you provide."] },
        { title: "Build reviews and local mentions", paragraphs: [
          "Ask every customer for a Google review once the job is done, with a direct link sent by text. Google doesn't allow offering anything in return or only asking the customers you expect to be happy, so ask everyone. Reply to each review, and mention the job and town where it is natural.",
          "Keep your business name, number and address the same on your website, your Google profile and the directories people use. Links from local businesses you already work with, such as builders, property managers and holiday rental managers, help more than any bulk directory package.",
        ] },
        { title: "Measure calls, not just rankings", paragraphs: [
          "Rankings shift from town to town along the peninsula, so one ranking report can mislead. Track calls from your Google profile and website, completed forms and the searches in Search Console that bring visitors. Give each page a clear title naming the job and area, as Google's SEO starter guide suggests, then check which pages bring enquiries.",
          "Seam Media helps electricians and other trades across the peninsula and the south-east get found. Our page on SEO on the Mornington Peninsula explains how we work with local businesses, and our electrician marketing page covers local SEO, Google Maps and Google Ads for electricians, including an enquiry guarantee for new Google Ads clients, with the terms on that page. Our guide to SEO for plumbers uses the same page-per-job approach for another trade that relies on urgent calls, and our guide to local SEO for tradies covers the basics for any trade.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "SEO for plumbers", path: "/blog/seo-for-plumbers" }, { title: "Local SEO for tradies", path: "/blog/seo-for-tradies" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleProfileRules, googleReviewPolicy, googleSpam, googleSeoStarter, energySafeCoes],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, fencerLink, packagesLink],
    },
  },
  {
    date: "2026-12-16",
    category: "NDIS & allied health",
    excerpt: "Marketing for chiropractors in Frankston: clear information on appointments and fees, an accurate Google profile, practitioner profiles, Ahpra's advertising rules, referral relationships and measuring bookings.",
    guide: {
      title: "Marketing for chiropractors in Frankston: being easy to find and choose",
      path: "/blog/marketing-chiropractors-frankston",
      description: "Marketing for chiropractors in Frankston: clear appointment and fee information, Google profile, practitioner profiles, Ahpra rules and bookings.",
      published: "2026-12-16", modified: "2026-12-16",
      intro: [
        "Someone in Frankston, Seaford or Langwarrin with a sore back usually searches, looks at two or three nearby clinics and books with the one that makes it easiest. They want to know who they will see, what the first appointment involves, what it costs and when they can get in. A clinic that answers those questions clearly tends to win the booking.",
        "This guide covers how a chiropractic clinic in Frankston can be easy to find and easy to choose, while staying inside the advertising rules for registered health practitioners.",
      ],
      sections: [
        { title: "Answer the practical questions on your website", paragraphs: [
          "Put the basics where people can find them in seconds: what happens at a first appointment, how long it takes, fees for initial and follow-up visits, whether you offer health fund rebates on the spot, parking and access, and your opening hours, including early mornings, evenings and Saturdays if you open then.",
          "Online booking matters. If people can see available times and book without calling, more of them will book outside business hours. Link to it from every page and from your Google profile.",
        ], checklist: ["First appointment explained in plain words.", "Fees and rebate information kept current.", "Online booking linked from every page."], links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }] },
        { title: "Keep your Google profile complete and accurate", paragraphs: [
          "Searches like \"chiropractor Frankston\" show map results before websites. Fill in the primary category, the services you offer, accurate hours, photos of the clinic and your booking link, and make sure the details match your website. Google says local results depend mainly on relevance, distance and prominence, so a complete profile and steady genuine reviews both help.",
          "Ask patients for reviews in a way that follows Google's rules: ask everyone, never offer anything in return. Reply in general terms and never confirm someone is a patient or discuss their care in a public reply.",
        ], checklist: ["Category, services, hours and booking link complete.", "Clinic photos that show the real space.", "Review replies that keep patient details private."] },
        { title: "Introduce each practitioner properly", paragraphs: [
          "People want to know who will treat them. Give each chiropractor a short profile with a photo, their qualifications, the people they often see, such as office workers, tradies or older adults, and how they approach a first visit. Keep it warm and factual.",
          "Avoid comparing practitioners or claiming one is the best in Frankston. Plain descriptions of experience and approach are more convincing and stay inside the rules.",
        ] },
        { title: "Follow Ahpra's advertising rules", paragraphs: [
          "Chiropractors are registered through Ahpra and the Chiropractic Board of Australia, so the advertising rules for regulated health services apply to your website, Google profile, social media and ads. Ahpra's guidelines rule out misleading claims, testimonials about clinical care and offers that encourage people to use services they may not need, and they expect claims about what treatment can achieve to be supported by acceptable evidence.",
          "In practice, describe the conditions you assess and treat in measured language, avoid promising outcomes, and take care with first-visit offers: any offer needs its terms stated and shouldn't push people into treatment. The Chiropractic Board's codes and guidelines page links the current advertising guidance.",
        ], checklist: ["No claims of guaranteed or permanent results.", "No patient testimonials about treatment.", "Offers with clear terms, never pressure to book."] },
        { title: "Build referral relationships", paragraphs: [
          "Local GPs, physios, massage therapists, personal trainers and gyms in the Frankston area see people who may benefit from a chiropractor. Make it easy to refer: a short page for referrers with how to refer, what information helps and a named contact.",
          "Keep in touch with referrers when you add a practitioner or extend your hours. A quarterly email or a visit to nearby practices often does more than a month of social posts.",
          "Our guide to allied health marketing in Frankston covers referrals and the local area in more detail.",
        ], links: [{ title: "Allied health marketing in Frankston", path: "/blog/allied-health-marketing-frankston" }] },
        { title: "Use ads carefully and measure bookings", paragraphs: [
          "Google Ads can fill gaps in the appointment book when you have capacity. Use search ads that match what people type, keep the wording factual and within Ahpra's rules, and remember Google's personalised advertising policy restricts targeting people based on health conditions. Count online bookings and calls as conversions.",
          "Ask every new patient how they found you and record the answer. After a few months, you will know which sources bring patients who stay.",
          "Seam Media works with health practices in Frankston and across the south-east. Our page on SEO in Frankston explains how we help local businesses get found, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page. If you are deciding which channels to start with, our page on digital marketing in Frankston covers how they fit together.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for allied health practices", path: "/allied-health-marketing" }] },
      ],
      sources: [chiroBoard, ahpraGuidelines, ahpraAdvertising, googleLocal, googleReviewPolicy, googlePersonalisedAds],
      links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for allied health practices", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-17",
    category: "Trades",
    excerpt: "Google Ads for plumbers in Frankston: separate campaigns for urgent calls and planned work, tight location targeting, ad scheduling, negative keywords, call tracking and a budget you can sustain.",
    guide: {
      title: "Google Ads for plumbers in Frankston: urgent calls, planned jobs and local targeting",
      path: "/blog/google-ads-plumbers-frankston",
      description: "Google Ads for plumbers in Frankston: urgent and planned campaigns, local targeting, ad scheduling, negative keywords and call tracking.",
      published: "2026-12-17", modified: "2026-12-17",
      intro: [
        "When a hot water system dies or a drain backs up in Frankston, Seaford or Karingal, people search on their phone and call one of the first plumbers they see. Google Ads can put you there, but it can also spend money quickly on calls from too far away, searches for DIY parts and jobs you don't want.",
        "This guide covers how a Frankston plumber can set up Google Ads to bring the right calls from the right suburbs, and how to tell whether it is paying off.",
      ],
      sections: [
        { title: "Split urgent work from planned work", paragraphs: [
          "Urgent searches like \"blocked drain plumber Frankston\" or \"burst pipe\" behave differently from planned ones like \"hot water system replacement\" or \"bathroom renovation plumber\". Urgent searchers call straight away and expect you soon. Planned searchers compare, read reviews and often fill in a form.",
          "Put them in separate campaigns or ad groups with their own budgets and ads. That way you can turn urgent ads up or down based on how many plumbers you have on the road without touching planned work.",
        ], checklist: ["Separate campaigns for urgent and planned jobs.", "Ads written for each kind of search.", "Landing pages that match each job."] },
        { title: "Target the suburbs you can reach quickly", paragraphs: [
          "Google lets you target by suburb, postcode or radius, and choose whether to show ads to people in those places or also to people interested in them. For a plumber, showing ads to people located in your area is usually the safer choice, because it avoids clicks from people elsewhere who are only researching.",
          "Start with the suburbs you can reach fast, such as Frankston, Frankston South, Seaford, Karingal, Langwarrin and Carrum Downs, and add more only when the first set is working. You can set different bids for nearer and further suburbs.",
        ] },
        { title: "Choose keywords and block the wrong searches", paragraphs: [
          "Use phrase and exact match for the jobs you want, and check the search terms report every week to see what people actually typed. Add negative keywords for searches that waste money, such as jobs, apprenticeships, courses, parts, DIY, wholesale and suburbs you don't cover.",
          "Keep a shared negative list across campaigns. It is one of the simplest ways to stop the budget leaking.",
          "Our guide to Google Ads for plumbers covers keywords and budgets in more detail.",
        ], checklist: ["Phrase and exact match for core jobs.", "Search terms reviewed weekly.", "A shared negative keyword list."], links: [{ title: "Google Ads for plumbers", path: "/blog/google-ads-for-plumbers" }] },
        { title: "Schedule ads around when you can answer", paragraphs: [
          "An ad that rings an unanswered phone wastes money. Use ad scheduling so urgent ads run only when someone can pick up, and lower bids or pause outside those hours unless you genuinely offer after-hours call-outs.",
          "If you do offer after-hours work, say so in the ad and make sure the phone is answered. A missed after-hours call often goes straight to the next plumber in the results.",
          "Write ads that answer the questions an urgent caller has: how soon you can attend, which suburbs you cover, that you are licensed and how to call. Send planned-work ads to a page about that job, with photos, what affects the price and a short quote form, rather than to your home page.",
        ], links: [{ title: "Web design for Frankston businesses", path: "/frankston/web-design" }] },
        { title: "Track calls and forms, not clicks", paragraphs: [
          "Clicks tell you very little. Set up call tracking from your ads and website, count completed quote forms, and decide what counts as a real enquiry, such as a call of a set length. Google explains how to measure calls from ads, including calls from the number shown in the ad itself.",
          "Once a month, compare the cost per enquiry with what an average job is worth to you. That number, not clicks or impressions, tells you whether to keep going.",
          "Listen to a sample of call recordings or keep a simple log of what each caller wanted. If many calls are for work you don't do or from areas you don't cover, fix the keywords and locations before raising the budget.",
        ] },
        { title: "Set a budget you can keep up", paragraphs: [
          "Google Ads works best when it runs steadily long enough to learn which searches turn into calls. Pick a daily budget you can sustain for at least a couple of months, and change one thing at a time so you can see what made the difference.",
          "Seam Media manages Google Ads for plumbers and other trades in Frankston and across the south-east. Our page on digital marketing in Frankston explains how we work with local businesses, our Google Ads management page covers how we run accounts, and our plumber marketing page includes an enquiry guarantee for new Google Ads clients, with the terms on that page.",
          "Our guide to Google Ads in Frankston for electricians covers the same local settings for another trade, including splitting urgent call-outs from planned work. If you also want to show up below the ads, our page on SEO in Frankston covers Google Maps and the organic results, and our guide to SEO for plumbers explains the job pages and reviews that bring calls without paying for each click.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, { title: "Google Ads in Frankston for electricians", path: "/blog/google-ads-electricians-frankston" }, { title: "SEO in Frankston", path: "/frankston/seo" }, { title: "SEO for plumbers", path: "/blog/seo-for-plumbers" }] },
      ],
      sources: [googleLocationTargeting, googleMatchTypes, googleSearchTerms, googleNegatives, googleAdSchedule, googleCalls],
      links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2026-12-18",
    category: "NDIS & allied health",
    excerpt: "Dietitian marketing in Dandenong: clear services and fees, GP and specialist referrals, NDIS participants, information for a multilingual community, an accurate Google profile and careful claims.",
    guide: {
      title: "Dietitian marketing in Dandenong: reaching clients, GPs and NDIS participants",
      path: "/blog/dietitian-marketing-dandenong",
      description: "Dietitian marketing in Dandenong: clear services and fees, GP referrals, NDIS participants, multilingual information and an accurate Google profile.",
      published: "2026-12-18", modified: "2026-12-18",
      intro: [
        "A dietitian in Dandenong usually gets clients from several directions at once: people searching for help with diabetes, gut health or weight, GPs and specialists referring patients, families of children with feeding difficulties, and NDIS participants whose plans include therapy supports. Each group wants slightly different information before they get in touch.",
        "This guide covers how a dietetics practice in Dandenong and the surrounding suburbs can be easy to find and easy to choose, for each of those groups.",
      ],
      sections: [
        { title: "Be clear about what you help with", paragraphs: [
          "List the areas you actually work in, such as diabetes, heart health, gut health, eating disorders, paediatrics, sports nutrition or disability and feeding support, and give the main ones a page each. Explain what a first appointment involves, how long it takes and what people should bring.",
          "Put fees, rebate information and how referrals work at your practice in one easy place. If you offer telehealth or home visits, say which suburbs and which services.",
        ], checklist: ["A page for each main area of practice.", "First appointment explained simply.", "Fees, rebates and referrals on one page."] },
        { title: "Use the right credentials and keep claims careful", paragraphs: [
          "Dietitians are not registered through Ahpra. The profession is self-regulated, and Dietitians Australia, which runs the Accredited Practising Dietitian (APD) credential, is a full member of the National Alliance of Self Regulating Health Professions. Show the APD credential clearly where it applies, because GPs and clients look for it.",
          "Even without Ahpra's rules, keep claims measured. Avoid promising weight loss figures or cures, and describe what you do and how you support people. Consumer law still applies to misleading advertising, and careful wording builds trust with referrers.",
        ] },
        { title: "Make referring easy for GPs and specialists", paragraphs: [
          "Dandenong has many GP clinics, specialists and community health services. A short page for referrers should explain how to refer, what information helps, your current wait times and a named contact. Send a brief update to local clinics when you add a dietitian or new appointment times.",
          "If you see clients with chronic conditions, explain on your website how Medicare-supported referrals from a GP work at your practice, in plain words.",
          "After a first appointment, a short letter back to the referring GP, with the client's consent, keeps you front of mind. Referrers send more people to practices that communicate clearly and quickly.",
        ], checklist: ["A referrer page with a named contact.", "Current wait times.", "Regular updates to local clinics."] },
        { title: "Explain how you work with NDIS participants", paragraphs: [
          "Some participants' plans fund dietetics as a therapy support. Say clearly whether you see NDIS participants, which ways their plans can be managed for you to be paid, and what you provide, such as mealtime management plans or reports for planning meetings.",
          "The NDIS Code of Conduct applies to all NDIS providers, registered or not, so the way you describe and deliver supports needs to be honest and respectful. Support coordinators often make the first approach, so a clear NDIS page helps them refer.",
        ] },
        { title: "Reach Dandenong's multilingual community", paragraphs: [
          "Dandenong is a very culturally diverse community, and many clients read in their second or third language or book on behalf of a parent. If your dietitians speak other languages or have experience with particular cuisines and food traditions, say so on their profiles and your Google profile. Offer interpreter information where you use it.",
          "Food advice that respects what people actually cook and eat is a genuine reason to choose a practice. Show it in plain words, with examples where you can.",
          "Our guide to physio marketing in Dandenong covers multilingual information and local referrers in more detail.",
        ], links: [{ title: "Physio marketing in Dandenong", path: "/blog/physio-marketing-dandenong" }] },
        { title: "Keep your Google profile accurate and measure enquiries", paragraphs: [
          "Searches like \"dietitian Dandenong\" show map results first. Fill in the category, services, hours, address and booking link, and make sure they match your website. Google says local results depend mainly on relevance, distance and prominence, so a complete profile and genuine reviews help.",
          "Ask each new client how they found you, whether a GP, Google, the NDIS or a friend, and record it. After a few months you will know where to focus.",
          "If you run Google Ads, use search ads that match what people type, such as \"dietitian Dandenong\" or \"diabetes dietitian\", and keep the wording factual. Google's personalised advertising policy restricts targeting people based on health conditions, so let the search itself do the targeting.",
          "Seam Media works with health practices in Dandenong and across the south-east. Our page on SEO in Dandenong explains how we help local businesses get found, and our allied health marketing page covers websites, Google Maps and Google Ads for practices, including a written 60-day review for new Google Ads clients, with the details on that page. Our Dandenong marketing agency page explains how we plan search, ads, websites and social content together.",
        ], links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing agency in Dandenong", path: "/dandenong" }, { title: "Marketing for allied health practices", path: "/allied-health-marketing" }] },
      ],
      sources: [dietitiansAustralia, nasrhpMembers, ahpraBoards, ndisCode, googleLocal, googleProfileRules, googlePersonalisedAds],
      links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Marketing agency in Dandenong", path: "/dandenong" }, { title: "Marketing for allied health practices", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-19",
    category: "Trades",
    excerpt: "SEO for fencing companies in Cranbourne: a Google profile for Casey, a page per fence type, estate and suburb pages that say something real, project photos, reviews and tracking quote requests.",
    guide: {
      title: "SEO for fencing companies in Cranbourne: getting found across Casey's new estates",
      path: "/blog/seo-fencing-companies-cranbourne",
      description: "SEO for fencing companies in Cranbourne: Google profile, a page per fence type, real estate pages, project photos, reviews and quote tracking.",
      published: "2026-12-19", modified: "2026-12-19",
      intro: [
        "Cranbourne and the surrounding Casey suburbs, such as Clyde North, Botanic Ridge and Cranbourne East, are full of new homes, and nearly every one needs fencing: boundary fences shared with neighbours, front fences, pool fences and gates. Owners usually search, look at photos and ask two or three companies for quotes.",
        "This guide covers the SEO that gets a fencing company found across Cranbourne and Casey, and how to tell whether it is bringing quote requests.",
      ],
      sections: [
        { title: "Set up your Google Business Profile for Casey", paragraphs: [
          "For searches like \"fencing Cranbourne\" or \"fencer Clyde North\", Google shows map results first. Google says local results depend mainly on relevance, distance and prominence. Choose the primary category that fits, list every service, such as timber paling, Colorbond, pool fencing, gates and retaining walls, and set your service area to the suburbs you want.",
          "Add photos of finished jobs often. Fencing is a visual decision, and a profile with recent real photos gives people a reason to call. Keep the business name exactly as you trade, without suburbs or keywords added.",
        ], checklist: ["Primary category and every fence type listed.", "Service area set to the Casey suburbs you want.", "New project photos added regularly."] },
        { title: "Give each fence type its own page", paragraphs: [
          "Someone after a Colorbond boundary fence is searching for something different from someone needing a glass pool fence or a timber front fence. A page for each type lets you explain materials, heights, typical timeframes and what affects the price, with photos of that type only.",
          "Include practical answers: how shared boundary fences are usually arranged with neighbours, how you handle removal of the old fence, and what happens with gates and slopes. These are the questions people ask on the phone, so answering them on the page saves time.",
        ], checklist: ["One page per fence type.", "Photos of that type on its page.", "Answers to common questions about neighbours, removal and slopes."] },
        { title: "Write estate and suburb pages that say something real", paragraphs: [
          "A page for Cranbourne and one for the newer estates around it can help, as long as each one is genuinely useful. Mention the fence styles common in the area, any estate design guidelines owners should check with their developer, and recent jobs nearby with photos and the owner's permission.",
          "Don't make dozens of near-identical suburb pages with the name swapped. Google's spam policies treat pages made only to rank for place names as doorway pages, and they rarely help.",
          "Our guide to SEO for concreters in Cranbourne covers area pages for Casey's new estates in more detail.",
        ], links: [{ title: "SEO for concreters in Cranbourne", path: "/blog/seo-concreters-cranbourne" }] },
        { title: "Get reviews and links from local work", paragraphs: [
          "Ask every customer for a Google review once the fence is finished, with a direct link sent by text, and ask everyone, because Google doesn't allow selective requests or incentives. Reply to each review and mention the fence type and suburb where it is natural.",
          "Builders, landscapers and pool installers in Casey often need a fencer. Links and referrals from them are worth more than any bulk directory package. Keep your name, number and address the same everywhere you are listed.",
        ] },
        { title: "Learn from a fencing business that grew in search", paragraphs: [
          "The South East Fencer, a Frankston-area fencing business, shows what steady SEO can do. Its supplied Google Search Console report records 5.38k clicks and 437k impressions, with an average position of 9.5, and daily clicks from Google grew from about 3 to more than 20 by mid-2026. Those clicks are website visits from search, not confirmed enquiries, but they show what consistent local visibility looks like.",
          "The case study has the charts and the full story.",
        ], links: [{ title: "The South East Fencer case study", path: "/case-studies/the-south-east-fencer" }] },
        { title: "Make quoting easy and measure enquiries", paragraphs: [
          "Put a tap-to-call number and a short quote form on every page, and ask for the fence length and type, the suburb and a photo if possible. Track calls, forms and the searches in Search Console that bring visitors, rather than relying on one ranking report.",
          "Reply to quote requests quickly. Owners in new estates often contact several fencers at once, and the first clear, friendly reply with a site visit time often wins the job. Give each page a title that names the fence type and area, as Google's SEO starter guide suggests, so people can see straight away that you do what they need.",
          "Seam Media helps fencing companies and other trades across Casey and the south-east get found. Our page on SEO in Cranbourne explains how we work with local businesses, and our tradie marketing page covers local SEO, Google Maps and Google Ads for trades, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, { title: "Local SEO for tradies", path: "/blog/seo-for-tradies" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleProfileRules, googleReviewPolicy, googleSpam, googleSeoStarter],
      links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, fencerLink, packagesLink],
    },
  },
  {
    date: "2026-12-20",
    category: "NDIS & allied health",
    excerpt: "Support coordination marketing in Frankston: a clear explanation of what you do, honest availability, plan managers and allied health as referrers, the NDIS Code of Conduct and an accurate Google profile.",
    guide: {
      title: "Support coordination marketing in Frankston: reaching participants, families and plan managers",
      path: "/blog/support-coordination-marketing-frankston",
      description: "Support coordination marketing in Frankston: explain what you do, show availability, work with referrers and follow the NDIS Code of Conduct.",
      published: "2026-12-20", modified: "2026-12-20",
      intro: [
        "Participants and families in Frankston and the surrounding suburbs often find a support coordinator through someone else: a plan manager, a local area coordinator, an allied health practice or another family. When they do search, they want to know quickly whether you have capacity, whether you understand their situation and how you would work with them.",
        "This guide covers how a support coordination business in Frankston can be easy to find and easy to choose, while keeping to the NDIS rules on honest conduct.",
      ],
      sections: [
        { title: "Explain what support coordination is, in plain words", paragraphs: [
          "Many participants and families aren't sure what a support coordinator does, or whether their plan includes it. Explain it simply on your website: helping people understand and use their plan, finding and connecting with providers, and building their own ability to manage supports over time.",
          "Say who you work with most, such as young people, adults with psychosocial disability or families of children, and the Frankston area suburbs you cover in person.",
        ], checklist: ["A plain explanation of support coordination.", "Who you work with most.", "The suburbs you visit in person."] },
        { title: "Be honest about capacity", paragraphs: [
          "The most common question is \"do you have room?\". Keep a dated availability note on your website and update it when it changes. If you're full, say so and suggest what people can do next. That honesty builds trust with participants and referrers alike.",
          "Make first contact easy: a phone number, a short form and a clear note on what happens next and how quickly you reply.",
        ] },
        { title: "Work with the people who refer", paragraphs: [
          "Plan managers, local area coordinators, allied health practices and community organisations around Frankston are your main referrers. Give them a page that explains how to refer, what information helps and who to contact, and keep them updated when your capacity changes.",
          "Our guide to NDIS referrals and support coordinators covers how referral relationships work, and our guide to support coordination marketing in Dandenong looks at the same work in another area.",
        ], checklist: ["A referrer page with a named contact.", "Capacity updates sent to referrers.", "Relationships with local allied health and community groups."], links: [{ title: "NDIS referrals and support coordinators", path: "/blog/ndis-referrals-support-coordinators" }, { title: "Support coordination marketing in Dandenong", path: "/blog/support-coordination-marketing-dandenong" }] },
        { title: "Keep to the NDIS Code of Conduct", paragraphs: [
          "The NDIS Code of Conduct applies to all NDIS providers, registered or not. It expects providers to act with integrity, honesty and transparency, and to respect participants' rights to make their own choices. Your marketing should reflect that: no pressure, no promises about plan outcomes and no suggestion that people must use other services you're connected with.",
          "Participants choose their own providers. Say clearly that you help people find options and that the choice is theirs. If you're a registered provider, the NDIS Practice Standards also apply and are checked at audit.",
        ], checklist: ["No promises about plan reviews or funding.", "Clear that participants choose their own providers.", "No pressure to use connected services."] },
        { title: "Keep your Google profile and website accurate", paragraphs: [
          "Searches like \"support coordinator Frankston\" show map results first. If you visit people rather than seeing them at an office, set a service area and hide your address. Keep the business name as you trade, without suburbs or keywords added. Google says local results depend mainly on relevance, distance and prominence.",
          "Make the website accessible: clear headings, readable text, plain language and a phone number that's easy to find. Many visitors are families or carers reading on a phone between other tasks. The W3C's accessibility guidelines are a useful reference for contrast, text size and forms.",
          "Introduce your coordinators with a photo and a few lines on their background and the people they often work with. Participants are choosing someone they will talk to regularly, so a real face and a plain description matter more than a list of services.",
        ] },
        { title: "Measure where participants come from", paragraphs: [
          "Ask each new participant or family how they found you and record it: plan manager, local area coordinator, allied health, Google or word of mouth. Over a few months that shows which relationships to invest in.",
          "Track calls and form enquiries from your website and Google profile too, and check Search Console for the searches that bring visitors. If people find you for \"support coordinator Seaford\" or \"psychosocial support coordinator\", that tells you which pages to strengthen.",
          "Seam Media works with NDIS providers in Frankston and across the south-east. Our page on SEO in Frankston explains how we help local businesses get found, and our NDIS marketing page covers websites, Google Maps and Google Ads for providers, including a written 60-day review for new Google Ads clients, with the details on that page. Our page on digital marketing in Frankston covers how your website, search and social content can be planned as one.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }] },
      ],
      sources: [ndisCode, ndisPracticeStandards, googleLocal, googleServiceArea, googleProfileRules, wcag],
      links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-21",
    category: "Trades",
    excerpt: "Google Ads for builders in Cranbourne: separate campaigns for new homes, extensions and renovations, targeting Casey's growth suburbs, negative keywords, landing pages with real projects and tracking enquiries.",
    guide: {
      title: "Google Ads for builders in Cranbourne: extensions, new homes and local targeting",
      path: "/blog/google-ads-builders-cranbourne",
      description: "Google Ads for builders in Cranbourne: campaigns by job type, Casey targeting, negative keywords, project landing pages and enquiry tracking.",
      published: "2026-12-21", modified: "2026-12-21",
      intro: [
        "Cranbourne and the Casey growth suburbs around it have a steady flow of building work: new homes on estate blocks, extensions for growing families, renovations of older homes in established streets and granny flats. Each of those is a large decision, so owners research for weeks, compare builders and look closely at past work before they make contact.",
        "This guide covers how a builder in Cranbourne can use Google Ads to reach those owners at the right moment, without spending on searches that will never become a job.",
      ],
      sections: [
        { title: "Separate campaigns by type of build", paragraphs: [
          "Searches for \"home extension builder Cranbourne\", \"custom home builder Casey\" and \"bathroom renovation\" come from different people with different budgets and timeframes. Put each job type you want in its own campaign or ad group, with ads and a landing page that match.",
          "That also lets you control spend. If your schedule is full of extensions, you can turn that campaign down and keep new home enquiries coming.",
        ], checklist: ["One campaign or ad group per job type.", "Ads that name the job and area.", "A matching landing page for each."] },
        { title: "Target the suburbs you build in", paragraphs: [
          "Use location targeting for the suburbs you actually take on, such as Cranbourne, Cranbourne North, Clyde North, Botanic Ridge and Berwick, and choose to show ads to people located in those places. Google lets you target by suburb, postcode or radius, and set different bids for each.",
          "Building enquiries can come from people who live elsewhere but are building in Casey. If that matters to you, test location interest carefully in a separate campaign and watch the search terms closely.",
        ] },
        { title: "Choose keywords and exclude the wrong searches", paragraphs: [
          "Use phrase and exact match for the work you want, and review the search terms report every week. Add negative keywords for searches that won't become jobs: building courses, jobs and apprenticeships, house plans, display homes if you don't build them, kit homes, DIY and materials.",
          "Our guide to Google Ads for builders on the Mornington Peninsula covers keywords and budgets for builders in more detail.",
        ], checklist: ["Phrase and exact match for core work.", "Weekly search terms review.", "Negatives for courses, jobs, plans and DIY."], links: [{ title: "Google Ads for builders on the Mornington Peninsula", path: "/blog/google-ads-builders-mornington-peninsula" }] },
        { title: "Send clicks to pages that show real projects", paragraphs: [
          "Owners want proof before they enquire. Each landing page should show completed projects of that type, ideally in Casey, with photos, a short description of the brief and how long it took. Include your builder registration details, insurance and the steps from first meeting to handover.",
          "Keep the enquiry form short, but ask the questions that help you qualify: suburb, type of work, rough timeframe and whether plans exist yet. That saves time on both sides.",
        ], checklist: ["Real projects of that type on each page.", "Registration and insurance details shown.", "A short form with a few qualifying questions."] },
        { title: "Track enquiries and judge on quality", paragraphs: [
          "Set up conversion tracking for calls and forms before spending much. Google explains how to measure calls from ads. Then look beyond the count: record which enquiries became site meetings, quotes and signed jobs, because a few good extension enquiries are worth far more than many vague ones.",
          "Building has a long sales cycle, so judge results over months, not weeks, and keep a steady budget long enough to learn.",
          "Answer enquiries promptly and follow up. Owners planning a build or extension often talk to several builders, and the one who replies clearly, books a site visit and explains the next steps is often the one they remember.",
        ] },
        { title: "Schedule ads and set a sensible budget", paragraphs: [
          "Building enquiries often come in the evening and on weekends, when owners have time to research. Look at when your conversions happen and use ad scheduling to put more budget there, rather than spreading it evenly.",
          "Set a daily budget you can sustain for several months rather than a large burst. A steady budget gives Google enough data to learn which searches turn into enquiries, and gives you enough enquiries to judge their quality. Change one thing at a time, such as a keyword group or a landing page, so you can see what made the difference.",
          "Seam Media manages Google Ads for builders in Cranbourne and across the south-east. Our page on SEO in Cranbourne explains how we work with local businesses, our Google Ads management page covers how we run accounts, and our builder marketing page includes an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Marketing for builders", path: "/builder-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }] },
      ],
      sources: [googleLocationTargeting, googleMatchTypes, googleSearchTerms, googleNegatives, googleAdSchedule, googleCalls],
      links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Marketing for builders", path: "/builder-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2026-12-22",
    category: "NDIS & allied health",
    excerpt: "Physio marketing in Frankston: test your own search and booking path, fill the appointments you actually have, build sports and surgical referrals, stay within Ahpra's rules and measure first appointments.",
    guide: {
      title: "Physio marketing in Frankston: being easy to find, choose and book",
      path: "/blog/physio-marketing-frankston",
      description: "Physio marketing in Frankston: check how patients find and book you, fill the gaps in your diary, build referrals and follow Ahpra's advertising rules.",
      published: "2026-12-22", modified: "2026-12-22",
      intro: [
        "A physio clinic in Frankston rarely has one marketing problem. One clinic is easy to find but hard to book. Another has a good website and almost no presence on Google Maps. A third is full on weeknights and quiet every weekday morning. Spending more on advertising only helps once you know which of those is yours.",
        "This guide starts with a short test you can do today, then works through what to fix, in an order that suits a busy clinic.",
      ],
      sections: [
        { title: "Start by booking with yourself", paragraphs: [
          "Take a phone that isn't logged in to your clinic's accounts and stand somewhere a patient might be, such as Frankston South, Seaford or Karingal. Search for \"physio near me\" and \"physio Frankston\", then for a problem you treat often. Note whether you appear on the map, what a stranger would see and how many taps it takes to reach a confirmed appointment.",
          "Then ring the clinic at lunchtime and again just after closing. If nobody answers, what happens next? Many clinics find the biggest leak here, and it costs nothing to fix.",
        ], checklist: ["Where you appear on the map from three different suburbs.", "How many taps from search result to confirmed booking.", "What a caller hears when nobody can answer."] },
        { title: "Market the appointments you have", paragraphs: [
          "Look at next month's diary before you plan anything. If evenings are full and mid-mornings are empty, the people to reach are retirees, shift workers, parents after school drop-off and people recovering from surgery, not office workers. If a new physio has just started with an open diary, their areas of interest should decide which pages and ads come first.",
          "Say it plainly on your website and Google profile: which days have space, which practitioners are taking new patients and whether you offer early or late appointments. Update it when it changes, because an old availability note is worse than none.",
        ] },
        { title: "Give each reason for visiting its own page", paragraphs: [
          "Back and neck pain, running and football injuries, rehabilitation after joint surgery, pelvic health, balance and falls: these are different people with different worries. A page for each should explain who it suits, which of your physios sees those patients, what the first appointment involves and how long it takes.",
          "Finish each page with the practical details that decide a booking. Is there parking or a step at the door? Can someone claim on private health on the spot? Do you take workers compensation, TAC or NDIS clients, and what should they bring? Answering those questions on the page saves your front desk repeating them on the phone.",
        ], checklist: ["One page for each main reason people visit.", "The physio who sees those patients named on the page.", "Access, parking, fees and funding answered."] },
        { title: "Complete your Google profile and ask for reviews fairly", paragraphs: [
          "Google says local results are based mainly on relevance, distance and prominence. You can't move the clinic closer to every searcher, but you can choose the right main category, list every service, keep public holiday hours correct and add current photos of the entrance, the reception area and the treatment rooms.",
          "Ask for reviews the same way for everyone. Google doesn't allow incentives for reviews or asking only the people you expect to be positive. When you reply, keep it general and don't confirm that the reviewer is a patient.",
        ] },
        { title: "Know where Ahpra draws the line", paragraphs: [
          "Physiotherapists are registered with the Physiotherapy Board of Australia through Ahpra. The advertising guidelines say advertising for a regulated health service must not be false or misleading, use testimonials about the service, create an unreasonable expectation of beneficial treatment or encourage unnecessary use of services. Any gift or discount needs its terms stated.",
          "In practice, that means no patient success stories on your website or social pages, no \"guaranteed relief\" and no pressure to book a block of sessions. Useful content is still open to you: how to prepare for a first visit, what a shoulder assessment involves or when to see a GP first.",
        ], checklist: ["No patient stories or quoted reviews about treatment.", "No promised results or recovery times.", "Offer terms shown beside the offer."] },
        { title: "Build referrals, then measure first appointments", paragraphs: [
          "Local GPs, surgeons, gyms, and football, netball and surf clubs all send people to physios. Choose five you would like a stronger relationship with. Give each a one-page summary of who you see, how soon you can see them and a direct contact, then keep that summary up to date. With the patient's consent, a brief note back after the first visit shows the referral was handled well.",
          "Record how every new patient found you, in the same words each time: Google search, Google Maps, GP, club, friend, sign. Count completed first appointments by source each month, not website visits. If you run Google Ads, bid on what people type, because Google restricts targeting based on health information.",
          "Our guide to allied health marketing in Frankston covers clinics with several professions. For help with the whole picture, our page on digital marketing in Frankston explains how we work with local businesses, and our allied health marketing page covers websites, Google Maps and Google Ads, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "Allied health marketing in Frankston: the guide", path: "/blog/allied-health-marketing-frankston" }] },
      ],
      sources: [ahpraGuidelines, physioBoard, googleLocal, googleReviewPolicy, googlePersonalisedAds],
      links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-23",
    category: "Trades",
    excerpt: "Website for electricians in Mornington: pages for older homes, renovations, holiday houses and local businesses, how to show your licence, what to put in a quote form and how to test the finished site.",
    guide: {
      title: "Website for electricians in Mornington: what peninsula customers check before calling",
      path: "/blog/website-electricians-mornington",
      description: "Website for electricians in Mornington: pages for the jobs you want, licence details, holiday-home owners, quote forms and how to test the site.",
      published: "2026-12-23", modified: "2026-12-23",
      intro: [
        "An electrician in Mornington can have four very different customers in one week: an owner renovating an older home near the beach, a family wanting a car charger in Mount Martha, a cafe on Main Street with a lighting fault and someone in Melbourne whose holiday house has lost power. All four may look at the same website, and each is checking something different.",
        "This guide looks at the site through their eyes, so you can decide which pages to build first and what each one needs to say.",
      ],
      table: { title: "What each customer is checking", headers: ["Customer", "What they want to know", "What to show them"], rows: [
        ["Renovator", "Have you worked in older homes, and can you work in with the builder?", "Rewiring and switchboard projects, with the stages explained"],
        ["Family at home", "Do you do this job, and what will affect the price?", "A page for the job, with photos they can send you"],
        ["Holiday-home owner", "Can you sort it out if I'm not there?", "How access, photos and approval work from a distance"],
        ["Local business", "Can you work around our opening hours?", "Commercial work, after-hours options and paperwork"],
      ] },
      sections: [
        { title: "Choose the jobs before the design", paragraphs: [
          "List the ten jobs you did most in the past year, then mark the ones you would like more of. Those are your first pages. For many electricians the list includes switchboard upgrades, rewiring, car chargers, lighting, fault finding and safety switches.",
          "Each page should cover one job: the signs that someone needs it, what you do on the day, what changes the price and what happens afterwards. Write it the way you would explain it at the kitchen bench. A page that answers real questions is more useful than a paragraph about quality workmanship.",
        ], checklist: ["One page per job you want more of.", "What changes the price, in plain words.", "Photos of your own finished work."] },
        { title: "Write a page for owners who live elsewhere", paragraphs: [
          "The peninsula has plenty of holiday homes, and their owners have a problem most tradie websites ignore: they can't be there. A short page on how you work with absent owners can set you apart. Explain how you arrange access, whether you send photos before and after, how you get approval if the job grows and how you invoice.",
          "Only promise what you really do. If you need an adult at the property for some jobs, say so on the page.",
        ] },
        { title: "Make your licence easy to check", paragraphs: [
          "Energy Safe Victoria explains that an electrician in Victoria must work for a Registered Electrical Contractor to perform work for a customer, and that a Certificate of Electrical Safety records the details of the electrical work performed. Many homeowners don't know either of those things, so a short explanation helps them and shows you work properly.",
          "Put your registration details in the footer of every page and again beside the quote form. On job pages, mention that the customer will receive the certificate for the work and why they should keep it.",
        ], checklist: ["Registration details in the footer.", "The certificate explained in one or two sentences.", "Insurance mentioned where it matters to the customer."] },
        { title: "Show the area you really drive", paragraphs: [
          "Name the towns you will visit on a normal day, such as Mornington, Mount Martha, Mount Eliza, Moorooduc and Dromana, and say which ones you only visit for larger jobs. It saves both of you a wasted call. Use the same list for the service area in your Google Business Profile.",
          "You don't need a page for every town. Google's spam policies warn against sets of similar pages made mainly to catch searches for different places. Build an area page only when you have something particular to say, such as projects you've completed there.",
        ] },
        { title: "Ask for the details that help you quote", paragraphs: [
          "Keep the form short, but make it useful. Name, phone, suburb, what's wrong or what they want done, and an option to upload a photo. A clear picture of a switchboard can save a visit. Tell people when they will hear from you and what to do if it's urgent.",
          "On a phone, keep the call button in view. Anyone standing in a dark hallway won't scroll past your company history to find the number.",
        ], checklist: ["Five fields or fewer.", "Photo upload that works on a phone.", "A clear instruction for urgent faults."] },
        { title: "Test the finished site like a customer", paragraphs: [
          "Before it goes live, ask someone outside the business to find three things on their phone: whether you install car chargers, whether you cover Mount Martha and how to contact you after 5 pm. Watch without helping. Wherever they hesitate, fix the page.",
          "Send a test enquiry through every form, ring every phone link and check that each page has a title naming the job. If you're replacing an old site, make sure the old addresses redirect to the matching new pages. After a month, look in Search Console to see which searches bring people in, and note which enquiries became paid work.",
          "Our guide to SEO for electricians on the Mornington Peninsula picks up from there. Our page on SEO on the Mornington Peninsula explains how we help local businesses get found, and our electrician marketing page covers websites, Google Maps and Google Ads together, including an enquiry guarantee for new Google Ads clients, with the terms on that page. If you'd rather have someone build the site for you, see our web design in Mount Eliza, just up the road from Mornington.",
        ], links: [{ title: "Web design in Mount Eliza", path: "/mount-eliza/web-design" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "SEO for electricians on the Mornington Peninsula", path: "/blog/seo-electricians-mornington-peninsula" }] },
      ],
      sources: [energySafeCoes, googleSpam, googleServiceArea, googleTitleLinks, googleSeoStarter],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "Websites for tradies", path: "/tradie-websites" }, packagesLink],
    },
  },
  {
    date: "2026-12-24",
    category: "NDIS & allied health",
    excerpt: "Marketing for occupational therapists in Cranbourne: choosing a focus, planning travel across Casey, explaining assessments and reports, looking after referrers and advertising within Ahpra's rules.",
    guide: {
      title: "Marketing for occupational therapists in Cranbourne: reaching Casey families and referrers",
      path: "/blog/marketing-occupational-therapists-cranbourne",
      description: "Marketing for occupational therapists in Cranbourne: pick a focus, plan Casey travel, explain assessments, help referrers and follow Ahpra's rules.",
      published: "2026-12-24", modified: "2026-12-24",
      intro: [
        "For an occupational therapist in Cranbourne, more enquiries aren't always the goal. A phone that rings all day with people you can't see, in suburbs you can't reach, for assessments you don't do, is a cost. Good marketing brings fewer wrong enquiries and more of the right ones.",
        "This guide covers how a solo OT or small practice in Casey can decide who to reach, explain the work clearly and stay within the rules for a registered health profession.",
      ],
      sections: [
        { title: "Decide what you want to be known for", paragraphs: [
          "Occupational therapy covers so much that \"we help people with daily living\" tells a parent or coordinator very little. Pick two or three areas to lead with, such as school-age children, home modifications, functional capacity assessments, hand therapy or support for adults with psychosocial disability.",
          "You can still accept other work. Leading with a focus simply means the first lines of your website, your Google profile and your referral sheet all say the same thing, so people remember it and pass it on.",
        ], checklist: ["Two or three lead areas, not ten.", "The same wording on your site, profile and referral sheet.", "A clear note on work you don't take."] },
        { title: "Plan your service area around travel", paragraphs: [
          "Casey is spread out, and a day that jumps from Cranbourne to Berwick to Tooradin can lose hours to driving. Decide which suburbs you visit and on which days, then publish it: for example, Cranbourne and Clyde early in the week, Narre Warren and Berwick later on.",
          "Google Business Profile lets a business that visits clients set up to 20 service areas, and asks you to be as specific and accurate as possible. If you work from home and don't see clients there, hide the address. Explain on your website how travel is charged, because families and plan managers will ask.",
        ], checklist: ["Suburbs and visiting days published.", "Service areas in Google matching your website.", "Travel charges explained."] },
        { title: "Explain what an assessment leads to", paragraphs: [
          "Many people search because someone told them they need \"an OT report\", and they don't know what that involves. Write a page for each assessment you offer. Cover who usually asks for it, what happens on the day, how long it takes, who receives the report and the usual wait for both the appointment and the written report.",
          "Be careful with outcomes. You can describe what a report covers, but you can't promise that funding, equipment or a home modification will be approved. Saying that clearly helps families plan and protects you.",
          "Add a short page for parents too. Explain how you work with a child at home, at kinder or at school, what you need from the teacher and how you share progress. Use everyday examples such as getting dressed, handwriting and managing noisy places.",
        ] },
        { title: "Make life easier for referrers", paragraphs: [
          "Support coordinators, paediatricians, GPs, schools and case managers often refer between other tasks. Give them one page with a short form, the information you need, the areas you cover, how funding works with you and a current wait time for each service.",
          "Then be reliable. Confirm each referral, say when you will contact the family and let the referrer know if you can't help. A quick, honest no, with a suggestion of who might, is remembered. Once a month, send a short capacity update to the people who refer most often.",
        ], checklist: ["A referral page with a short form.", "Wait times by service, with a date.", "Every referral acknowledged, including the ones you decline."] },
        { title: "Advertise within the rules", paragraphs: [
          "Occupational therapists are registered through Ahpra and the Occupational Therapy Board of Australia. The advertising guidelines prohibit misleading claims, testimonials about the service and anything that creates an unreasonable expectation of benefit. A thank-you message from a parent, however kind, doesn't belong in your advertising.",
          "If you support NDIS participants, the NDIS Code of Conduct also applies, including its expectations about acting with integrity, honesty and transparency and respecting privacy. Don't use photos of a child or the inside of someone's home without written consent.",
        ] },
        { title: "Choose one channel at a time", paragraphs: [
          "Start with the free work: an accurate Google profile, clear pages and a referral sheet. If you have room for more clients after that, a small Google Ads campaign for one service in a few suburbs is easier to judge than a broad one. Pause it when your waitlist grows.",
          "Keep one list of enquiries with the source, suburb, service and result. After three months you will see which suburbs fill your visiting days, which referrers send people you can help and which pages attract the wrong calls.",
          "Our guide to paediatric therapy marketing in Casey goes further into reaching parents. Our page on SEO in Cranbourne explains how we help local businesses show up on Google, and our allied health marketing page covers websites, Google Maps and Google Ads, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "Paediatric therapy marketing in Casey and Cranbourne", path: "/blog/paediatric-therapy-marketing-casey" }] },
      ],
      sources: [otBoard, ahpraGuidelines, ndisCode, googleServiceArea, googleProfileRules],
      links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-25",
    category: "Trades",
    excerpt: "SEO for landscapers in Frankston: turning finished jobs into project pages, matching how people search for makeovers, paving and retaining walls, photos, reviews, local links and a simple monthly routine.",
    guide: {
      title: "SEO for landscapers in Frankston: getting found for makeovers, paving and retaining walls",
      path: "/blog/seo-landscapers-frankston",
      description: "SEO for landscapers in Frankston: service and project pages, photos, Google Maps, reviews and local links for makeovers, paving and retaining walls.",
      published: "2026-12-25", modified: "2026-12-25",
      intro: [
        "Landscapers have an advantage in search that most trades would love: every finished job produces something worth looking at. The trouble is where it ends up. Photos sit on a phone or disappear down an Instagram feed, while the website says \"quality landscaping in all suburbs\" and gives Google very little to work with.",
        "This guide shows how a landscaper in Frankston can turn jobs already done into pages that help people find, trust and contact the business.",
      ],
      sections: [
        { title: "Match the three ways people search", paragraphs: [
          "Some people search for a person: \"landscaper Frankston\". Some search for a job: \"retaining wall builder\" or \"paving Langwarrin\". Others are still collecting ideas: \"small backyard ideas\" or \"low maintenance garden near the beach\". Each needs a different page.",
          "Your homepage and Google Business Profile answer the first group. Service pages answer the second. Project pages and short guides answer the third, and they reach people months before they ask for quotes. Put the service pages first, because those visitors are closest to calling.",
        ], checklist: ["Homepage: who you are and where you work.", "Service pages: one for each main job.", "Project pages: proof and ideas."] },
        { title: "Build strong pages for your three best jobs", paragraphs: [
          "For a backyard makeover, explain the order of work, who handles the design and how long a typical job takes you. For paving, cover the materials you lay, base preparation, drainage and edging. For retaining walls, explain the materials you use, how drainage behind the wall is handled and when engineering or a permit needs to be checked before work starts.",
          "Those details do two jobs. They help a homeowner compare quotes fairly, and they show Google what the page is about. Add what affects the price, such as access for machinery, slope, soil removal and the size of the area, even if you don't publish a figure.",
        ] },
        { title: "Turn each finished job into a project page", paragraphs: [
          "A useful project page takes about twenty minutes. Write three short paragraphs: what the owner wanted, what made the site tricky and what you built. Add six to ten photos, including at least one from before and one taken during the work, plus the suburb and the materials used.",
          "Frankston gives you plenty of variety: sandy blocks near Seaford, sloping sites in Frankston South, larger properties around Langwarrin and newer homes in Carrum Downs. Describing how you dealt with the real conditions on a job is far more useful than repeating a suburb name.",
          "Get the owner's permission before publishing photos, and leave out the street address.",
        ], checklist: ["The brief, the challenge and the result.", "Before, during and after photos.", "Suburb and materials named, address left out."] },
        { title: "Prepare photos so they help", paragraphs: [
          "Large images straight from a phone can make a page slow. Resize them for the web, give each file a plain name and write alt text that describes what is in the picture, such as \"bluestone steps beside a timber retaining wall\". That helps people using a screen reader and gives search engines context.",
          "Link each project to its matching service page and back again. Someone admiring a paved courtyard should be one tap from your paving page and your quote form.",
        ] },
        { title: "Earn local trust", paragraphs: [
          "Google says local results depend mainly on relevance, distance and prominence. Complete your profile with the right category, services, service areas and recent photos. Ask every customer for a review at the same point, such as when you send the final invoice, and never offer anything in return.",
          "Good local links usually come from real relationships: a nursery you buy from, a paving supplier's installer list, a pool builder you work alongside or a community garden you helped with. One of those is worth more than a package of unrelated directory listings. Google's spam policies treat buying links to influence rankings as link spam.",
        ], checklist: ["Every customer asked for a review in the same way.", "Supplier and partner listings checked.", "No bought link packages."] },
        { title: "Keep a monthly routine", paragraphs: [
          "SEO suits a steady pace. Each month, publish one project page, improve one service page, add new photos to your Google profile and reply to any reviews. Then check Search Console for the searches that show your site and whether the right page appears.",
          "Plan ahead as well. People often look for ideas and quotes well before they want work to start, so a page published in the quiet months has time to be found. Judge the effort by quote requests for the jobs you want, not by a single ranking.",
          "If you need enquiries sooner, our guide to Google Ads for landscapers in Frankston covers the paid side. Our page on SEO in Frankston explains how we work with local businesses, and our landscaper marketing page covers websites, Google Maps and ads together, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for landscapers", path: "/landscaper-marketing" }, { title: "Google Ads for landscapers in Frankston", path: "/blog/google-ads-landscapers-frankston" }] },
      ],
      sources: [googleLocal, googleSeoStarter, googleSpam, googleReviewPolicy, googleServiceArea],
      links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for landscapers", path: "/landscaper-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-26",
    category: "NDIS & allied health",
    excerpt: "Website for speech pathologists in Frankston: a simple page plan, what parents and schools look for, waitlists, forms and privacy, accessible writing and the professional rules that apply.",
    guide: {
      title: "Website for speech pathologists in Frankston: what families and schools check",
      path: "/blog/website-speech-pathologists-frankston",
      description: "Website for speech pathologists in Frankston: a page plan, parent and school needs, waitlists, safe forms, accessible writing and professional rules.",
      published: "2026-12-26", modified: "2026-12-26",
      intro: [
        "Parents often arrive at a speech pathologist's website worried. A kinder teacher has mentioned something, or a younger cousin is already talking in sentences. They are not judging your colour scheme. They want to know whether you see children like theirs, what it will involve and how long they will wait.",
        "Schools, kinders and adult clients visit for different reasons. This guide sets out a website plan for a Frankston practice that serves all of them without becoming a maze.",
      ],
      table: { title: "A page plan for a small practice", headers: ["Page", "Its main job"], rows: [
        ["Home", "Say who you help, where, and whether you are taking new clients"],
        ["Children", "Explain the common concerns in everyday words, with links to more detail"],
        ["Adults", "Cover communication, voice and swallowing separately from children's services"],
        ["Schools and kinders", "Explain visits, consent, reports and who to contact"],
        ["Fees and funding", "List fees, funding options and what each one needs"],
        ["Contact", "A short enquiry form, phone number and current wait time"],
      ] },
      sections: [
        { title: "Let parents recognise their situation", paragraphs: [
          "Use the words a parent would use. \"My child is hard to understand\", \"my toddler isn't saying many words\" and \"my child gets stuck on words\" work better as headings than clinical names. Put the professional term in the text underneath, so people who have been given it can find it as well.",
          "Under each one, explain how you would begin: a conversation, an assessment, what the child does during it and what the parent receives afterwards. Encourage anyone who is unsure to ask, and avoid wording that frightens people into booking.",
        ], checklist: ["Headings in everyday language.", "Professional terms explained, not left out.", "A calm description of the first visit."] },
        { title: "Be open about waitlists", paragraphs: [
          "If there is a wait, say how long it is and put a date beside it. Explain what happens when someone joins the list, whether you can offer an assessment sooner than ongoing therapy and whether school hours are quicker than after-school times.",
          "Families will still contact you. They will simply do it with realistic expectations, and your team will spend less time returning calls to say the same thing.",
        ] },
        { title: "Give schools and kinders their own page", paragraphs: [
          "A school's questions are practical. Do you visit schools in Frankston, Seaford, Langwarrin or Carrum Downs? How do you arrange parent consent? What space do you need? Who pays, and who receives the report? Which documents can you supply before a first visit?",
          "Answer those on one page and offer a direct contact. Add a printable one-page summary that a teacher can hand to a parent, with your services, areas and how to enquire.",
        ], checklist: ["Schools and areas you visit.", "Consent and report process explained.", "A printable summary for families."] },
        { title: "Keep forms short and private", paragraphs: [
          "A first enquiry form doesn't need a child's full history. Ask for the parent's name, contact details, the child's age, suburb and a sentence about the concern. Collect detailed health information later, through a secure system meant for it, and tell people how you handle their information.",
          "Never publish a child's photo, recording, artwork or story without written consent from a parent or guardian, and think carefully before using it even then. Photos of your rooms, your team and your resources can make the site feel warm without involving a client.",
        ] },
        { title: "Write and design for easy reading", paragraphs: [
          "Some of your visitors have communication difficulties themselves, and others are reading in a second language. Short sentences, clear headings, strong contrast and generous text size help everyone. The W3C's accessibility guidelines also cover alt text, captions on video, labels on form fields and using the site with a keyboard.",
          "Offer more than one way to make contact. A phone number alone is a barrier for someone who finds phone calls hard, so include email or a form and, if you use it, text message.",
        ], checklist: ["Short sentences and clear headings.", "Captions on any video.", "Phone, form and email all available."] },
        { title: "Get the professional details right, then measure", paragraphs: [
          "Speech pathologists are not registered through Ahpra. The profession is self-regulated, and Speech Pathology Australia is a full member of the National Alliance of Self Regulating Health Professions. Describe memberships and qualifications accurately, and don't suggest an Ahpra registration. If you provide NDIS supports, the NDIS Code of Conduct applies, and consumer law covers any claim you make. Don't promise results.",
          "After launch, check that each form arrives, that the phone links work and that the wait time is current. Each month, look at which pages lead to enquiries and which questions still come by phone. Those questions are your next page.",
          "Our guide to marketing for speech pathologists covers referrals and Google in more depth. Our page on web design in Frankston explains how we build sites for local organisations, and our allied health marketing page covers how a website works with Google Maps and Google Ads, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "Marketing for speech pathologists", path: "/blog/marketing-for-speech-pathologists" }] },
      ],
      sources: [speechPathologyAustralia, nasrhpMembers, ahpraBoards, ndisCode, wcag],
      links: [{ title: "Web design in Frankston", path: "/frankston/web-design" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-27",
    category: "Trades",
    excerpt: "Google Ads for concreters in Frankston: working out what a quote is worth, one campaign for the jobs you want, searches to block, ads and landing pages that filter small jobs, and a four-week check.",
    guide: {
      title: "Google Ads for concreters in Frankston: planned jobs, photos and local targeting",
      path: "/blog/google-ads-concreters-frankston",
      description: "Google Ads for concreters in Frankston: what a quote is worth, which jobs to advertise, searches to block, photo pages and local targeting.",
      published: "2026-12-27", modified: "2026-12-27",
      intro: [
        "Very few people need a concreter within the hour. A new driveway, shed slab or exposed aggregate patio is planned, measured and quoted, often by three businesses. That changes how Google Ads should be set up. You aren't racing to answer an emergency. You're trying to get onto a shortlist for jobs worth pouring.",
        "This guide walks through a sensible first campaign for a concreter around Frankston, starting with the sums.",
      ],
      sections: [
        { title: "Work out what a quote request is worth", paragraphs: [
          "Before choosing a budget, take your last twenty quotes. How many did you win, and what did a typical job leave after materials, pump, labour and disposal? Divide the profit you made by the number of quotes you gave, and you have a rough value for each genuine quote request.",
          "That figure is your guide. If the ads bring quote requests for well under it, there is room to grow. If they cost more, change the jobs, pages or searches before adding budget. Use your own numbers, because averages from another business won't tell you much about yours.",
        ], checklist: ["Last twenty quotes counted.", "Jobs won and profit noted.", "A rough value for one quote request."] },
        { title: "Begin with the jobs that justify a truck", paragraphs: [
          "Start with one or two jobs you're set up for, such as driveways and exposed aggregate, and give each its own ad group. Add shed slabs, paths or crossovers later. A campaign that advertises everything usually spends on whatever is searched most, which may be the work you want least.",
          "Use phrase and exact match keywords to begin with, such as \"concrete driveway Frankston\" and \"exposed aggregate driveway\". Google's broader matching can show your ad for related searches that don't contain your keyword, so it needs more supervision than a small first budget allows.",
        ] },
        { title: "Block the searches that aren't jobs", paragraphs: [
          "Concrete attracts a lot of searches from people who will never need a concreter. Add negative keywords before launch for bagged concrete, ready-mix suppliers, calculators, DIY instructions, jobs and training, sleepers, garden ornaments, paint and sealer products. If you don't cut, grind, repair or resurface, block those as well.",
          "Then read the search terms report each week. It shows searches that triggered your ads, and it's the quickest way to see where the money went. Add poor matches as negatives and note good phrases you hadn't thought of.",
        ], checklist: ["Materials and supplier searches blocked.", "DIY, calculator and job-seeker searches blocked.", "Search terms read every week."] },
        { title: "Target where you will really pour", paragraphs: [
          "Pick suburbs by travel, access and plant distance rather than by habit. A Frankston concreter might choose Frankston, Frankston South, Seaford, Carrum Downs, Skye, Langwarrin and Mount Eliza. Set the location option to people in or regularly in those places, so you aren't paying for someone interstate who is reading about Frankston.",
          "Review results by suburb after a couple of months. If one area brings small jobs on tight blocks and another brings full driveways, move the budget.",
        ] },
        { title: "Use photos and questions to filter enquiries", paragraphs: [
          "Send driveway ads to a driveway page, not the homepage. Show six or more of your own jobs with the finish and suburb named, and include a photo of the preparation as well as the finished surface. Explain what the quote covers: removal of the old surface, base, reinforcement, joints, drainage, sealing and clean-up. People comparing three prices need to know what is in each one.",
          "If you have a minimum job size, say so politely. In the form, ask for suburb, type of job, approximate size, finish and a photo of the area. You will get fewer enquiries than with a bare form, but they will be easier to price.",
        ], checklist: ["Landing page matched to the ad.", "What's included in the quote listed.", "Size, finish and photo requested."] },
        { title: "Check it at four weeks, then at three months", paragraphs: [
          "Set up tracking for calls and completed forms before the first ad runs. Google explains how to measure calls from ads, including counting only calls longer than a length you choose. At four weeks, check the search terms, the pages and whether enquiries are being answered. It's too early to judge profit, because many quotes won't have been decided.",
          "At three months, compare ad spend with quotes given and jobs won. Follow up every quote once, a few days after sending it. It costs nothing and often tells you why you won or lost.",
          "Our guide to marketing for concreters on the Mornington Peninsula covers the wider picture, and our guide to Google Ads in Frankston for electricians shows the same local settings for a trade with urgent call-outs. If you pour further down the peninsula and want to be found without paying for each click, see our page on SEO on the Mornington Peninsula. Our page on digital marketing in Frankston explains how we work with local businesses, our Google Ads management page covers how we run accounts, and our tradie marketing page includes an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Google Ads management", path: "/google-ads-management" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, { title: "Marketing for concreters on the Mornington Peninsula", path: "/blog/marketing-concreters-mornington-peninsula" }, { title: "Google Ads in Frankston for electricians", path: "/blog/google-ads-electricians-frankston" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }] },
      ],
      sources: [googleMatchTypes, googleNegatives, googleSearchTerms, googleLocationTargeting, googleCalls],
      links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2026-12-28",
    category: "NDIS & allied health",
    excerpt: "Website for physiotherapists on the Mornington Peninsula: one site or several locations, pages for visitors and locals, practitioner profiles, a GP referral page, Ahpra checks and a rebuild checklist.",
    guide: {
      title: "Website for physiotherapists on the Mornington Peninsula: what patients and GPs check",
      path: "/blog/website-physiotherapists-mornington-peninsula",
      description: "Website for physiotherapists on the Mornington Peninsula: location pages, practitioner profiles, GP referrals, Ahpra checks and a rebuild checklist.",
      published: "2026-12-28", modified: "2026-12-28",
      intro: [
        "A physiotherapy website on the Mornington Peninsula has to work for a retiree in Rosebud recovering from a knee replacement, a runner in Mount Martha, a family on holiday with a sprained ankle and a GP with two minutes between patients. They want different answers, but nobody wants to hunt for them.",
        "This guide is about the website itself: how to organise it, what to write and what to check before you pay for a new one.",
      ],
      sections: [
        { title: "Organise the site around places and problems", paragraphs: [
          "If you have more than one clinic, give each a full page with its own address, hours, phone number, parking, access, photos and the physios who work there. Link each clinic's Google Business Profile to its own page instead of the homepage. If you have one clinic, a clear location page is enough, with a note on the towns people usually travel from.",
          "Then build pages around why people come: sports injuries, recovery after surgery, back and neck pain, balance, pelvic health, home visits. Keep the menu short, with one path for \"what we help with\" and one for \"where to find us\".",
        ], checklist: ["A full page for each real clinic.", "Google profiles linked to the matching page.", "A page for each main reason people visit."] },
        { title: "Help visitors as well as locals", paragraphs: [
          "The peninsula's population changes with the season. Someone staying in Rye for a week wants to know whether you can see a new patient soon, whether they need a referral and whether notes can go to their usual physio. A short section on seeing a physio while you're on holiday answers that.",
          "Locals care about continuity. Explain whether they will see the same physio each time, how follow-up appointments are booked and what happens when their physio is away. Keep holiday hours up to date on the website and on Google.",
        ] },
        { title: "Make practitioner profiles useful", paragraphs: [
          "People often choose the person before the clinic. Each profile should include a recent photo, qualifications, the problems the physio sees most, the days and locations they work and a booking link that opens their diary. Two friendly sentences about how they work are more helpful than a long list of courses.",
          "Use titles with care. Ahpra has guidance on titles in health advertising, so describe special interests and further training accurately and avoid implying a specialist registration a physio doesn't hold.",
        ], checklist: ["Days and clinics for each physio.", "A booking link to that physio's diary.", "Titles and qualifications checked."] },
        { title: "Give GPs a page they can use in two minutes", paragraphs: [
          "A GP or practice nurse wants to know whether you see this kind of patient, how soon, where, what it will cost and how to send the referral. Put that on one page with a downloadable form, the secure messaging or fax details you use and a direct number for urgent questions.",
          "Say which referral and funding types you accept, such as Medicare chronic condition plans, Veterans' Affairs, workers compensation and TAC, and what paperwork is needed. Describe what you send back and when, and only promise a turnaround you can keep.",
        ] },
        { title: "Check every page against the advertising rules", paragraphs: [
          "A physiotherapy website is advertising, so Ahpra's guidelines for regulated health services apply. They prohibit misleading claims, testimonials about the service and creating an unreasonable expectation of beneficial treatment. Offers need their terms and conditions stated.",
          "The usual problems are easy to miss: a reviews widget that displays patient comments about treatment, a supplier's marketing claim pasted onto a service page or an old blog post promising quick recovery. Go through the site once a year with the guidelines open, and make sure your web designer knows the rules before adding plug-ins.",
        ], checklist: ["No review widgets showing comments about care.", "Treatment claims supported and carefully worded.", "Older posts reviewed every year."] },
        { title: "Ask these questions before a rebuild", paragraphs: [
          "Find out who will own the domain, website and analytics accounts. Ask how old page addresses will be redirected, whether online booking will be tracked, how changes are made after launch and what ongoing care costs. Test the draft on an ordinary phone using mobile data, and check text size, contrast, form labels and keyboard use against the W3C accessibility guidelines.",
          "Before the old site goes, save a list of its pages and the searches that bring people to them from Search Console. Afterwards, compare bookings, calls and referral forms with the months before. A redesign that looks better but loses its useful pages is a step back.",
          "Our guide to physio marketing on the Mornington Peninsula covers reviews, referrals and ads. Our page on SEO on the Mornington Peninsula explains how we help local businesses get found from Mount Eliza to Rosebud, and our allied health marketing page covers websites, Google Maps and Google Ads, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "Physio marketing on the Mornington Peninsula", path: "/blog/physio-marketing-mornington-peninsula" }] },
      ],
      sources: [ahpraGuidelines, ahpraAdvertising, physioBoard, wcag, googleProfileRules],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-29",
    category: "Trades",
    excerpt: "SEO for builders in Mount Eliza: choosing the projects to be found for, project pages that answer real questions, Google Maps, reviews, architects and designers, and a simple 90-day order of work.",
    guide: {
      title: "SEO for builders in Mount Eliza: getting found for custom homes, extensions and renovations",
      path: "/blog/seo-builders-mount-eliza",
      description: "SEO for builders in Mount Eliza: which projects to target, project pages, Google Maps, reviews, designer links and a 90-day order of work.",
      published: "2026-12-29", modified: "2026-12-29",
      intro: [
        "A builder in Mount Eliza doesn't need hundreds of website visitors. A handful of the right enquiries can fill a year. That makes SEO a different exercise from the one a plumber or electrician faces: fewer searches, slower decisions and a much bigger job at the end of each one.",
        "This guide covers how to choose what you want to be found for, what to publish and what order to do it in, so the time you spend on search goes towards projects you'd like to build.",
      ],
      table: { title: "Match the search to the page", headers: ["What someone is looking for", "The page that should answer it"], rows: [
        ["A custom home builder in the area", "A custom homes page with your process and finished homes"],
        ["Help extending an older house", "An extensions page covering living arrangements, access and stages"],
        ["A builder for a sloping or coastal block", "A project page about a similar site you have built on"],
        ["Whether a builder they've been told about is any good", "Your Google profile, reviews and about page"],
      ] },
      sections: [
        { title: "Pick three project types, not ten", paragraphs: [
          "Look at the last few years of work and choose the jobs that suited your team, paid properly and led to referrals. For one builder that is architect-designed new homes. For another it is second-storey extensions, or whole-house renovations where the owners move out. Those are the subjects your website should cover in depth.",
          "Being specific also helps you compete. Large home builders publish pages for every suburb in Melbourne. They can't easily write about the particular extension you finished off Canadian Bay Road, the drainage problem you found or how you kept the neighbours' driveway clear.",
        ], checklist: ["Three project types you want more of.", "One main page for each.", "Jobs you no longer want taken off the menu."] },
        { title: "Write project pages that answer an owner's questions", paragraphs: [
          "Most builders' project pages are a gallery with a street name. Google has little to read, and an owner learns nothing except that the kitchen looks nice. Add a few hundred words: what the owners wanted, what the site was like, what had to be solved, which parts your team handled and how long construction took.",
          "Mount Eliza gives you plenty to write about. Sloping blocks, established trees, long driveways, older homes being opened up and exposure to salt air near the bay all affect how a job is planned. If you've dealt with them, say so on the page for that job. Ask the owners before you publish photos, and leave out the street address.",
        ], checklist: ["The brief, the site and the problem solved.", "Photos from before, during and after.", "Owner's permission in writing."] },
        { title: "Use Google Maps for the trust check", paragraphs: [
          "Plenty of people will hear your name from a friend or a designer and then look you up. Your Google Business Profile is often what they see first. Use your real business name, choose the category that best describes your main work and keep the phone number, hours and website link current. If clients don't visit you at an office, remove the address and set the areas you serve instead. Google allows up to 20 service areas.",
          "Google says local results depend mainly on relevance, distance and prominence. You can't change how far you are from the person searching, but complete details, recent photos and genuine reviews all help people judge you. Add a few photos from each stage of a build, not only the handover.",
        ] },
        { title: "Ask for reviews at the right moment", paragraphs: [
          "A builder may finish only a few jobs a year, so each review counts. Ask in the weeks after handover, once the owners have settled in, and send the direct review link. A useful review often mentions the type of project and what communication was like, but let clients choose their own words.",
          "Ask every client, not only the happy ones. Google's policy doesn't allow businesses to offer incentives for reviews or to seek only positive ones. Reply to each review in a sentence or two, without sharing private details about the job.",
        ] },
        { title: "Get mentioned where owners and designers already look", paragraphs: [
          "Links from other relevant websites help Google find and understand yours. For a builder, the natural ones come from people you already work with: architects, building designers, engineers, kitchen makers, landscapers and suppliers. When a project is photographed, share the images and ask to be credited with a link to your project page. Do the same for them.",
          "Industry association listings and local sponsorships are worth having too, as long as the business name and phone number match your website. Avoid anyone selling bulk links. Google's spam policies cover link schemes, and the risk isn't worth it for a business that lives on its reputation.",
        ], checklist: ["Designers and suppliers credited, with links.", "Association listings up to date.", "No paid link packages."] },
        { title: "Follow a 90-day order of work", paragraphs: [
          "In the first month, fix the basics: a clear heading on each main page, your registration details in the footer, a site that loads quickly on a phone and a Google profile that is complete. In the second month, publish two strong project pages. In the third, add a page on how you price and run a project, then ask past clients for reviews.",
          "Set up Search Console on day one so you can see which searches show your site. Judge progress by the enquiries you'd happily quote, and ask each person how they found you. Search takes time to respond, and in a small suburb the numbers will jump around from week to week, so compare three-month periods.",
          "Our guide to websites for builders in Mount Eliza covers page layout and enquiry forms. Our page on SEO in Mount Eliza explains how we help local businesses get found, our page on SEO on the Mornington Peninsula covers builders who also work in Mornington, Mount Martha and further down, and our builder marketing page covers websites, search and Google Ads, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "SEO in Mount Eliza", path: "/mount-eliza/seo" }, { title: "Marketing for builders", path: "/builder-marketing" }, { title: "Website for builders in Mount Eliza", path: "/blog/website-builders-mount-eliza" }, { title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleReviewPolicy, googleSpam, googleSeoStarter],
      links: [{ title: "SEO in Mount Eliza", path: "/mount-eliza/seo" }, { title: "Marketing for builders", path: "/builder-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-30",
    category: "NDIS & allied health",
    excerpt: "Podiatry marketing in Frankston: four kinds of patient, a clearer booking path, Google profile details, wording checks under Ahpra's rules, local referrers and a monthly routine that takes an hour.",
    guide: {
      title: "Podiatry marketing in Frankston: being easy to find, choose and book",
      path: "/blog/podiatry-marketing-frankston",
      description: "Podiatry marketing in Frankston: who is searching, a clear booking path, your Google profile, Ahpra wording checks, referrers and a monthly routine.",
      published: "2026-12-30", modified: "2026-12-30",
      intro: [
        "Sore feet are easy to ignore until they aren't. Someone limps through a week of work, a parent notices a child tripping, or a daughter realises her father can no longer cut his own toenails. Then they search, usually on a phone, and book with a podiatrist who looks right and has a time available.",
        "This guide looks at podiatry marketing from the patient's side: what each kind of patient in Frankston needs to know, and how to remove the small obstacles between the search and the booking.",
      ],
      sections: [
        { title: "Plan around four kinds of patient", paragraphs: [
          "Most clinics see a mix. There are active people with heel, arch or ankle pain, parents with questions about children's feet, older people who need regular nail and skin care, and people with diabetes or circulation problems who are sent by a GP. They use different words and worry about different things.",
          "Write a page for each group instead of one long list of conditions. On each, describe the problem in ordinary language, explain what happens at the first appointment, say how long it takes and tell people what to bring, such as their usual shoes, orthotics or a list of medicines.",
        ], checklist: ["A page for each main group of patients.", "What happens at a first appointment.", "What to wear and bring."] },
        { title: "Shorten the path to a booking", paragraphs: [
          "Try to book with your own clinic on your phone. Count the taps, note anything confusing and see whether the right appointment type is obvious. New patients often don't know whether they need an \"initial consult\", a \"biomechanical assessment\" or \"general care\", so add a short description beside each one.",
          "Put the fee, or a clear range, near the booking button and say which health funds or claiming options you support. If the online diary only shows some of your times, tell people to call. Every call missed during a treatment should be returned the same day, or answered with a text explaining when you'll ring.",
        ], checklist: ["Appointment types described in plain words.", "Fees shown before booking.", "A plan for missed calls."] },
        { title: "Make access part of the marketing", paragraphs: [
          "People choosing a podiatrist may find walking painful, so access matters more than it does for most businesses. Tell them where to park, how far it is from the door, whether there are steps, and how to reach you by train or bus. Add a photo of the entrance.",
          "Put the same information on your Google Business Profile, along with accurate hours, a booking link and accessibility details. Google says local results are based mainly on relevance, distance and prominence, so a complete profile helps it match you with someone nearby in Frankston, Seaford, Langwarrin or Karingal. If you also do home visits, set the service areas you really cover.",
        ] },
        { title: "Check your wording against Ahpra's rules", paragraphs: [
          "Podiatrists are registered through Ahpra and the Podiatry Board of Australia, so the advertising guidelines for regulated health services apply to your website, social posts, ads and brochures. You can't use testimonials about the service, make misleading claims or create an unreasonable expectation of beneficial treatment. If you offer a discount or gift, the terms and conditions have to be stated.",
          "Titles matter too. Only practitioners who hold the relevant specialist registration can present themselves as specialists, so \"foot specialist\" is a phrase to avoid if you don't. Watch for before and after nail photos that suggest everyone gets the same result, and for claims copied from a laser or orthotics supplier. When you're unsure, ask your professional association or indemnity insurer.",
        ], checklist: ["No patient testimonials about care.", "No \"specialist\" wording without the registration.", "Offers published with their terms."] },
        { title: "Become the easy local referral", paragraphs: [
          "GPs, practice nurses, diabetes educators, physios, aged care coordinators, running clubs and shoe shops all meet people with foot problems. What they need is simple: who you see, where, how soon and how to send someone. Put it on a single page they can bookmark and print.",
          "After a referral, send a short report back when the patient agrees, and send it promptly. Being reliable does more than a box of chocolates. Never pay for referrals or offer a reward for them without getting proper advice, because professional obligations apply.",
        ] },
        { title: "Set aside one hour a month", paragraphs: [
          "Use the first twenty minutes to update hours, fees and photos on your website and Google profile. Spend the next twenty writing one useful answer to a question patients asked that month, such as how to choose school shoes or when a painful heel should be looked at. Use the last twenty to look at new patient numbers and where they came from.",
          "Ask \"how did you hear about us?\" at reception and record the answer in the same place every time. If you try Google Ads, begin with one service that has appointments free, keep the area tight and compare the cost with new bookings.",
          "Our guide to podiatry marketing on the Mornington Peninsula covers clinics that travel between towns. Our page on digital marketing in Frankston explains how we work with local organisations, and our allied health marketing page covers websites, Google Maps and Google Ads, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ], checklist: ["Details checked everywhere they appear.", "One patient question answered in writing.", "New patients counted by source."], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "Podiatry marketing on the Mornington Peninsula", path: "/blog/podiatry-marketing-mornington-peninsula" }] },
      ],
      sources: [podiatryBoard, ahpraGuidelines, ahpraAdvertising, googleLocal, googleProfileRules],
      links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2026-12-31",
    category: "Trades",
    excerpt: "Website for roofers in Dandenong: separate paths for leaks and planned work, what homeowners and property managers check, proof that isn't stock photos, better quote forms and a pre-launch test.",
    guide: {
      title: "Website for roofers in Dandenong: what homeowners and property managers check before calling",
      path: "/blog/website-roofers-dandenong",
      description: "Website for roofers in Dandenong: paths for leaks and planned work, proof homeowners trust, details property managers need and better quote forms.",
      published: "2026-12-31", modified: "2026-12-31",
      intro: [
        "Few customers can check a roofer's work for themselves. They can't see the roof properly, they may not understand the quote and they've probably heard a story about someone who took a deposit and vanished. A roofing website has one main task: giving a careful stranger enough reason to let you up the ladder.",
        "This guide sets out what to include for the two groups most likely to contact a roofer around Dandenong: homeowners, and the people who look after rental, strata and commercial buildings.",
      ],
      table: { title: "What each visitor wants to know", headers: ["Visitor", "Their questions"], rows: [
        ["Homeowner with a leak", "Can you come soon, what will the visit cost and what should I do meanwhile?"],
        ["Homeowner planning a new roof", "Have you done houses like mine, what's included and how long will it take?"],
        ["Property manager", "Will you report clearly, deal with the tenant and invoice the right party?"],
        ["Factory or warehouse manager", "Do you work on large metal roofs, and what safety paperwork do you supply?"],
      ] },
      sections: [
        { title: "Split leaks from planned work on the homepage", paragraphs: [
          "Two buttons near the top will do it: one for \"I have a leak\" and one for \"I'm planning roof work\". The first should lead to a short page with a phone number that dials when tapped, the areas you attend and honest wording about when you can come. If you don't do emergency call-outs, say when you do inspect leaks.",
          "The second path can take its time. Give roof replacement, repairs, restoration, gutters and commercial metal roofing separate pages, and leave out anything you'd rather not do. Name the job and the area in each page heading so visitors and Google both know what it covers.",
        ], checklist: ["A tap-to-call number on every page.", "Leak visits and planned work kept apart.", "A page for each main roofing job."] },
        { title: "Show proof that couldn't belong to anyone else", paragraphs: [
          "Stock photos of a perfect roof under a blue sky make people suspicious. Use your own: the ute, the team in harnesses, rusted valleys, cracked tiles, new flashing and the finished roof. A close-up of a problem beside the repair teaches a homeowner what they're paying for.",
          "Pick five or six jobs and give each a short write-up with the suburb, roof type, problem, repair and time on site. Work in Dandenong, Noble Park, Keysborough, Springvale and Dandenong South will cover everything from older tiled homes to industrial sheds. Get permission first, and don't show house numbers.",
        ], checklist: ["Your own photos, including the unglamorous parts.", "Short job write-ups with the suburb named.", "Nothing that identifies a customer's address."] },
        { title: "Put credentials where people look for them", paragraphs: [
          "Place your business name, ABN, relevant licence or registration details and insurance information in the footer and on the about page. Explain what each covers in a sentence, because most customers don't know. If different people hold different registrations, be accurate about who does what.",
          "Spell out warranties in the same way. Separate the manufacturer's warranty on materials from your own on workmanship, and remember that customers have rights under Australian Consumer Law on top of either. Link to your Google reviews so people can read them where they were written.",
        ] },
        { title: "Write a page for property managers", paragraphs: [
          "A property manager in Dandenong might send several roofing jobs a year, and what they value is low fuss. Tell them how to send a work order, how you arrange access with tenants, what your photo report includes, who approves extra work and how invoices are handled.",
          "Add a sample report with the private details removed. It's a simple thing that few roofers offer, and it shows a manager exactly what they can forward to an owner. Commercial clients will also ask for safety documents and insurance certificates, so list what you can provide on request.",
        ], checklist: ["Work order and tenant access process.", "A sample photo report.", "Safety and insurance documents available."] },
        { title: "Ask for the details that make quoting easier", paragraphs: [
          "Keep the form short enough to finish on a phone: name, phone number, suburb, roof type if known, what's happening and an option to add photos. Ask people to take photos from the ground. You don't want anyone climbing up to help you quote.",
          "Say what happens next. \"We'll call within one business day to arrange an inspection\" is better than \"Submit\", provided it's true. Send an automatic confirmation too, so the customer knows the form worked and isn't already ringing someone else.",
        ] },
        { title: "Test it before launch and after the first storm", paragraphs: [
          "Before launch, open the site on an ordinary phone using mobile data, tap every number, send each form and check that you received it with the photos. Make sure the text is readable outdoors and that old page addresses redirect to the new ones.",
          "The first heavy rain is the real test. Check how many people visited the leak page, how many called and how many calls you missed. If there were plenty of visits and few calls, look at the page. If there were plenty of missed calls, a text back to the caller may help more than any redesign.",
          "Our guide to SEO for roofers in Frankston explains how roofers get found in the first place. Our page on digital marketing in Dandenong covers how we work with local businesses, and our roofer marketing page covers websites, search and Google Ads, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "Marketing for roofers", path: "/roofer-marketing" }, { title: "SEO for roofers in Frankston", path: "/blog/seo-roofers-frankston" }] },
      ],
      sources: [googleHelpful, googleTitleLinks, googleProfileRules, wcag],
      links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "Marketing for roofers", path: "/roofer-marketing" }, packagesLink],
    },
  },
  {
    date: "2027-01-18",
    category: "NDIS & allied health",
    excerpt: "Google Ads for physiotherapists in Mornington: when ads make sense, starting with free appointments, searches to choose and avoid, wording within Ahpra's rules, audience limits and what to measure.",
    guide: {
      title: "Google Ads for physiotherapists in Mornington: filling the appointment book within the rules",
      path: "/blog/google-ads-physiotherapists-mornington",
      description: "Google Ads for physiotherapists in Mornington: when to advertise, searches to choose, wording under Ahpra's rules, audience limits and tracking.",
      published: "2027-01-18", modified: "2027-01-18",
      intro: [
        "A physio clinic doesn't have an endless supply of appointments. Some weeks the diary is full, and in others a new physio is sitting beside an empty column. Google Ads suits that situation well, because you can turn it on for the service, area and hours where you have room, then turn it down again.",
        "It also needs more care than advertising a trade. Physiotherapy is a regulated health service, and Google has its own limits on health advertising. This guide covers both, with a first campaign a Mornington clinic could reasonably manage.",
      ],
      sections: [
        { title: "Check that ads are the right answer", paragraphs: [
          "Ads make sense when you have appointments to fill within the next few weeks, someone available to answer the phone and a clear page to send people to. They make less sense if you're booked out for a month, or if new patients can't tell from your website what an appointment costs or how to make one.",
          "Work out what a new patient is worth before you set a budget. Take your average number of visits for a new patient, multiply by the fee and allow for the physio's time and clinic costs. That tells you how much you can afford to spend to gain one. Use your own records, as clinics differ a great deal.",
        ], checklist: ["Appointments available in the next few weeks.", "Phone and online bookings answered promptly.", "A value for a new patient, from your own figures."] },
        { title: "Advertise the empty column", paragraphs: [
          "Start with the service or physio that has space. If your new team member sees sports injuries on Tuesdays and Thursdays, build the first campaign around sports injury appointments. If your pelvic health physio has a waiting list, leave that service out.",
          "Ad scheduling lets you choose the days and hours your ads appear. If bookings mostly come by phone, run ads when reception is staffed. If you have online booking that shows real times, evenings may work well too, because that's when many people finally sit down and deal with a sore shoulder.",
        ] },
        { title: "Choose searches that suggest a booking", paragraphs: [
          "Begin with phrase and exact match keywords that combine the profession with a place or need, such as \"physio Mornington\", \"sports physio Mornington\" and \"physiotherapist near me\". Searches about a condition, such as \"why does my knee click\", usually come from people looking for information. Answer those with a helpful page on your site, not a paid click.",
          "Set locations to the places patients travel from. For a Mornington clinic that might be Mornington, Mount Martha, Mount Eliza and Moorooduc, using the setting for people in or regularly in the area. Add negative keywords for jobs, courses, university, salary, exercises, equipment and any service you don't offer, then read the search terms report weekly.",
        ], checklist: ["Profession plus place to begin with.", "Towns patients really travel from.", "Jobs, courses and equipment searches blocked."] },
        { title: "Write ads that stay within Ahpra's guidelines", paragraphs: [
          "An ad is advertising in the full sense of the rules, even at a few dozen characters. Ahpra's guidelines prohibit misleading claims, testimonials about the service and creating an unreasonable expectation of beneficial treatment. Offers need their terms and conditions stated, which is hard to do in a small ad, so a discount is often more trouble than it's worth.",
          "Stick to facts. \"Physio appointments in Mornington this week\", \"Book online\", \"Parking at the door\" and \"HICAPS available\" are all useful, as long as they're true. Leave out \"best\", \"pain free\", \"guaranteed\" and \"cure\". Check any headlines or images Google suggests automatically, because you're responsible for what appears.",
        ], checklist: ["Only facts you can support.", "No promises about recovery.", "Automatic suggestions reviewed before use."] },
        { title: "Know Google's limits on health audiences", paragraphs: [
          "Google treats health as a sensitive interest category for personalised advertising. In practice, advertisers promoting services in that category can't use audiences they have built themselves, such as a list of past website visitors or uploaded patient emails. Don't upload patient details to an ad account in any case.",
          "That leaves search ads as the natural choice, because they respond to what someone has just typed. Google also has a healthcare and medicines policy that restricts some treatments and products, so read it before advertising anything beyond ordinary physiotherapy.",
        ] },
        { title: "Send people to a page that books, then count bookings", paragraphs: [
          "Match the page to the ad. A sports injury ad should open a page about sports injuries at your Mornington clinic, with the physio's name, the first appointment explained, the fee, parking and a booking button. If the clinic is upstairs or hard to find, say how to get in.",
          "Track phone calls and completed online bookings, not visits to the booking page. Keep health details out of tracking. After a month, look at the searches and bookings. After three, ask how many of those patients came, how many returned and whether the empty column has filled. If it has, turn the budget down.",
          "Our guide to physio marketing on the Mornington Peninsula covers the unpaid side. Our page on SEO on the Mornington Peninsula explains how we help clinics get found without paying for each click, our Google Ads management page covers how we run accounts, and our allied health marketing page describes the written 60-day review for new Google Ads clients, with the details on that page.",
        ], checklist: ["One landing page for each advertised service.", "Calls and completed bookings tracked.", "Budget reviewed against the diary."], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, { title: "Physio marketing on the Mornington Peninsula", path: "/blog/physio-marketing-mornington-peninsula" }] },
      ],
      sources: [ahpraGuidelines, physioBoard, googlePersonalisedAds, googleHealthAds, googleAdSchedule, googleLocationTargeting],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2027-01-19",
    category: "Trades",
    excerpt: "Google Ads for electricians in Cranbourne: new estates and older homes, a small first campaign, when to run ads, call handling, negative keywords and a weekly fifteen-minute check.",
    guide: {
      title: "Google Ads for electricians in Cranbourne: urgent faults, planned jobs and local targeting",
      path: "/blog/google-ads-electricians-cranbourne",
      description: "Google Ads for electricians in Cranbourne: jobs in new estates and older homes, a small first campaign, call handling and a weekly check.",
      published: "2027-01-19", modified: "2027-01-19",
      intro: [
        "Cranbourne gives an electrician two markets in one. In the newer estates around Clyde and Cranbourne East, people have moved in and want fans, outdoor lights, extra power points, data cabling and car chargers. In the older streets, there are ageing switchboards, tired wiring and faults that can't wait.",
        "Google Ads can bring in both, but one campaign with one message rarely does. This guide sets out a small, sensible start for an electrician working in and around Cranbourne.",
      ],
      table: { title: "Four starting points for an ad group", headers: ["Job", "What the ad and page should make clear"], rows: [
        ["Power faults", "How soon you can attend, your call-out fee and a number to tap"],
        ["Switchboard upgrades", "Why they're needed, what's involved and how you quote"],
        ["Fans, lights and power points", "Typical visits, whether you supply fittings and how to send photos"],
        ["EV charger installation", "What you check first, which brands you fit and what the quote includes"],
      ] },
      sections: [
        { title: "Choose two jobs for the first month", paragraphs: [
          "With a modest budget, spreading ads across everything you do means none of it gets a fair test. Pick one urgent job and one planned job. Faults and switchboard upgrades are a common pair. If you don't want after-hours call-outs, choose two planned jobs and leave emergencies to someone else.",
          "Put urgent and planned work in separate campaigns so each has its own budget and hours. Otherwise a wet weekend of fault calls can use up the money you'd set aside for upgrades.",
        ], checklist: ["One or two jobs only.", "Separate budgets for urgent and planned work.", "Nothing advertised that you can't attend."] },
        { title: "Draw the map around your van", paragraphs: [
          "Choose suburbs you can reach without losing half a day: perhaps Cranbourne, Cranbourne East, Cranbourne North, Clyde, Clyde North, Botanic Ridge and Junction Village. Add Narre Warren South or Hampton Park if you're often there. For fault work, make the area smaller still, because traffic on the South Gippsland Highway decides whether \"within the hour\" is honest.",
          "In the location settings, choose people in or regularly in your areas. Google can also show ads to people who have only shown interest in a place, which isn't much use to a local electrician.",
        ] },
        { title: "Run ads only when someone can answer", paragraphs: [
          "A person with no power won't leave a message. They'll ring the next number. Use ad scheduling to run fault ads during the hours you can pick up, and extend them only when you have cover. Planned job ads can run in the evening if they lead to a form you answer the next morning.",
          "Decide who answers when you're in a roof. It could be a partner, an office person, an answering service or an automatic text that tells the caller when you'll ring. Whichever you choose, test it before spending anything on clicks.",
        ], checklist: ["Fault ads limited to hours you can answer.", "A backup for calls you can't take.", "The whole process tested from another phone."] },
        { title: "Keep out searches that will never become a job", paragraphs: [
          "Electrical searches are full of people who aren't customers. Before launch, add negative keywords for apprenticeships, jobs, courses, wages, wholesalers, wiring diagrams, how-to questions and electricity retailers. Someone searching for their power company during an outage is not looking for you, so block the names of retailers and the network operator, as well as \"outage map\".",
          "Start with phrase and exact match keywords, since broader matching can bring in related searches you didn't choose. Open the search terms report each week and add whatever slipped through.",
        ] },
        { title: "Say what happens on the visit", paragraphs: [
          "The ad gets the click, but the page has to earn the call. Show your name, a photo of you or the team, your Registered Electrical Contractor number, the suburbs you cover and what the visit costs. Mention that customers receive a Certificate of Electrical Safety. In Victoria it's a legal document recording the electrical work, and Energy Safe Victoria explains that customers must be given a copy.",
          "For planned jobs, ask for photos of the switchboard, meter box or the spot where the fitting will go. Tell people to take photos from a safe distance and not to remove any covers. It saves a visit for simple quotes and shows you're careful.",
        ], checklist: ["REC number and call-out fee visible.", "Certificate of Electrical Safety explained.", "Photos requested for planned quotes."] },
        { title: "Spend fifteen minutes on it every Friday", paragraphs: [
          "Look at four things: what was spent, which searches triggered the ads, how many calls and forms came in and how many became booked jobs. Google Ads can count calls that last longer than a time you choose, which removes most wrong numbers. Only your own records can tell you which calls turned into work.",
          "Don't rebuild the campaign after a slow week. Make one or two changes, write them down and see what happens over the next fortnight. If a job type brings clicks but no bookings after a fair run, look at the page and price before you drop it.",
          "Our page on SEO in Cranbourne covers getting found without paying for each click, and our Google Ads management page explains how we run accounts. Our electrician marketing page describes how it fits together, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, { title: "Website for electricians in Cranbourne", path: "/blog/website-electricians-cranbourne" }] },
      ],
      sources: [googleLocationTargeting, googleAdSchedule, googleNegatives, googleMatchTypes, googleCalls, energySafeCoes],
      links: [{ title: "SEO in Cranbourne", path: "/cranbourne" }, { title: "Marketing for electricians", path: "/electrician-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2027-01-20",
    category: "NDIS & allied health",
    excerpt: "Marketing for psychologists on the Mornington Peninsula: privacy in small towns, telehealth and in-person choices, honest availability, a first-contact page, Ahpra's rules and gentle ways to stay visible.",
    guide: {
      title: "Marketing for psychologists on the Mornington Peninsula: being easy to find and choose",
      path: "/blog/marketing-psychologists-mornington-peninsula",
      description: "Marketing for psychologists on the Mornington Peninsula: privacy in small towns, telehealth, availability, first contact and Ahpra's rules.",
      published: "2027-01-20", modified: "2027-01-20",
      intro: [
        "Finding a psychologist on the Mornington Peninsula has a complication that people in the city don't face as often. Towns are small. A person in Somerville or Rye may worry about meeting a neighbour in the waiting room, or find that the closest practice with space is forty minutes away.",
        "Good marketing for a peninsula practice is mostly about reducing that uncertainty. It doesn't need to be loud. It needs to answer quiet questions clearly, before someone loses the nerve to get in touch.",
      ],
      sections: [
        { title: "Speak to the worry about privacy", paragraphs: [
          "Say how your practice protects privacy in practical terms: whether the entrance is shared, how the waiting area works, how reminders are worded and whether calls come from a private number. Someone who has lived in the same town for thirty years will notice that you've thought about it.",
          "Follow the same principle online. Keep the enquiry form to a name, contact details, a preferred time and the type of appointment. Don't ask for a history. Explain how the information is handled and add a line saying the form isn't monitored for urgent help, with details of who to contact in a crisis.",
        ], checklist: ["Waiting room and reminders explained.", "A short form with no clinical questions.", "Crisis contacts easy to see."] },
        { title: "Help people choose between telehealth and in person", paragraphs: [
          "Distance is a real barrier on the peninsula, especially for people who don't drive or who work in the city. If you offer telehealth, explain who it tends to suit, what they need at home and what happens if the connection drops. If some work is better done face to face in your view, say that too.",
          "For in-person sessions, give each location its own page with parking, public transport, access and the days each psychologist is there. A psychologist who works in Mornington on Mondays and Rosebud on Thursdays should have both listed on their profile.",
        ] },
        { title: "Be honest about availability", paragraphs: [
          "\"Contact us for availability\" makes an anxious person do extra work. A dated line such as \"As of January, we have daytime appointments for adults and a waitlist for children\" lets them decide. Update it at the start of each month, and make one person responsible for it.",
          "When you can't help, a kind reply with two or three other options is worth writing well. Save it as a template. People remember being treated decently, and GPs hear about it.",
        ], checklist: ["Availability dated and updated monthly.", "Waitlist explained, including how contact happens.", "A thoughtful reply for people you can't see."] },
        { title: "Describe the first contact step by step", paragraphs: [
          "Many people have never spoken to a psychologist. Write a page that covers what happens after they enquire: who replies, how soon, what they'll be asked, whether a referral is needed for a rebate, what the first session is like, what it costs and how to cancel. Plain sentences are best, and there's no need to be clever.",
          "Introduce each psychologist with a natural photo, the ages and concerns they work with and a few lines in their own voice. Keep descriptions of therapy short and explain any initials. A person choosing between three profiles is asking whether they could talk to this person.",
        ] },
        { title: "Keep every word within Ahpra's rules", paragraphs: [
          "Psychologists are registered through Ahpra and the Psychology Board of Australia, and the advertising guidelines apply to your website, directory listings, social posts and ads. Testimonials about the service aren't allowed in your advertising, claims can't mislead and you can't create an unreasonable expectation of beneficial treatment.",
          "Take care with titles. Areas of practice endorsement, such as clinical or counselling psychology, may only be used by people who hold them. \"Specialises in anxiety\" can also give the wrong impression, so \"works with adults experiencing anxiety\" is safer. Check directory profiles as well, because old ones are easily forgotten.",
        ], checklist: ["No testimonials about care.", "Endorsements used only by those who hold them.", "Directory profiles checked once a year."] },
        { title: "Stay visible without being pushy", paragraphs: [
          "Keep your Google Business Profile accurate, with correct hours, phone number, website and locations. You can't control who leaves a review, but don't republish reviews about care in your advertising, and think about confidentiality before replying to one. Even a friendly thank you can confirm that someone was a client.",
          "Local relationships do much of the rest. Offer a short talk to a school, sports club or workplace on a general topic. Give GP clinics a one-page summary of who you see, where, current waits and how to refer. If you use Google Ads, choose one service with space, keep the wording gentle and remember that Google restricts personalised audiences for health services.",
          "Our page on SEO on the Mornington Peninsula explains how we help local organisations get found from Mount Eliza to Rosebud. Our allied health marketing page covers websites, Google Maps and Google Ads, including the written 60-day review for new Google Ads clients, with the details on that page. Our Frankston guide for psychologists goes further into referrers and measuring enquiries.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "Marketing for psychologists in Frankston", path: "/blog/marketing-psychologists-frankston" }] },
      ],
      sources: [psychologyBoard, ahpraGuidelines, ahpraAdvertising, googlePersonalisedAds, googleProfileRules],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2027-01-21",
    category: "Trades",
    excerpt: "SEO for painters in Frankston: pages for interior, exterior and pre-sale work, writing about real houses, Google Maps, suburb pages worth having, photo habits and what to check each quarter.",
    guide: {
      title: "SEO for painters in Frankston: getting found for interior, exterior and repaint jobs",
      path: "/blog/seo-painters-frankston",
      description: "SEO for painters in Frankston: pages for interior, exterior and pre-sale work, Google Maps, suburb pages, better photos and quarterly checks.",
      published: "2027-01-21", modified: "2027-01-21",
      intro: [
        "Painting is one of the easiest trades to search for and one of the hardest to tell apart. Type \"painter Frankston\" into Google and most of the websites say the same things: quality work, attention to detail, free quotes. A homeowner can't separate them, and neither can Google.",
        "SEO for a painter is largely the work of being specific. This guide covers the pages, photos and habits that help you show up for the jobs you want and give people a reason to ring.",
      ],
      sections: [
        { title: "Build pages around the reason for painting", paragraphs: [
          "People rarely want paint for its own sake. They're selling, they've just bought, the weatherboards are peeling, a tenant has moved out or a renovation is nearly finished. Pages based on those reasons are more useful than a single \"residential painting\" page.",
          "A sensible starting set is interior painting, exterior painting, painting before a sale, rental repaints and, if you do it, small commercial work. On each, explain the preparation, how long a typical job takes, whether people can stay in the house and what affects the price.",
        ], checklist: ["Interior and exterior on separate pages.", "A page for sellers and one for landlords.", "Preparation, timing and price factors explained."] },
        { title: "Write about the houses in front of you", paragraphs: [
          "Frankston has weatherboard homes near the bay, brick veneer from several decades, newer townhouses and plenty of rendered fences. Each brings its own work. Salt air and sun are hard on exteriors close to the water, older timber needs more preparation and a townhouse may need access agreed with the neighbours.",
          "Use that knowledge. A page about repainting a weatherboard house in Seaford or Frankston South, with your photos and an honest account of the preparation, is something a national directory can't copy. Google's own advice is to create content for people first, showing first-hand experience, and finished jobs are where a painter has it.",
        ] },
        { title: "Get your Google profile ready for comparison", paragraphs: [
          "Many people will compare painters on Google Maps without opening a website. Use your real business name with no extra keywords, choose the painter category and list your services. If you work from home, hide the address and set your service areas, such as Frankston, Seaford, Langwarrin, Carrum Downs, Skye and Karingal.",
          "Google bases local results mainly on relevance, distance and prominence. You'll usually do better close to home, so make that your first aim. Add a few photos every fortnight, and keep your hours right over the holidays.",
        ], checklist: ["Real business name, no keywords added.", "Service areas you'd happily drive to.", "New photos every fortnight."] },
        { title: "Make photos do some of the work", paragraphs: [
          "Take the same shot before, during and after, from the same spot. Include the preparation: filled cracks, sanded boards, masked windows and covered floors. Neat preparation is what separates a careful painter from a cheap one, and most customers never see it.",
          "Before uploading, give each file a sensible name, make it small enough to load quickly and write a short description for people using screen readers, such as \"Repainted weatherboard front of a house in Seaford\". Don't stuff the description with suburbs. Ask the owner before publishing, particularly if the house is for sale.",
        ] },
        { title: "Add suburb pages only when you have something to say", paragraphs: [
          "It's tempting to make twenty copies of one page and change the suburb. Google describes pages made only to rank for similar searches as doorway abuse, and customers can tell anyway. Wait until you have two or three jobs in a place, then write a page with those photos, the type of homes and the common problems.",
          "Link the pages together sensibly. The exterior page should link to your weatherboard job in Seaford, and that job should link back. It helps visitors find more proof, and it helps Google understand what each page is about.",
        ], checklist: ["Real local jobs on every suburb page.", "No copied pages with the name swapped.", "Service and project pages linked to each other."] },
        { title: "Ask for reviews, then check the numbers each quarter", paragraphs: [
          "Ask on the last day, while the customer is walking through the finished rooms, and send the link that evening. Ask everyone, and don't offer a discount in return, because Google's review policy doesn't allow incentives. Reply to each review, and mention the type of job if the customer already has.",
          "Every three months, open Search Console and look at which searches showed your pages and which were clicked. Compare that with your quote book: where did the good jobs come from, and which suburbs were they in? If a page is seen often but rarely clicked, improve its title. If it's clicked but brings no quotes, improve the page.",
          "Our guide to marketing for painters in Mount Eliza covers quoting and local ads. Our page on SEO in Frankston explains how we help local businesses get found, and our tradie marketing page covers websites, search and Google Ads, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, { title: "Marketing for painters in Mount Eliza", path: "/blog/marketing-painters-mount-eliza" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleHelpful, googleSpam, googleReviewPolicy],
      links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, packagesLink],
    },
  },
  {
    date: "2027-01-22",
    category: "NDIS & allied health",
    excerpt: "Google Ads for NDIS providers in Dandenong: choosing one support with capacity, targeting the suburbs your workers reach, respectful ad wording, a page that matches, privacy and counting real enquiries.",
    guide: {
      title: "Google Ads for NDIS providers in Dandenong: local targeting, careful wording and real enquiries",
      path: "/blog/google-ads-ndis-providers-dandenong",
      description: "Google Ads for NDIS providers in Dandenong: pick one support, target suburbs workers can reach, word ads carefully and count real enquiries.",
      published: "2027-01-22", modified: "2027-01-22",
      intro: [
        "Picture a provider based near Dandenong with two support workers who have free hours on weekday mornings. That is a clear reason to advertise. \"We'd like more participants\" is not, because it gives you no way to choose the searches, the suburbs or the budget.",
        "This guide walks through a small, careful Google Ads campaign for a local NDIS provider, from choosing the support to deciding whether the enquiries were worth the money.",
      ],
      table: { title: "Four decisions to make before you spend anything", headers: ["Decision", "Too vague", "Specific enough to advertise"], rows: [
        ["Support", "All NDIS services", "Community access with a support worker"],
        ["Area", "Melbourne", "Dandenong, Noble Park, Keysborough and Springvale"],
        ["Capacity", "Taking new participants", "Weekday mornings from next week"],
        ["Enquiry", "Website visits", "A call that is answered, or a completed form"],
      ] },
      sections: [
        { title: "Advertise the support you can start soon", paragraphs: [
          "Choose one support with real capacity and leave the rest out of the first campaign. A family who calls about therapy and hears there is a six-month wait has lost time, and you have paid for the click. Ask your rostering person what could start within a fortnight and build around that answer.",
          "Check the languages your team speaks as well. Dandenong is home to people from many backgrounds, and a worker who speaks a participant's first language can matter more than anything else in the ad. Only mention a language if a worker who speaks it has hours available.",
        ], checklist: ["One support per campaign to begin with.", "Capacity confirmed with whoever does the roster.", "Languages listed only when a worker is available."] },
        { title: "Draw the map around your workers", paragraphs: [
          "Google Ads lets you target areas within a country, a radius around a point or a list of places. For home and community supports, a list of suburbs is usually easier to manage than a big circle, because you can add or remove one when your roster changes.",
          "Start with suburbs your workers can reach without a long unpaid drive. Check the location option too. If the campaign includes people who have only shown interest in your area, you may pay for clicks from people who live somewhere else. A son or daughter searching from interstate is a fair exception, so read the results before you decide it's a problem.",
        ] },
        { title: "Choose searches with a support and a place", paragraphs: [
          "Begin with a short list such as \"support worker Dandenong\", \"NDIS community access Dandenong\" or \"NDIS cleaning Noble Park\", if you provide those supports. Broad searches like \"NDIS\" on its own pull in people looking for the participant portal, a job, a course or the agency's phone number.",
          "Add negative keywords for those from the first day. Google's help page says negative keywords don't match to close variants, so add singulars, plurals and common alternatives yourself. Then read the search terms report every week and block what doesn't belong.",
        ], checklist: ["Support and suburb in most keywords.", "Portal, login, jobs and course searches blocked.", "Search terms read every week."] },
        { title: "Write ads that respect the reader", paragraphs: [
          "Say what you do, where and when: \"Support workers in Dandenong. Weekday mornings available. Talk to our local team.\" Leave out pity, pressure and big promises. The NDIS Code of Conduct requires providers and workers to act with integrity, honesty and transparency, and an ad is often the first place someone sees whether you do.",
          "Be exact about registration. If you're registered, say so. If you're not, don't use wording that suggests you are, and explain on your website which participants can use you. Never say or imply that the NDIS or the NDIA recommends your service.",
        ], checklist: ["Support, area and availability stated plainly.", "Registration described accurately.", "No suggestion of government endorsement."] },
        { title: "Keep health and disability details out of the ad account", paragraphs: [
          "Google treats health as a sensitive category for personalised advertising, which limits the audiences you can use when promoting services in it. Don't upload participant lists or build remarketing audiences from people who visited pages about a disability. Search ads work without any of that, because they respond to what someone has just typed.",
          "Look at your forms too. Ask for a name, a contact number, the suburb and the support wanted. Leave diagnosis and plan details for a conversation, and make sure nothing typed into the form is passed to your analytics or ad tracking.",
        ] },
        { title: "Send clicks to one page, then judge the enquiries", paragraphs: [
          "The page should repeat what the ad said: the support, the suburbs, current availability and who will answer. Include a phone number that dials when tapped, a short form, a line for support coordinators and an interpreter option if you can arrange one.",
          "Count answered calls and completed forms. Then keep a simple sheet with the date, suburb, support, who enquired and what happened next. After a month you'll see patterns, such as a suburb that sends good enquiries or a support that nobody searches for. If calls are being missed, fix that before you raise the budget.",
          "Our guide to Google Ads tracking for NDIS providers explains how to set up the counting. Our page on what we do as a digital marketing agency in Dandenong covers how we work with local organisations, and our NDIS marketing page describes the written 60-day review for new Google Ads clients, with the details on that page.",
        ], checklist: ["One page that matches the ad.", "Answered calls and completed forms counted.", "Outcomes recorded in a simple sheet."], links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, { title: "Google Ads tracking for NDIS providers", path: "/blog/google-ads-tracking-for-ndis-providers" }] },
      ],
      sources: [ndisCode, googlePersonalisedAds, googleLocationTargeting, googleNegatives, googleSearchTerms, googleCalls],
      links: [{ title: "Digital marketing agency in Dandenong", path: "/dandenong" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2027-01-23",
    category: "Trades",
    excerpt: "SEO for plumbers on the Mornington Peninsula: choosing a home patch, pages for tanks, holiday houses and hot water, preparing for summer, earning local links and tracking which towns bring work.",
    guide: {
      title: "SEO for plumbers on the Mornington Peninsula: getting found from Mount Eliza to Rosebud",
      seoTitle: "Plumber SEO: getting found from Mount Eliza to Rosebud",
      path: "/blog/seo-plumbers-mornington-peninsula",
      description: "SEO for plumbers on the Mornington Peninsula: choose a home patch, build pages for local jobs, prepare for summer and track which towns bring work.",
      published: "2027-01-23", modified: "2027-01-23",
      intro: [
        "In January, a plumber on the peninsula can spend as long in traffic as on the tools. A blocked drain in Mount Eliza and a hot water problem in Rosebud might look close on a list of jobs, but the afternoon says otherwise. Your SEO should reflect that. Being found everywhere is less useful than being found where you can turn up.",
        "This guide covers how to pick that area, which pages to build for peninsula plumbing work and what to do before each busy season.",
      ],
      sections: [
        { title: "Pick a home patch and be strong there first", paragraphs: [
          "Google says local results are based mainly on relevance, distance and prominence. You can't change how far you are from the person searching, so a plumber in Mornington will generally find it easier to appear in Mornington and Mount Martha than in Sorrento. Put your effort into the towns around your base before you try to reach the far end.",
          "Set the service area on your Google Business Profile to match. Google allows up to 20 service areas and says the overall boundary shouldn't be more than about two hours' drive from your base, but that's a limit, not a target. List the towns you'd accept a small job in. If you work from home, hide the address.",
        ], checklist: ["Two or three towns chosen as your home patch.", "A service area you would really drive.", "Home address hidden if customers don't visit."] },
        { title: "Build pages for the plumbing people have here", paragraphs: [
          "Blocked drains, hot water, leaks and gas fitting need pages anywhere. The peninsula adds its own work: rural properties on tank water with pumps to maintain, septic systems in areas without sewer, older beach houses with ageing pipes and holiday homes that sit empty for weeks.",
          "Write a page for each of those jobs you do and want more of. Describe the signs of trouble, what you check first, what affects the cost and how long it tends to take. If you don't work on septic systems or pumps, say who people should call. It saves you a wasted phone call and earns some goodwill.",
        ], checklist: ["Everyday jobs on their own pages.", "Tank, pump and septic work covered if you do it.", "Cost factors explained without a made-up price."] },
        { title: "Write one good page for holiday-home owners", paragraphs: [
          "An owner in Melbourne whose neighbour has just reported water running down the driveway needs different information from someone standing in their own laundry. They want to know whether you can meet a neighbour or agent, how you'll show them the problem and who approves the cost.",
          "Answer those questions on a page of their own. Add a short list of things to do before leaving the house empty, such as knowing where the water meter is and leaving a contact who has a key. It's useful all year, and property managers may pass it on.",
        ] },
        { title: "Get ready before the season, not during it", paragraphs: [
          "A new page can take time to be found and to settle in search results, so writing about summer in late December is too late. Work a couple of months ahead. Prepare holiday-rental and outdoor plumbing pages in spring, and hot water and roof leak pages in autumn.",
          "Update your Google profile hours before every public holiday and long weekend. If you take emergency calls over the break, say so and give the hours. If you're closed, say that instead. A caller who gets no answer from a business marked open is unlikely to try again.",
        ], checklist: ["Seasonal pages written two months early.", "Holiday hours set on your Google profile.", "Emergency wording that matches who is on call."] },
        { title: "Earn mentions from people who send you work", paragraphs: [
          "Think about who already recommends you: a real estate office in Mornington, a holiday rental manager in Rosebud, a bathroom renovator, a pump supplier or the football club you sponsor. Ask whether they'd list you on their website with a link. A few genuine local mentions are worth more than a paid bundle of directory listings.",
          "Reviews help customers choose. Send every customer the same request on the day the job is finished, and don't offer anything in return, as Google's policy doesn't allow incentives. Ask them to mention the job if they're happy to. \"Fixed our pump at Red Hill\" tells the next reader more than five stars alone.",
        ] },
        { title: "Track jobs by town for three months", paragraphs: [
          "Add two columns to your job list: the town, and how the customer found you. Then compare it with Search Console, which shows the searches that brought up your pages. You might find that Mount Eliza sends fewer enquiries than Rosebud but better jobs, or that a page is seen often and rarely clicked because its title is unclear.",
          "Use that to choose the next page. If hot water in Mornington is paying its way, write up another two hot water jobs there before you start on a new town.",
          "Our guide to SEO for electricians on the Mornington Peninsula looks at the same area from another trade. Our page on SEO on the Mornington Peninsula explains how we help local businesses get found, and our plumber marketing page covers websites, Google Maps and Google Ads, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }, { title: "SEO for electricians on the Mornington Peninsula", path: "/blog/seo-electricians-mornington-peninsula" }] },
      ],
      sources: [googleLocal, googleServiceArea, googleProfileRules, googleReviewPolicy, googleHelpful],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Marketing for plumbers", path: "/plumber-marketing" }, packagesLink],
    },
  },
  {
    date: "2027-01-24",
    category: "NDIS & allied health",
    excerpt: "Marketing for chiropractors on the Mornington Peninsula: a clear first-visit page, towns and travel, visitors and locals, wording under Ahpra's guidelines, community talks and a monthly check.",
    guide: {
      title: "Marketing for chiropractors on the Mornington Peninsula: being easy to find and choose",
      path: "/blog/marketing-chiropractors-mornington-peninsula",
      description: "Marketing for chiropractors on the Mornington Peninsula: first-visit information, towns and travel, Ahpra's rules, community links and measuring.",
      published: "2027-01-24", modified: "2027-01-24",
      intro: [
        "Two kinds of people look for a chiropractor on the Mornington Peninsula. One lives here and may stay with the same clinic for years. The other is on holiday in Dromana, has slept on a strange mattress and wants an appointment before the weekend. Your marketing has to help both without promising either of them too much.",
        "This guide covers the information those people look for, how to handle several towns and how to stay within the advertising rules for registered health practitioners.",
      ],
      sections: [
        { title: "Take the mystery out of the first visit", paragraphs: [
          "Plenty of people have never seen a chiropractor and feel unsure about it. Write a page that goes through the first appointment in order: the questions you ask, the examination, how you explain what you've found, how the person gives consent and whether any care happens on the same day.",
          "Mention the things people hesitate to ask. Will they need to undress? Can they say no to a technique? Can someone come in with them? How long will it take, and what does it cost? A calm, complete answer does more for a nervous person than a list of conditions.",
        ], checklist: ["The appointment described step by step.", "Consent and choice explained.", "Length and fee easy to find."] },
        { title: "Be clear about towns, days and travel", paragraphs: [
          "The peninsula is long, and people won't guess which clinic suits them. If you have rooms in Mornington and Rosebud, give each its own page with the address, parking, step-free access, opening days and which chiropractor is there. A clinic with one location can still say how far it is from nearby towns and where to park in summer.",
          "Each staffed clinic should have an accurate Google Business Profile with its own hours and phone number. Don't create a profile for a town where you have no premises. Google's guidelines call for a real location, and a false listing can be removed.",
        ] },
        { title: "Plan for visitors without forgetting locals", paragraphs: [
          "Summer brings people who need an appointment quickly and will probably never return. Decide how many you can see without pushing out regular patients. If you hold a few appointments a day for new people, say so on the website and let them book online.",
          "Then write for the people who are here in July: gardeners, tradies, vineyard workers, retirees and parents lifting toddlers. Short, practical articles on setting up a workbench or planning a long day in the garden suit them. Keep the advice general and tell people when they should see a GP or another health professional.",
        ], checklist: ["A set number of appointments for new people.", "Online booking that shows real availability.", "Articles for people who live here all year."] },
        { title: "Check your wording against Ahpra's guidelines", paragraphs: [
          "Chiropractors are registered health practitioners, so the guidelines for advertising a regulated health service apply to your website, social posts, ads, flyers and clinic window. Advertising must not be misleading, use testimonials about the service, create an unreasonable expectation of beneficial treatment or encourage people to use services they don't need. Any discount or offer has to state its terms and conditions.",
          "Ahpra also publishes a self-assessment tool and examples written for chiropractic, which are a practical way to review a page. Look closely at old blog posts. A line about treating a condition, written years ago, is still advertising if it's still online, and you need acceptable evidence for claims about what care can do.",
        ], checklist: ["Every page and profile checked, including old posts.", "Claims supported by acceptable evidence.", "Offer terms shown with the offer."] },
        { title: "Become familiar in the community", paragraphs: [
          "On the peninsula, people ask each other. You can take part in that without advertising. Offer a talk on lifting safely to a garden club, a surf lifesaving club or a local builder's team. Introduce yourself to GPs, physios and massage therapists nearby, and tell them plainly when you refer someone on.",
          "If you sponsor a club, use the space to say where you are and how to book. Avoid suggesting that players perform better because of your care unless you can support that claim. A name, a town and a phone number are enough.",
        ] },
        { title: "Spend twenty minutes a month checking what works", paragraphs: [
          "Note how many new people booked, how they found you, which town they came from and which chiropractor they saw. Keep health details out of that list. Compare it with calls and direction requests on your Google profile and with online bookings.",
          "Change one thing at a time. If people from Hastings are travelling to Mornington, a page about getting to the clinic from Western Port may help. If the first-visit page is read often but few people book, look at the button, the price wording and the available times. Google restricts personalised audiences for health advertising, so if you try ads, start with search.",
          "Our guide to marketing for chiropractors in Frankston covers practitioner profiles and referrers. Our page on SEO on the Mornington Peninsula explains how we help local clinics get found, and our allied health marketing page covers websites, Google Maps and Google Ads, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "Marketing for chiropractors in Frankston", path: "/blog/marketing-chiropractors-frankston" }] },
      ],
      sources: [ahpraGuidelines, ahpraAdvertising, chiroBoard, googleProfileRules, googlePersonalisedAds],
      links: [{ title: "SEO on the Mornington Peninsula", path: "/mornington/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
  {
    date: "2027-01-25",
    category: "Trades",
    excerpt: "Website for landscapers in Mornington: leading with finished gardens, project pages, coastal planting knowledge, a design and construction process, quote forms that save visits and care after launch.",
    guide: {
      title: "Website for landscapers in Mornington: projects, plants and quote requests",
      path: "/blog/website-landscapers-mornington",
      description: "Website for landscapers in Mornington: project pages, coastal planting knowledge, a clear process and quote forms that save wasted site visits.",
      published: "2027-01-25", modified: "2027-01-25",
      intro: [
        "A landscaper's best work is usually behind a fence. The neighbours might see it, and perhaps a few friends at a barbecue, but the next customer won't unless you show them. That makes your website closer to an open garden than a brochure.",
        "This guide covers how to build a website around finished gardens in and near Mornington, and how to turn someone admiring a photo into a quote request you're glad to receive.",
      ],
      sections: [
        { title: "Open with one garden, not a slideshow", paragraphs: [
          "Choose a single strong photo of a garden you built and would happily build again. Put a plain sentence beside it: what you do, where you work and how to ask for a quote. \"Garden design and construction in Mornington and Mount Eliza\" beats a slogan about dream spaces.",
          "Below that, link to your main types of work, such as full gardens, paving, retaining walls, decks, planting and pool surrounds. Lead with the work you want more of. If you've stopped doing lawn mowing, take it off, or people will keep asking.",
        ], checklist: ["One strong photo of your own work.", "Services and towns stated in a sentence.", "The jobs you want most listed first."] },
        { title: "Tell the story of each project", paragraphs: [
          "Six well-explained projects are better than sixty loose photos. For each one, say what the owner wanted, what was difficult, what you built, which materials and plants you used and roughly how long it took. Include a before photo taken from the same spot.",
          "Go back a year later if the owner agrees. New planting looks sparse, and a photo of the same bed after two summers shows that you chose well. Name the suburb but not the street, and ask permission before you publish anything that shows the house.",
        ], checklist: ["The brief, the problem and the result.", "Before and after from the same position.", "A follow-up photo once the plants have grown."] },
        { title: "Show that you know peninsula conditions", paragraphs: [
          "Gardens near the bay deal with salt, wind and sandy soil. A block further inland may have heavier ground, more frost or a steep slope. Customers often learn this by losing plants, so a page about what grows well where, and why, is a useful way to show experience.",
          "Write from what you've planted and seen, not from a list copied from a nursery. Google advises creating content for people that shows first-hand knowledge. Mention practical matters too, such as watering in the first summer, access for machinery on narrow blocks and when a retaining wall may need a permit. For permits, send readers to the council or their building surveyor.",
        ] },
        { title: "Explain how a project runs", paragraphs: [
          "People who haven't had a garden built don't know whether to call a designer, a landscaper or both. Set out your process: first call, site visit, concept, quote, construction and handover. Say which parts you charge for. If you charge for a design or a detailed site visit, explain what they receive and whether it comes off the construction price.",
          "Give an honest idea of timing. If you're booked until autumn, say so and explain why it helps to talk early. Many customers will wait for someone who tells them the truth.",
        ], checklist: ["Each stage in order, in plain words.", "Design or visit fees shown up front.", "Current lead time kept up to date."] },
        { title: "Use the quote form to save wasted visits", paragraphs: [
          "Ask for the suburb, the type of work, when they'd like it done, a few photos and a budget range. Some people don't like the budget question, so explain it: \"This helps us suggest something realistic.\" Make it optional and offer \"not sure yet\" as an answer.",
          "On the thank-you page, say when you'll reply and suggest something useful to do meanwhile, such as measuring the space or saving pictures of gardens they like. Then reply when you said you would.",
        ] },
        { title: "Launch small and add a garden each month", paragraphs: [
          "You can launch with a homepage, four service pages, six projects, an about page and a contact page. Check that large photos load quickly on a phone, that they have short descriptions for people using screen readers and that every form arrives in your inbox. Give each page its own title that names the work.",
          "Then add one finished garden a month. After a year you'll have a body of local work that a new competitor can't match quickly. Look in Search Console every so often to see which projects people find, and build the next service page around them.",
          "Our guide to SEO for landscapers on the Mornington Peninsula explains how to help people find those projects. Our page on SEO in Mornington covers how we work with local businesses, and our landscaper marketing page covers websites, search and Google Ads, including an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], checklist: ["Photos that load quickly on mobile data.", "A test enquiry sent through every form.", "One new project added each month."], links: [{ title: "SEO in Mornington", path: "/mornington/seo" }, { title: "Marketing for landscapers", path: "/landscaper-marketing" }, { title: "SEO for landscapers on the Mornington Peninsula", path: "/blog/seo-landscapers-mornington-peninsula" }] },
      ],
      sources: [googleHelpful, googleTitleLinks, googleSeoStarter, wcag],
      links: [{ title: "SEO in Mornington", path: "/mornington/seo" }, { title: "Marketing for landscapers", path: "/landscaper-marketing" }, { title: "Websites for tradies", path: "/tradie-websites" }, packagesLink],
    },
  },
  {
    date: "2027-01-26",
    category: "NDIS & allied health",
    excerpt: "SEO for NDIS providers in Frankston: writing in participants' words, a page for each support, Google Maps rules for mobile teams, plain English and accessible pages, local proof and useful measures.",
    guide: {
      title: "SEO for NDIS providers in Frankston: service pages, Google Maps and plain English",
      seoTitle: "NDIS provider SEO: service pages, Google Maps and plain English",
      path: "/blog/seo-ndis-providers-frankston",
      description: "SEO for NDIS providers in Frankston: pages in participants' words, Google Maps for mobile teams, plain English, local proof and useful measures.",
      published: "2027-01-26", modified: "2027-01-26",
      intro: [
        "Search for almost any NDIS support and you'll see the same phrases: \"person-centred\", \"empowering\", \"choice and control\". They may all be true, but they don't tell a parent in Frankston North whether someone can help their teenager catch the bus. They don't tell Google much either.",
        "SEO for a local provider begins with saying exactly what you do. This guide covers the words, pages and Google profile that help people around Frankston find you, without turning your website into a list of keywords.",
      ],
      table: { title: "Turn sector language into words people use", headers: ["On many provider websites", "What a person might type", "A clearer page heading"], rows: [
        ["Capacity building supports", "help learning to cook NDIS", "Learning to cook and manage at home"],
        ["Assistance with social and community participation", "support worker to go out with", "Support to get out and see people in Frankston"],
        ["Innovative community participation", "NDIS art group near me", "Weekly art group in Frankston"],
        ["Assistance with daily life", "NDIS help with showering", "Help with showering, dressing and meals"],
      ] },
      sections: [
        { title: "Collect the words before you write the pages", paragraphs: [
          "Ask whoever answers the phone to write down the first sentence of every enquiry for two weeks. You'll get better phrases than any keyword tool can offer, because they come from local people describing what they need. Emails from support coordinators are worth collecting too, as they often use the formal name of the support.",
          "Use both. Put the everyday words in the heading and the first paragraph, then mention the formal name lower down so a coordinator can match it to a plan.",
        ], checklist: ["Two weeks of real first sentences.", "Everyday words in the heading.", "The formal support name further down."] },
        { title: "Give each support a page that answers questions", paragraphs: [
          "A single services page with twelve icons can't answer much. Create a page for each support you provide and have capacity for. Explain what a normal visit looks like, who the workers are, which days are available, where you go and how to get started.",
          "Skip the supports you only offer on paper. A page that brings enquiries you have to turn away wastes everyone's time. If a support has a waitlist, say so at the top with the date you last checked.",
        ] },
        { title: "Set up Google Maps for the way you work", paragraphs: [
          "If participants visit you at a centre, use that address and show the entrance, parking and accessible toilet in your photos. If your team only travels to people, Google's guidelines say a service-area business should have one profile for its central office or location, with a service area. Don't create extra profiles for Seaford, Langwarrin and Carrum Downs, and don't use a mailbox as an address.",
          "Choose the category closest to your main support, list the services you provide and keep the hours true to when someone answers. Google bases local results mainly on relevance, distance and prominence, so a complete and accurate profile is a sound place to begin.",
        ], checklist: ["One profile per real location.", "Service areas your workers cover.", "Hours that match when the phone is answered."] },
        { title: "Write in plain English and make it accessible", paragraphs: [
          "Short sentences, common words and clear headings help people with cognitive disability, people reading in a second language and a tired parent on a phone at 10 pm. Explain an abbreviation the first time you use it. Offer another way to make contact for anyone who finds phone calls hard.",
          "Use the Web Content Accessibility Guidelines as your reference. Check colour contrast, text size, keyboard use, form labels and image descriptions. Clear structure also helps search engines understand a page. If you can, pay people with disability to test the site, and fix what they find.",
        ], checklist: ["Abbreviations explained.", "Forms usable with a keyboard and screen reader.", "Email or text offered as well as phone."] },
        { title: "Add local detail that only you would know", paragraphs: [
          "Write about real activity: the group that meets on Wednesdays, which entrance is easiest at a venue you use often or how your workers plan a trip on the train. It gives people a picture of your support, and it's something a national provider can't copy.",
          "Get written consent before using a participant's photo or story, let them change their mind and never make it a condition of support. The NDIS Code of Conduct requires respect for people's privacy. A photo of the venue or your team can often do the job without showing a participant at all.",
        ] },
        { title: "Measure enquiries you were able to help", paragraphs: [
          "Once a month, look at Search Console for the searches that brought people to each support page. Next to it, record how many enquiries came in, which suburb and support they were for, and how many you could help. Visits to a careers page don't count towards this, even though they may be the largest number on the report.",
          "If a page is seen but not clicked, rewrite the title in plainer words. If people enquire about something you don't offer, make the page clearer. Then check your listings elsewhere, so the phone number and supports match your website.",
          "Our guide to websites for NDIS providers in Frankston covers layout, consent and referral paths. Our page on SEO in Frankston explains how we help local organisations get found, and our NDIS marketing page covers websites, search and Google Ads, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, { title: "Websites for NDIS providers in Frankston", path: "/blog/website-ndis-providers-frankston" }] },
      ],
      sources: [ndisCode, googleLocal, googleProfileRules, googleServiceArea, googleHelpful, wcag],
      links: [{ title: "SEO in Frankston", path: "/frankston/seo" }, { title: "Marketing for NDIS providers", path: "/ndis-marketing" }, packagesLink],
    },
  },
  {
    date: "2027-01-27",
    category: "Trades",
    excerpt: "Google Ads for fencing companies in Frankston: which fence jobs to advertise, minimum job sizes, storm damage, boundary fence questions, negative keywords, quick quoting and judging results by metres sold.",
    guide: {
      title: "Google Ads for fencing companies in Frankston: local targeting and quotes worth giving",
      path: "/blog/google-ads-fencing-companies-frankston",
      description: "Google Ads for fencing companies in Frankston: jobs to advertise, minimum sizes, storm damage, negative keywords and quotes worth giving.",
      published: "2027-01-27", modified: "2027-01-27",
      intro: [
        "Fencing has a quoting problem. One enquiry is for 40 metres of timber paling in Langwarrin. The next is for a single loose picket. Both might come from the same Google ad, both cost you a click and both can take an hour if you drive out to look.",
        "A good campaign brings fewer of the second kind. This guide covers how a Frankston fencing company can choose the jobs it advertises, filter enquiries before the site visit and work out which ads are paying.",
      ],
      sections: [
        { title: "Decide on your smallest worthwhile job", paragraphs: [
          "Look through last year's invoices and find the size below which you made little or nothing after travel, removal and tipping. That figure should shape your ads. If you don't take jobs under a certain length, say so on the landing page, and consider putting it in the ad: \"New fences from 10 metres\" will put off some people you don't want to pay for.",
          "Then rank your fence types by what they leave you with, not by the total price. Timber paling, Colorbond, picket, pool fencing, slat screens and gates can have very different margins. Start with the best one or two.",
        ], checklist: ["A minimum job size based on your invoices.", "Fence types ranked by margin.", "One or two types in the first campaign."] },
        { title: "Separate new fences from repairs and storm damage", paragraphs: [
          "After a night of strong wind, searches change from \"Colorbond fence cost\" to \"fence blown down\". Those people want a call back today. Keep storm and repair work in its own campaign with its own budget, so you can turn it on when you have a crew free and leave it off when you don't.",
          "The page for that campaign should cover making the fence safe, what photos to take and when you can attend. Many customers will ask about insurance. Say what you can provide, such as a written quote and photos, and leave decisions about cover to their insurer.",
        ] },
        { title: "Target Frankston and the suburbs you want", paragraphs: [
          "Build the location list from your best jobs. For many companies here that means Frankston, Frankston South, Langwarrin, Seaford, Carrum Downs, Skye and perhaps Mount Eliza or Baxter. Leave out areas where travel eats the margin, even if they're close on a map.",
          "Set the campaign to reach people in or regularly in those places. The broader setting can also include people who have only shown interest in them. Check the location report after a few weeks and compare it with where your accepted quotes were.",
        ], checklist: ["Suburbs chosen from profitable jobs.", "Location setting checked before launch.", "Quotes and suburbs compared after a few weeks."] },
        { title: "Block the searches that aren't jobs", paragraphs: [
          "People searching for fence panels, palings, post holes, paint, hire equipment, jobs, or how to build a fence themselves usually aren't hiring. Add those as negative keywords on day one, along with materials you don't install. Negative keywords don't match to close variants, so include both \"paling\" and \"palings\" where needed.",
          "Take care with a word like \"cost\". Someone typing \"Colorbond fence cost Frankston\" may be weeks away from choosing a fencer, or ready this afternoon. Let the results decide. Read the search terms report weekly for the first two months, and look at which terms led to quotes before you block them.",
        ] },
        { title: "Let the page do the first part of the quote", paragraphs: [
          "Each fence type needs a page with your own photos, what's included, what changes the price and whether removal of the old fence is extra. Ask for the length, height, fence type, suburb and a photo along the fence line. With those you can often give a rough range by phone and only visit the serious ones.",
          "Boundary fences bring questions about neighbours. Explain how you handle a shared quote, who needs to agree before you start and how payment is split if you offer that. For the rules on notices and disputes, point people to official Victorian sources and don't give legal advice yourself.",
        ], checklist: ["Length, height, type, suburb and a photo.", "Removal and access explained.", "A clear process when neighbours share the cost."] },
        { title: "Judge the ads on fences sold", paragraphs: [
          "Track calls of a sensible minimum length and completed forms, and leave out simple taps on the phone number. Then add what the ad account can't see: which enquiries you quoted, which you won and how many metres they came to. A keyword with ten cheap enquiries and no work is worse than one with two enquiries and a 60-metre job.",
          "Follow up each quote once within a few days. Neighbours often need time to agree, and the fencer who checks in politely is the one they remember. If quotes are slow to go out, pause the ads until you catch up.",
          "Ads and search visibility do different jobs. The South East Fencer case study shows a local fencing business growing through organic search, not Google Ads. Our page on digital marketing in Frankston covers how the two can work together, our Google Ads management page explains how we run accounts, and our tradie marketing page includes an enquiry guarantee for new Google Ads clients, with the terms on that page.",
        ], checklist: ["Calls and completed forms counted, not taps.", "Metres quoted and won recorded.", "One polite follow-up for every quote."], links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Google Ads management", path: "/google-ads-management" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, { title: "The South East Fencer case study", path: "/case-studies/the-south-east-fencer" }] },
      ],
      sources: [googleLocationTargeting, googleNegatives, googleSearchTerms, googleCalls, googleMatchTypes],
      links: [{ title: "Digital marketing in Frankston", path: "/frankston" }, { title: "Marketing for tradies", path: "/tradie-marketing" }, { title: "Google Ads management", path: "/google-ads-management" }, packagesLink],
    },
  },
  {
    date: "2027-01-28",
    category: "NDIS & allied health",
    excerpt: "Exercise physiology marketing in Dandenong: explaining the profession, separate paths for clients, GPs and case managers, languages, work injury reports, honest wording and a simple referral record.",
    guide: {
      title: "Exercise physiology marketing in Dandenong: reaching clients, GPs and case managers",
      path: "/blog/exercise-physiology-marketing-dandenong",
      description: "Exercise physiology marketing in Dandenong: explain what you do, help GPs and case managers refer, offer languages and track where clients come from.",
      published: "2027-01-28", modified: "2027-01-28",
      intro: [
        "Ask ten people in Dandenong what an exercise physiologist does and you'll probably hear \"personal trainer\" or \"physio\" from most of them. That's the first marketing job for any practice: helping people understand the profession before asking them to book.",
        "The second is recognising that the person who chooses you often isn't the person you'll treat. This guide looks at both, with clients, GPs and case managers each getting what they need.",
      ],
      table: { title: "Three audiences, three different questions", headers: ["Audience", "What they're asking", "What to give them"], rows: [
        ["Client or family", "Is this for someone like me, and will it be too hard?", "A plain description of a first session and a photo of the space"],
        ["GP", "Who do you see, how soon, and will I hear back?", "A one-page summary and a simple referral path"],
        ["Case manager", "Can you assess promptly and report clearly?", "Assessment times, report turnaround and a named contact"],
      ] },
      sections: [
        { title: "Explain the job in two sentences", paragraphs: [
          "Try something like: \"We're university-trained health professionals who use exercise to help people manage injuries and long-term health conditions. We assess you first, then plan exercise that suits your health, your body and your day.\" Put it on the homepage, your Google profile and the first line of any flyer.",
          "Follow it with a short comparison. Say when someone might see a physiotherapist, when a personal trainer could suit and when an exercise physiologist makes sense, without running down the others. If you often work alongside them, say that too.",
        ], checklist: ["A two-sentence explanation on the homepage.", "A fair comparison with similar roles.", "The same wording on your Google profile."] },
        { title: "Make the first session less daunting", paragraphs: [
          "Many people sent to exercise physiology haven't exercised for years, are in pain or feel embarrassed about gyms. Show the room as it really is, with ordinary people's equipment and somewhere to sit. Explain what to wear, whether there are other people around and that the first session is mostly talking and simple movement, if that's true for you.",
          "Dandenong is one of the most culturally diverse parts of Melbourne, so think about language and comfort. List the languages your team speaks, explain how an interpreter can be arranged, and say whether someone can ask for a practitioner of a particular gender or bring a relative.",
        ] },
        { title: "Give GPs one page they can use", paragraphs: [
          "A GP has very little time. Give the clinic a single page with who you see, the funding types you accept, your current wait, your address and how to refer. Put the same page on your website so a practice nurse can find it later. Check funding details against the official source before you print anything, and date the sheet.",
          "After the first appointment, send a brief letter with the client's consent: what you found, what you've planned and when you'll review it. Doctors remember the people who close the loop.",
        ], checklist: ["One dated page for referrers.", "Current wait shown honestly.", "A short letter back after the first visit."] },
        { title: "Show case managers that you're organised", paragraphs: [
          "Dandenong has a large industrial workforce, and some clients will come through a workplace injury claim. Case managers and return-to-work coordinators need to know how quickly you can assess someone, what your reports contain, when they'll arrive and who to ring with a question.",
          "Give that its own page. Describe the process from referral to final report and mention experience with manual jobs, such as warehousing, manufacturing or driving, if your team has it. A sample report using an invented client, clearly marked as a sample, can answer several questions at once.",
        ] },
        { title: "Use the right rules and careful claims", paragraphs: [
          "Exercise physiologists aren't registered through Ahpra. Exercise and Sports Science Australia accredits them, and it's a full member of the National Alliance of Self Regulating Health Professions. Don't write \"Ahpra registered\" on a page about exercise physiology. If you share a clinic with physiotherapists, Ahpra's advertising guidelines do apply to advertising for their services.",
          "Consumer law still applies to what you say, and so does your professional association's code. Describe what you do and who it may suit. Avoid \"cure\", \"reverse\" and \"guaranteed\". If you support NDIS participants, the NDIS Code of Conduct applies as well, including its requirement to act with integrity, honesty and transparency.",
        ], checklist: ["Accreditation described correctly.", "No promised results.", "Rules checked for every profession in the clinic."] },
        { title: "Get found locally and record every source", paragraphs: [
          "Make a page for each main reason people come, such as getting stronger after an injury, exercise with type 2 diabetes or balance for older adults. Name the clinic's suburb, the public transport nearby and parking. Keep your Google Business Profile accurate, and only create one for a place where you really see clients.",
          "At every first appointment, ask who suggested you. Record the GP, case manager, friend or search, but not the health reason. After three months, sort the list. You may find that two medical centres send half your clients, which tells you where to spend an hour next week.",
          "Our guide to exercise physiology marketing on the Mornington Peninsula covers condition pages, home visits and group classes. Our page on SEO in Dandenong explains how we help local practices get found, and our allied health marketing page covers websites, Google Maps and Google Ads, including the written 60-day review for new Google Ads clients, with the details on that page.",
        ], links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, { title: "Exercise physiology marketing on the Mornington Peninsula", path: "/blog/exercise-physiology-marketing-mornington-peninsula" }] },
      ],
      sources: [essa, nasrhpMembers, ahpraBoards, ndisCode, googleProfileRules, googleHelpful],
      links: [{ title: "SEO in Dandenong", path: "/dandenong/seo" }, { title: "Allied health marketing", path: "/allied-health-marketing" }, packagesLink],
    },
  },
];
