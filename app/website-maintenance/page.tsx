"use client";

import { trackLead } from "@/lib/ads";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import LocalWebLinks from "@/components/LocalWebLinks";
import { ArrowRight, Shield, Server, Clock, Zap, RefreshCw, Lock, Database, Code, Wrench, Rocket, ArrowUpRight, Send, Check, Globe, Calendar, HeadphonesIcon } from "lucide-react";

const DotScreenShader = dynamic(() => import("@/components/DotShader"), { ssr: false });

export default function WebsiteMaintenancePage() {
  return (
    <>
      <Hero />
      <Packages />
      <WhatWeOffer />
      <LocalWebLinks
        eyebrow="Near you"
        title="Website management for local businesses"
        copy="We look after websites for businesses around Mount Eliza, Frankston and the Mornington Peninsula. If you also need a new or rebuilt site, these pages explain how that works in your area, along with how we help local businesses get found on Google."
        links={[
          { href: "/frankston/web-design", label: "Web design and website management in Frankston" },
          { href: "/mount-eliza/web-design", label: "Web design in Mount Eliza" },
          { href: "/mornington/web-design", label: "Website design in Mornington" },
          { href: "/mornington/seo", label: "SEO on the Mornington Peninsula" },
        ]}
      />
      <WhyMaintenance />
      <HowWeWork />
      <Testimonial />
      <ReadyToGrow />
      <ContactSection />
    </>
  );
}

// Keep the primary heading stable for search engines, screen readers and fast loads.
const ScrambleText = ({ text, className = "" }: { text: string; className?: string }) => (
  <span className={className}>{text}</span>
);

