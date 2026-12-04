import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { AiLab } from "@/components/AiLab";
import { Assistant } from "@/components/Assistant";
import { Research } from "@/components/Research";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Achievements } from "@/components/Achievements";
import { GitHubSection } from "@/components/GitHubSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/portfolio";
import { assetManifest } from "virtual:asset-manifest";

const title = "Shivesh Vishwakarma | AI Engineer | Full Stack Developer | Generative AI";

/*
 * Search snippets truncate at roughly 160 characters, so this is written to fit
 * inside that on its own. The longer context belongs in the page copy.
 */
const description =
  "Shivesh Vishwakarma — AI Engineer and Full Stack Developer in Mumbai, India. Machine learning, Generative AI, agentic AI and computer vision, built end to end.";

const keywords = [
  "Shivesh Vishwakarma",
  "AI Engineer",
  "Full Stack Developer",
  "Generative AI",
  "Machine Learning Engineer",
  "Agentic AI",
  "LLM",
  "RAG",
  "Computer Vision",
  "React",
  "Node.js",
  "Express",
  "Python",
  "Scikit-learn",
  "React Developer Mumbai",
  "Computer Science Engineering",
  "portfolio",
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords.join(", ") },
      { name: "author", content: profile.name },

      { property: "og:type", content: "profile" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:site_name", content: `${profile.name} — Portfolio` },
      { property: "og:url", content: "/" },
      { property: "profile:first_name", content: "Shivesh" },
      { property: "profile:last_name", content: "Vishwakarma" },
      { property: "profile:username", content: profile.githubHandle },

      // A large card is only valid with an image behind it, so the card type and
      // the image tags follow the optional-asset manifest.
      { name: "twitter:card", content: assetManifest.social ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(assetManifest.social
        ? [
            { property: "og:image", content: assetManifest.social },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:alt", content: `${profile.name} — AI Engineer` },
            { name: "twitter:image", content: assetManifest.social },
          ]
        : []),

      { name: "theme-color", content: "#131311" },
      { name: "color-scheme", content: "dark" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": "/#person",
              name: profile.name,
              alternateName: profile.professionalTitle,
              jobTitle: "AI Engineer | Full Stack Developer | Generative AI",
              description: description,
              email: `mailto:${profile.email}`,
              telephone: profile.phone,
              // No `url`/`image` here: the deployment domain and a profile photo
              // are not known yet, and a placeholder would be worse than absent.
              sameAs: [profile.github, profile.linkedin],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Mumbai",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
              },
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "G. V. Acharya Institute of Engineering and Technology",
                parentOrganization: {
                  "@type": "CollegeOrUniversity",
                  name: "University of Mumbai",
                },
              },
              knowsLanguage: profile.languages,
              knowsAbout: [
                "Artificial Intelligence",
                "Machine Learning",
                "Generative AI",
                "Agentic AI",
                "Large Language Models",
                "Retrieval-Augmented Generation",
                "Computer Vision",
                "Full Stack Development",
                "REST APIs",
                "React",
                "Node.js",
                "Express.js",
                "MySQL",
                "MongoDB",
                "Python",
                "Scikit-learn",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "/#website",
              url: "/",
              name: `${profile.name} — AI Engineer`,
              description: description,
              inLanguage: "en",
              author: { "@id": "/#person" },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <AiLab />
        <Assistant />
        <Research />
        <Education />
        <Certifications />
        <Achievements />
        <GitHubSection />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
