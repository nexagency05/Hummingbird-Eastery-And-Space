import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";

/** Restaurant + LocalBusiness structured data for rich results & local SEO. */
export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": absoluteUrl("/#restaurant"),
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phoneDisplay,
    image: [
      absoluteUrl("/images/interior-corner-stories.jpg"),
      absoluteUrl("/images/family-communal-table.jpg"),
      absoluteUrl("/images/food-salmon.jpg"),
    ],
    logo: absoluteUrl("/brand/badge.png"),
    priceRange: "$$",
    servesCuisine: [...site.servesCuisine],
    acceptsReservations: "True",
    menu: absoluteUrl("/menu"),
    currenciesAccepted: "IDR",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: site.maps.place,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: site.hours.open,
        closes: site.hours.close,
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.ratings.google.value,
      reviewCount: site.ratings.google.count,
      bestRating: 5,
      worstRating: 1,
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Kids Playground", value: true },
      { "@type": "LocationFeatureSpecification", name: "Family Friendly", value: true },
      { "@type": "LocationFeatureSpecification", name: "Outdoor Seating", value: true },
      { "@type": "LocationFeatureSpecification", name: "Private Event Space", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
    ],
    sameAs: [site.social.instagram, site.social.facebook, site.social.twitter],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    inLanguage: "en",
    publisher: { "@id": absoluteUrl("/#restaurant") },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Render helper — returns props for a <script type="application/ld+json">. */
export function jsonLdProps(data: object) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data) },
  };
}
