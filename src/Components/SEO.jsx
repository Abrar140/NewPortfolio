import { useEffect } from "react";

const SITE_URL = "https://abrarportfolio-two.vercel.app";

const routeMetadata = {
  "/": {
    title: "Muhammad Abrar | Software Developer Portfolio",
    description:
      "Muhammad Abrar is a software developer experienced in Java, Angular, React, .NET, SQL Server, REST APIs, and automated testing.",
    keywords:
      "Muhammad Abrar, software developer, Java developer, Angular developer, React developer, full stack developer, Lahore Pakistan",
    schemaType: "ProfilePage",
  },
  "/introduction": {
    title: "About Muhammad Abrar | Software Engineer",
    description:
      "Biography, education, work experience, achievements, and certificates of Muhammad Abrar, a software engineer based in Lahore, Pakistan.",
    keywords:
      "Muhammad Abrar biography, software engineer education, software developer experience, COMSATS Lahore",
    schemaType: "ProfilePage",
  },
  "/skills": {
    title: "Technical Skills | Muhammad Abrar",
    description:
      "Explore Muhammad Abrar's skills in React, Angular, Java, JavaScript, .NET, Node.js, databases, UI/UX, Git, Docker, and automated testing.",
    keywords:
      "Muhammad Abrar skills, Java, Angular, React, JavaScript, .NET, SQL Server, REST APIs, automated testing",
    schemaType: "CollectionPage",
  },
  "/myprojects": {
    title: "Software Projects | Muhammad Abrar",
    description:
      "View software engineering projects by Muhammad Abrar, including Academia Connect, E-Letters, MERN applications, Java applications, and data science work.",
    keywords:
      "Muhammad Abrar projects, Academia Connect, E-Letters, MERN projects, Java projects, React projects",
    schemaType: "CollectionPage",
  },
  "/contact": {
    title: "Contact Muhammad Abrar | Software Developer",
    description:
      "Contact Muhammad Abrar in Lahore, Pakistan for software development, full-stack development, and collaboration opportunities.",
    keywords:
      "contact Muhammad Abrar, hire software developer Lahore, software engineer Pakistan",
    schemaType: "ContactPage",
  },
};

const setMeta = (name, content, attribute = "name") => {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const setLink = (rel, href) => {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
};

const SEO = ({ pathname }) => {
  useEffect(() => {
    const isKnownRoute = Object.prototype.hasOwnProperty.call(routeMetadata, pathname);
    const metadata = isKnownRoute ? routeMetadata[pathname] : routeMetadata["/"];
    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = isKnownRoute ? metadata.title : "Page Not Found | Muhammad Abrar";
    setMeta("description", isKnownRoute ? metadata.description : "The requested page could not be found on the Muhammad Abrar portfolio website.");
    setMeta("keywords", isKnownRoute ? metadata.keywords : "");
    setMeta("robots", isKnownRoute
      ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      : "noindex, follow");
    setMeta("author", "Muhammad Abrar");
    setMeta("theme-color", "#08111f");

    setMeta("og:type", isKnownRoute ? "website" : "object", "property");
    setMeta("og:locale", "en_PK", "property");
    setMeta("og:site_name", "Muhammad Abrar Portfolio", "property");
    setMeta("og:title", isKnownRoute ? metadata.title : "Page Not Found | Muhammad Abrar", "property");
    setMeta("og:description", isKnownRoute ? metadata.description : "The requested page could not be found.", "property");
    setMeta("og:url", isKnownRoute ? canonicalUrl : `${SITE_URL}/`, "property");
    setMeta("og:image", `${SITE_URL}/Abrar.png`, "property");
    setMeta("og:image:alt", "Muhammad Abrar, software developer", "property");

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", isKnownRoute ? metadata.title : "Page Not Found | Muhammad Abrar");
    setMeta("twitter:description", isKnownRoute ? metadata.description : "The requested page could not be found.");
    setMeta("twitter:image", `${SITE_URL}/Abrar.png`);
    setMeta("twitter:url", isKnownRoute ? canonicalUrl : `${SITE_URL}/`);

    if (isKnownRoute) {
      setLink("canonical", canonicalUrl);
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }

    const existing = document.getElementById("portfolio-structured-data");
    if (existing) existing.remove();

    if (!isKnownRoute) return;

    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Muhammad Abrar",
          url: SITE_URL,
          image: `${SITE_URL}/Abrar.png`,
          jobTitle: "Software Developer",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lahore",
            addressRegion: "Punjab",
            addressCountry: "Pakistan",
          },
          email: "mailto:muhamadabraramjad@gmail.com",
          sameAs: [
            "https://www.linkedin.com/in/muhammad-abrar-07315a290/",
            "https://github.com/Abrar140",
            "https://leetcode.com/u/abrar140/",
          ],
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "COMSATS University Lahore Campus",
          },
          knowsAbout: [
            "Java",
            "Angular",
            "React",
            "JavaScript",
            ".NET",
            "SQL Server",
            "REST APIs",
            "Automated Testing",
          ],
        },
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: SITE_URL,
          name: "Muhammad Abrar Portfolio",
          description:
            "Software developer portfolio of Muhammad Abrar featuring projects, skills, experience, education, and contact details.",
          inLanguage: "en",
          publisher: { "@id": `${SITE_URL}/#person` },
        },
        {
          "@type": [metadata.schemaType, "WebPage"],
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: metadata.title,
          description: metadata.description,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#person` },
          inLanguage: "en",
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            ...(pathname !== "/"
              ? [
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: metadata.title.split(" | ")[0],
                    item: canonicalUrl,
                  },
                ]
              : []),
          ],
        },
      ],
    };

    const script = document.createElement("script");
    script.id = "portfolio-structured-data";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
  }, [pathname]);

  return null;
};

export default SEO;
