export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Pankaj Tutorials",
  url: "https://pankajtutorials.com",
  logo: "https://pankajtutorials.com/images/logo/logo.png",
  description:
    "Providing quality education, expert guidance, regular assessments, and holistic development to help students reach their full potential.",
  telephone: "+919819713137",
  email: "info@pankajtutorials.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "F-1, Shanti Apartments, C-1, Nerul East, Sector 11",
    addressLocality: "Nerul",
    addressRegion: "Maharashtra",
    postalCode: "400706",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.03866256232383,
    longitude: 73.01992430307642,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Coaching Classes",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "SSC Coaching" } },
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "HSC Coaching" } },
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "ICSE Coaching" } },
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "CBSE Coaching" } },
    ],
  },
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Pankaj Tutorials",
  image: "https://pankajtutorials.com/images/logo/logo.png",
  telephone: "+919819713137",
  address: {
    "@type": "PostalAddress",
    streetAddress: "F-1, Shanti Apartments, C-1, Nerul East, Sector 11",
    addressLocality: "Nerul",
    addressRegion: "Maharashtra",
    postalCode: "400706",
    addressCountry: "IN",
  },
  url: "https://pankajtutorials.com",
  priceRange: "₹₹",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
  ],
  keywords:
    "Coaching Classes, SSC Coaching, HSC Coaching, ICSE Coaching, CBSE Coaching, Tutorials Near Me, Exam Preparation Classes, Nerul, Navi Mumbai",
};
