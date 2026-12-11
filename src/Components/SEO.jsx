import { useEffect } from "react";

const SITE_URL = "https://abrarportfolio-two.vercel.app";

const routeMetadata = {
  "/": {
    title: "Muhammad Abrar | Software Developer Portfolio",
    description:
      "Muhammad Abrar is a software developer experienced in Java, Angular, React, .NET, SQL Server, REST APIs, and automated testing.",
  },
  "/introduction": {
    title: "About Muhammad Abrar | Software Engineer",
    description:
      "Biography, education, work experience, achievements, and certificates of Muhammad Abrar, a software engineer based in Lahore, Pakistan.",
  },
  "/skills": {
    title: "Technical Skills | Muhammad Abrar",
    description:
      "Explore Muhammad Abrar's skills in React, Angular, Java, JavaScript, .NET, Node.js, databases, UI/UX, Git, Docker, and automated testing.",
  },
  "/myprojects": {
    title: "Software Projects | Muhammad Abrar",
    description:
      "View software engineering projects by Muhammad Abrar, including Academia Connect, E-Letters, MERN applications, Java applications, and data science work.",
  },
  "/contact": {
    title: "Contact Muhammad Abrar | Software Developer",
    description:
      "Contact Muhammad Abrar in Lahore, Pakistan for software development, full-stack development, and collaboration opportunities.",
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
    const metadata = routeMetadata[pathname] || routeMetadata["/"];
    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = metadata.title;
    setMeta("description", metadata.description);
    setMeta("robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    setMeta("author", "Muhammad Abrar");
    setMeta("theme-color", "#08111f");

    setMeta("og:type", "website", "property");
    setMeta("og:locale", "en_PK", "property");
    setMeta("og:site_name", "Muhammad Abrar Portfolio", "property");
    setMeta("og:title", metadata.title, "property");
    setMeta("og:description", metadata.description, "property");
    setMeta("og:url", canonicalUrl, "property");
    setMeta("og:image", `${SITE_URL}/Abrar.png`, "property");
    setMeta("og:image:alt", "Muhammad Abrar, software developer", "property");

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", metadata.title);
    setMeta("twitter:description", metadata.description);
    setMeta("twitter:image", `${SITE_URL}/Abrar.png`);
    setMeta("twitter:url", canonicalUrl);

    setLink("canonical", canonicalUrl);

    const existing = document.getElementById("portfolio-structured-data");
    if (existing) existing.remove();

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
          "@type": "WebPage",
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