// Hero Section
const Hero = () => {
  return (
    <section className="pt-40 pb-24 px-6 min-h-[80vh] flex flex-col justify-center bg-[#09090b] relative overflow-hidden">
      {/* Dot Shader Background */}
      <div className="absolute inset-0 z-0">
        <DotScreenShader />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 mb-8 font-mono text-xs tracking-widest text-zinc-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          WEBSITE MAINTENANCE
        </div>

        <h1 className="text-6xl md:text-8xl font-bold leading-[0.95] tracking-tight mb-8 max-w-5xl group">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400">
            <ScrambleText text="Website" />
          </span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-700">
            <ScrambleText text="Maintenance" />
          </span>
          <br />
          <span className="inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 group-hover:from-emerald-500 group-hover:to-emerald-600 transition-all duration-300">
              <ScrambleText text="Packages" />
            </span>
          </span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed mb-12">
          Keep your website secure, fast, and always online. From simple hosting to full maintenance with booking integrations — we've got you covered.
        </p>

        <div className="flex flex-wrap gap-4">
          <div className="relative inline-block group">
            <div className="absolute -bottom-2 left-1/2 -z-10 h-8 w-3/4 -translate-x-1/2 bg-white/20 blur-xl opacity-20 transition-opacity duration-500 group-hover:opacity-50" />
            <a
              href="#packages"
              className="relative block overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-950"
            >
              <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_0%,#ffffff_10%,#00000000_50%)] opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative flex h-full w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-8 py-4 text-base font-medium text-white ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-slate-900/80 group-hover:ring-transparent">
                <span>View Packages</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
              </span>
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

// Packages/Pricing Section
const Packages = () => {
  const packages = [
    {
      name: "Essential",
      price: "$50",
      period: "/month",
      description: "Perfect for businesses that just need reliable hosting for their website.",
      features: [
        "Fast, reliable hosting",
        "99.9% uptime guarantee",
        "SSL certificate included",
        "CDN for fast loading",
        "Email support",
      ],
      popular: false,
      cta: "Coming Soon",
      link: "#contact",
    },
    {
      name: "Professional",
      price: "$70",
      period: "/month",
      description: "Complete peace of mind with security, backups, and ongoing maintenance.",
      features: [
        "Everything in Essential",
        "Domain included",
        "Daily automated backups",
        "Security monitoring & malware scans",
        "WordPress/CMS updates",
        "Monthly performance reports",
        "Website updates",
        "Priority email support",
      ],
      popular: true,
      cta: "Coming Soon",
      link: "#contact",
    },
    {
      name: "Business",
      price: "$100",
      period: "/month",
      description: "Full-service maintenance with booking systems and third-party integrations.",
      features: [
        "Everything in Professional",
        "Domain included",
        "Booking form setup & management",
        "Third-party integrations",
        "Google Analytics setup",
        "SEO monitoring & recommendations",
        "Unlimited updates",
        "Phone & email support",
      ],
      popular: false,
      cta: "Coming Soon",
      link: "#contact",
    },
  ];

  return (
    <section className="py-24 px-6 bg-black" id="packages">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">Choose Your Package</span>
            <span className="relative inline-flex ml-2 align-middle">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-sm bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-sm bg-emerald-500"></span>
            </span>
          </h2>
          <p className="text-zinc-500 text-lg max-w-2xl mx-auto">
            Flexible packages designed to keep your website running smoothly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-3xl border transition-all duration-300 flex flex-col ${
                pkg.popular
                  ? "bg-gradient-to-b from-emerald-500/10 to-zinc-900/50 border-emerald-500/30 scale-105 shadow-2xl shadow-emerald-500/10"
                  : "bg-zinc-900/30 border-white/5 hover:border-white/10 hover:bg-zinc-900/50"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-emerald-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className={`text-2xl font-bold mb-2 ${pkg.popular ? "text-emerald-400" : "text-white"}`}>
                  {pkg.name}
                </h3>
                <p className="text-zinc-500 text-sm">{pkg.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-5xl font-bold text-white">{pkg.price}</span>
                <span className="text-zinc-500">{pkg.period}</span>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${pkg.popular ? "text-emerald-400" : "text-zinc-500"}`} />
                    <span className="text-zinc-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={pkg.link}
                className={`block text-center py-4 px-6 rounded-full font-medium transition-all duration-300 ${
                  pkg.popular
                    ? "bg-emerald-500 text-white hover:bg-emerald-600"
                    : "bg-zinc-800 text-white hover:bg-zinc-700 border border-zinc-700"
                }`}
              >
                {pkg.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-zinc-600 text-sm mt-12">
          Already have a website that needs help? <a href="#contact" className="text-emerald-400 hover:text-emerald-300 underline">Contact us</a> for a free audit.
        </p>
      </div>
    </section>
  );
};

// What We Offer Section
const WhatWeOffer = () => {
  const offerItems = [
    {
      title: "Reliable Hosting",
      description: "Lightning-fast servers with 99.9% uptime. Your website stays online and loads quickly for every visitor, anywhere in the world.",
      tags: ["Speed", "Uptime", "CDN"],
      icon: <Server className="text-zinc-400" size={28} />
    },
    {
      title: "Security & Protection",
      description: "SSL certificates, malware scanning, firewall protection, and regular security audits to keep hackers out and your data safe.",
      tags: ["SSL", "Firewall", "Malware Scans"],
      icon: <Shield className="text-zinc-400" size={28} />
    },
    {
      title: "Backups & Recovery",
      description: "Daily automated backups stored securely off-site. If anything goes wrong, we can restore your site quickly with minimal downtime.",
      tags: ["Daily Backups", "Recovery", "Peace of Mind"],
      icon: <Database className="text-zinc-400" size={28} />
    },
    {
      title: "Updates & Maintenance",
      description: "Regular updates to your CMS, plugins, and themes. We keep everything running smoothly so you don't have to worry about technical details.",
      tags: ["Updates", "Patches", "Optimization"],
      icon: <RefreshCw className="text-zinc-400" size={28} />
    }
  ];

  return (
    <section className="py-24 px-6 bg-zinc-950" id="services">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">What's Included</span>
            <span className="relative inline-flex ml-2 align-middle">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-sm bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-sm bg-emerald-500"></span>
            </span>
          </h2>
          <p className="text-zinc-500 text-lg max-w-2xl">
            Everything you need to keep your website secure, fast, and always online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offerItems.map((item, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/10 hover:bg-zinc-900 transition-all duration-300 h-full flex flex-col"
            >
              <div className="flex justify-between items-start mb-8">
                 <div className="p-3 bg-zinc-800/50 rounded-xl border border-white/5 group-hover:scale-105 transition-transform">
                    {item.icon}
                 </div>
                 <div className="flex gap-2">
                     <span className="text-xs font-mono text-zinc-500 border border-zinc-800 px-2 py-1 rounded bg-zinc-900">
                       {item.tags[0]}
                     </span>
                 </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">
                  {item.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed mb-8 flex-grow">
                  {item.description}
              </p>

              <div className="border-t border-white/5 pt-6 flex justify-between items-center">
                  <div className="flex gap-2">
                      {item.tags.slice(1).map(tag => (
                         <span key={tag} className="text-xs font-mono text-zinc-600 bg-zinc-900/50 px-2 py-1 rounded">
                             {tag}
                         </span>
                     ))}
                  </div>
                  <span className="text-white font-bold text-sm">Included</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Maintenance Section (replaces Our Work)
const WhyMaintenance = () => {
  const stats = [
    { value: "43%", label: "of cyber attacks target small businesses" },
    { value: "60%", label: "close within 6 months of a cyber attack" },
    { value: "95%", label: "of breaches are due to outdated software" },
    { value: "3sec", label: "is all it takes for visitors to leave a slow site" },
  ];

  return (
    <section className="py-24 px-6 bg-black overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">Why Maintenance Matters</span>
            <span className="relative inline-flex ml-2 align-middle">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-sm bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-sm bg-emerald-500"></span>
            </span>
          </h2>
          <p className="text-zinc-500 text-lg max-w-2xl mx-auto">
            An unmaintained website is a liability. Protect your business with proactive care.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-emerald-500/30 transition-all duration-300 text-center group"
            >
              <div className="text-4xl md:text-5xl font-bold text-emerald-400 mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <p className="text-zinc-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-zinc-900/50 border border-emerald-500/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Don't let your website become a target</h3>
              <p className="text-zinc-400 leading-relaxed">
                Hackers actively scan for outdated websites with known vulnerabilities. Regular maintenance isn't just about keeping things running — it's about protecting your business, your customers, and your reputation.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Lock className="text-emerald-400" size={20} />
                <span className="text-zinc-300">Proactive security monitoring</span>
              </div>
              <div className="flex items-center gap-3">
                <RefreshCw className="text-emerald-400" size={20} />
                <span className="text-zinc-300">Regular software updates</span>
              </div>
              <div className="flex items-center gap-3">
                <Database className="text-emerald-400" size={20} />
                <span className="text-zinc-300">Automatic daily backups</span>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="text-emerald-400" size={20} />
                <span className="text-zinc-300">Performance optimization</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// How We Work Timeline
const HowWeWork = () => {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      id: 1,
      title: "Onboard",
      description: "We'll get access to your website and hosting, review your current setup, and identify any immediate issues that need attention.",
      icon: <Globe className="text-blue-400" size={24} />,
    },
    {
      id: 2,
      title: "Secure",
      description: "Implement security measures, set up automated backups, install monitoring tools, and ensure your SSL certificate is properly configured.",
      icon: <Shield className="text-yellow-400" size={24} />,
    },
    {
      id: 3,
      title: "Maintain",
      description: "Ongoing updates, security patches, performance optimization, and content changes. We handle the technical work so you can focus on your business.",
      icon: <Wrench className="text-emerald-400" size={24} />,
    },
    {
      id: 4,
      title: "Report",
      description: "Monthly reports on uptime, security status, and any work completed. You'll always know exactly what's happening with your website.",
      icon: <Calendar className="text-orange-400" size={24} />,
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            steps.forEach((step, index) => {
              setTimeout(() => {
                setVisibleSteps((prev) => [...prev, step.id]);
              }, index * 600);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 px-6 bg-[#09090b]" ref={containerRef}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-20">
          <h2 className="text-4xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">How It Works</span>
            <span className="relative inline-flex ml-2 align-middle">
              <span className="animate-ping absolute inline-flex h-3 w-3 rounded-sm bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-sm bg-emerald-500"></span>
            </span>
          </h2>
          <div className="text-xs font-mono text-zinc-600 animate-pulse">ALWAYS ON...</div>
        </div>

        <p className="text-zinc-400 mb-16 text-center max-w-lg mx-auto">
          A simple process to get your website protected and maintained.
        </p>

        <div className="relative">
          <div className="absolute left-1/2 top-0 w-px bg-zinc-800 transform -translate-x-1/2 hidden md:block" style={{ height: 'calc(100% - 6rem)' }}></div>

          <div
            className="absolute left-1/2 top-0 w-px bg-emerald-500 transform -translate-x-1/2 hidden md:block transition-all duration-[2000ms] ease-linear shadow-[0_0_10px_rgba(16,185,129,0.5)]"
            style={{ height: visibleSteps.length === steps.length ? 'calc(100% - 6rem)' : `${(visibleSteps.length / steps.length) * (100 - 15)}%` }}
          ></div>

          <div className="space-y-12 md:space-y-24 relative">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-0 transition-all duration-700 ${
                  visibleSteps.includes(step.id) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className={`flex-1 w-full md:w-auto flex ${index % 2 === 0 ? 'md:justify-end md:pr-12' : 'md:justify-start md:pl-12 order-1 md:order-3'}`}>
                   {index % 2 === 0 ? (
                       <div className="hidden md:block">
                           <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 inline-block shadow-lg">
                               {step.icon}
                           </div>
                       </div>
                   ) : (
                       <div className="bg-zinc-900 border border-white/5 p-8 rounded-2xl w-full max-w-md shadow-xl relative group hover:border-white/20 transition-colors">
                           <div className="md:hidden mb-4">{step.icon}</div>
                           <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                           <p className="text-zinc-400 leading-relaxed">{step.description}</p>
                       </div>
                   )}
                </div>

                <div className="relative z-10 flex items-center justify-center w-8 h-8 order-2">
                  <div className={`w-4 h-4 rounded-full bg-zinc-800 border border-zinc-700 transition-all duration-500 ${visibleSteps.includes(step.id) ? 'bg-emerald-500 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,1)] scale-125' : ''}`}></div>
                </div>

                <div className={`flex-1 w-full md:w-auto flex ${index % 2 === 0 ? 'md:justify-start md:pl-12 order-3' : 'md:justify-end md:pr-12 order-1'}`}>
                    {index % 2 === 0 ? (
                       <div className="bg-zinc-900 border border-white/5 p-8 rounded-2xl w-full max-w-md shadow-xl relative group hover:border-white/20 transition-colors">
                           <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                           <p className="text-zinc-400 leading-relaxed">{step.description}</p>
                       </div>
                   ) : (
                       <div className="hidden md:block">
                           <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 inline-block shadow-lg">
                               {step.icon}
                           </div>
                       </div>
                   )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonial Section
const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const featuredReviews = [
    {
      id: 1,
      highlight: "Quality educated and engaging imaging.",
      content: "If you're looking for a company to help with your social media, google reviews, website etc.... Look no further, these guys are the ones!!! They do plenty of research on the industry you're in, and post quality educated and engaging imaging and text. Great company to work with.",
      author: "Rossy Pest Services",
      role: "Google Review",
    },
    {
      id: 2,
      highlight: "Results achieved have been truly fantastic.",
      content: "I am delighted to praise Seam Media for their exceptional communication skills and outstanding customer service. The results achieved through their strategies have been truly fantastic, exceeding my expectations. I am extremely satisfied and wholeheartedly recommend their services.",
      author: "Estela Aiello",
      role: "Google Review",
    }
  ];

  const allReviews = [
    {
      id: 1,
      author: "Calvin Yung",
      role: "1 review",
      date: "Recent Google review",
      rating: 5,
      content: "Highly recommend Heath, very happy and grateful for his service so far. He's been helping us manage our website SEO and restructuring, he's a man of his words, and he'll do exactly what he says. Easy to communicate, very professional, very knowledgeable and I can tell he actually cares about helping your business grow."
    },
    {
      id: 2,
      author: "Lacey Thorn",
      role: "Local Guide",
      date: "21 May 2024",
      rating: 5,
      content: "Heath is nothing but amazing to work with! His communication was clear and he kept me well updated throughout the whole process of building our website. It turned out even better than I imagined, he really listened and saw our vision. He is responsive to any updates that need to be made."
    },
    {
      id: 3,
      author: "Brodie Threlfall",
      role: "1 review",
      date: "2 May 2024",
      rating: 5,
      content: "Seam Media exceeded our expectations with their stellar work on our new website design. After searching for a web designer in Frankston for quite some time, we're thrilled to have found Seam Media. Their exceptional performance speaks volumes, and we wholeheartedly endorse their services."
    },
    {
      id: 4,
      author: "Rossy Pest Services",
      role: "Local Guide",
      date: "7 Jul 2023",
      rating: 5,
      content: "If you're looking for a company to help with your social media, google reviews, website etc.... Look no further, these guys are the ones!!! They do plenty of research on the industry you're in, and post quality educated and engaging imaging and text. Great company to work with."
    },
    {
      id: 5,
      author: "Estela Aiello",
      role: "Local Guide",
      date: "5 Jul 2023",
      rating: 5,
      content: "I am delighted to praise Seam Media for their exceptional communication skills and outstanding customer service. The results achieved through their strategies have been truly fantastic, exceeding my expectations. I am extremely satisfied and wholeheartedly recommend their services."
    }
  ];

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredReviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [activeIndex, isHovered, featuredReviews.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredReviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredReviews.length) % featuredReviews.length);
  };

  const activeReview = featuredReviews[activeIndex];

  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-2">Testimonials</h2>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
              Trusted by businesses<br/>across Melbourne.
            </span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[500px]">

          {/* Featured Review Rotator */}
          <div
            className="lg:col-span-7 h-[400px] lg:h-full relative bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-zinc-800 p-8 md:p-12 flex flex-col justify-between"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-zinc-800/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            {/* Navigation */}
            <div className="absolute top-8 right-8 flex space-x-2 z-20">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center transition-colors text-white"
                aria-label="Previous review"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center transition-colors text-white"
                aria-label="Next review"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="relative flex-1 flex items-center">
              <div
                key={activeIndex}
                className="w-full transition-all duration-500"
              >
                <div className="mb-6">
                  <span className="inline-block p-3 rounded-2xl bg-zinc-800/50 text-emerald-400 mb-6">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                  </span>
                  <h2 className="text-2xl md:text-4xl font-medium leading-tight text-white mb-4">
                    "{activeReview.highlight}"
                  </h2>
                  <p className="text-zinc-400 text-lg leading-relaxed">
                    {activeReview.content}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="relative z-10 pt-6 border-t border-zinc-800/50 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-lg font-bold text-white">
                {activeReview.author.charAt(0)}
              </div>
              <div>
                <div className="text-white font-medium">{activeReview.author}</div>
                <div className="text-zinc-500 text-sm">{activeReview.role}</div>
              </div>
              <div className="ml-auto flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>

          {/* Stat Card */}
          <div className="lg:col-span-5 h-[300px] lg:h-full bg-zinc-950 rounded-[2.5rem] border border-zinc-800 p-8 md:p-12 flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-600/10 rounded-full blur-[80px] group-hover:bg-emerald-600/20 transition-all duration-700" />

            <div className="relative z-10">
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-7xl md:text-8xl font-bold tracking-tighter text-white">99.9</span>
                <span className="text-4xl md:text-5xl font-bold text-emerald-500">%</span>
              </div>

              <div className="space-y-4">
                <div className="h-12 w-1 bg-emerald-500 rounded-full mb-6" />

                <h3 className="text-xl md:text-2xl font-medium text-zinc-200">
                  Uptime guarantee on all hosting plans.
                </h3>

                <p className="text-zinc-500 leading-relaxed">
                  "Your website stays online, fast, and secure. We monitor 24/7 so you can sleep easy knowing your business is always accessible."
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-zinc-900 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-xs text-zinc-400">
                      {['C', 'L', 'B'][i - 1]}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-zinc-500">Named Google Reviews</span>
              </div>
            </div>
          </div>

        </div>

        {/* Marquee Reviews */}
        <div className="pt-12 relative w-full overflow-hidden">
          {/* Fade masks */}
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-black to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-black to-transparent pointer-events-none" />

          {/* Scrolling container */}
          <div className="flex animate-marquee">
            {/* Duplicate reviews 3 times for seamless loop */}
            {[...allReviews, ...allReviews, ...allReviews].map((review, idx) => (
              <div
                key={`${review.id}-${idx}`}
                className="w-[350px] md:w-[400px] flex-shrink-0 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 mr-6 hover:bg-zinc-800 transition-colors duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-zinc-600 text-xs ml-2">{review.date}</span>
                </div>

                <p className="text-zinc-300 text-sm leading-relaxed mb-6 line-clamp-3">
                  "{review.content}"
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-xs text-zinc-300 font-bold">
                    {review.author.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-zinc-200 text-xs font-semibold">{review.author}</span>
                    <span className="text-zinc-600 text-[10px]">{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

// Ready to Grow CTA
const ReadyToGrow = () => {
  return (
    <section className="py-40 px-6 bg-black relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,rgba(0,0,0,0)_70%)]"></div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 mb-12 bg-zinc-900/80 border border-zinc-800 px-4 py-1 rounded-full">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-emerald-500 font-mono text-xs tracking-widest">ALWAYS PROTECTED</span>
        </div>

        <div className="relative mb-12 group cursor-default">
            <h2 className="text-7xl md:text-9xl font-black text-white tracking-tighter uppercase relative z-10">
                Ready For<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-800">Peace of Mind?</span>
            </h2>
        </div>

        <p className="text-zinc-400 text-xl mb-4">Stop worrying about your website. Start focusing on your business.</p>
        <p className="text-zinc-500 mb-12">We keep your site secure, fast, and always online.</p>

        <div className="relative inline-block group">
          <div className="absolute -bottom-2 left-1/2 -z-10 h-8 w-3/4 -translate-x-1/2 bg-white/20 blur-xl opacity-20 transition-opacity duration-500 group-hover:opacity-50" />
          <a
            href="#contact"
            className="relative block overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_0%,#ffffff_10%,#00000000_50%)] opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="relative flex h-full w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-10 py-5 text-lg font-bold text-white ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-slate-900/80 group-hover:ring-transparent">
              <span>Get Started</span>
              <ArrowUpRight size={20} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        await trackLead("website-maintenance");
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        const data = await response.json();
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Network error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section className="py-24 px-6 bg-[#09090b]" id="contact">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Contact Info */}
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-12">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">Contact</span>
              {' '}
              <span className="text-white">us</span>
            </h2>

            <div className="space-y-8">
              <div className="group">
                <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-2">Email Us</p>
                <a
                  href="mailto:contact@seammedia.com.au"
                  className="text-xl md:text-2xl font-medium text-zinc-300 hover:text-white transition-colors flex items-center gap-2"
                >
                  contact@seammedia.com.au
                </a>
              </div>

              <div className="group">
                <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-2">Call Us</p>
                <a
                  href="tel:+61402642746"
                  className="text-xl md:text-2xl font-medium text-zinc-300 hover:text-white transition-colors flex items-center gap-2"
                >
                  0402 642 746
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
                <input type="text" name="fax_number" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {/* Name Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="block text-xs font-mono text-zinc-500 uppercase tracking-wide">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="w-full bg-zinc-900/30 border border-white/10 rounded-lg px-4 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all hover:border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="block text-xs font-mono text-zinc-500 uppercase tracking-wide">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="w-full bg-zinc-900/30 border border-white/10 rounded-lg px-4 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all hover:border-white/20"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-mono text-zinc-500 uppercase tracking-wide">
                  Email (required)
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-zinc-900/30 border border-white/10 rounded-lg px-4 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all hover:border-white/20"
                />
              </div>

              {/* Website URL */}
              <div className="space-y-2">
                <label htmlFor="website" className="block text-xs font-mono text-zinc-500 uppercase tracking-wide">
                  Current Website (if any)
                </label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  placeholder="https://yourwebsite.com"
                  className="w-full bg-zinc-900/30 border border-white/10 rounded-lg px-4 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all hover:border-white/20"
                />
              </div>

              {/* Package Dropdown */}
              <div className="space-y-2">
                <label htmlFor="package" className="block text-xs font-mono text-zinc-500 uppercase tracking-wide">
                  Interested Package
                </label>
                <select
                  id="package"
                  name="package"
                  className="w-full bg-zinc-900/30 border border-white/10 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all hover:border-white/20"
                >
                  <option value="">Select a package</option>
                  <option value="Essential - $50/month">Essential - $50/month (Hosting Only)</option>
                  <option value="Professional - $70/month">Professional - $70/month (Security + Backups)</option>
                  <option value="Business - $100/month">Business - $100/month (Full Service)</option>
                  <option value="Custom">Custom Package</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-xs font-mono text-zinc-500 uppercase tracking-wide">
                  Tell Us About Your Website
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="What platform is your website built on? Any specific concerns or requirements?"
                  className="w-full bg-zinc-900/30 border border-white/10 rounded-lg px-4 py-3 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all hover:border-white/20 resize-y min-h-[120px]"
                />
              </div>

              {/* Submit Button */}
              <div className="relative inline-block group w-full">
                <div className="absolute -bottom-2 left-1/2 -z-10 h-8 w-3/4 -translate-x-1/2 bg-white/20 blur-xl opacity-20 transition-opacity duration-500 group-hover:opacity-50" />
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="relative block overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-950 w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_0%,#ffffff_10%,#00000000_50%)] opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="relative flex h-full w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-8 py-4 font-bold text-white ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-slate-900/80 group-hover:ring-transparent">
                    <span>{status === "submitting" ? "Sending..." : "Get Started"}</span>
                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </div>

              {/* Success Message */}
              {status === "success" && (
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-lg">
                  <p className="font-medium">Thank you! We'll be in touch soon to discuss your website maintenance needs.</p>
                </div>
              )}

              {/* Error Message */}
              {status === "error" && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg">
                  <p className="font-medium">{errorMessage || "Something went wrong. Please try again."}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
