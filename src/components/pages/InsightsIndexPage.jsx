import { Link } from "react-router-dom";
import styled from "styled-components";
import { LINKS } from "../../data/siteConfig";
import {
  Container,
  CrumbCurrent,
  CrumbDivider,
  CrumbLink,
  Crumbs,
  Hero,
  INK,
  Lede,
  Page,
  Title,
  TitleSub,
  WARM,
} from "../case-study";
import { ConsentBanner } from "../common/ConsentBanner.jsx";
import { Contact } from "../common/Contact.jsx";
import { SEO } from "../common/SEO.jsx";
import { InsightCards } from "../insights/InsightCards.jsx";
import { PendoCTA } from "../pendo-consultant/PendoCTA.jsx";
import { publishedInsights } from "../pendo-consultant/pendoInsightsData";

const CANONICAL = `${LINKS.site}/insights`;

// Real, indexable hub for every published article. Gives the insights cluster
// a single crawlable home (was a 301 to /pendo-consultant#insights) so older
// articles keep an internal link even after they drop off the homepage strip.
export const InsightsIndexPage = ({ onOpenTerms }) => {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Pendo Insights",
      description:
        "Practical Pendo articles from a certified consultant: installation audits, click-data analytics and the Aggregation API.",
      url: CANONICAL,
      inLanguage: "en-GB",
      hasPart: publishedInsights.map((item) => ({
        "@type": "BlogPosting",
        headline: item.title,
        url: `${LINKS.site}/insights/${item.slug}`,
        datePublished: item.datePublished,
        dateModified: item.dateModified,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: LINKS.site },
        { "@type": "ListItem", position: 2, name: "Insights", item: CANONICAL },
      ],
    },
  ];

  return (
    <Page>
      <SEO
        title="Pendo Insights & Guides | Victor Blanco"
        description="Practical Pendo insights from a certified consultant: installation audits, click-data analytics, the Aggregation API, guide throttling and more."
        canonical={CANONICAL}
        ogImage={`${LINKS.site}/og/insights.png`}
        structuredData={structuredData}
      />

      <Container>
        <Crumbs aria-label="Breadcrumb">
          <CrumbLink to="/">Home</CrumbLink>
          <CrumbDivider aria-hidden="true">/</CrumbDivider>
          <CrumbCurrent aria-current="page">Insights</CrumbCurrent>
        </Crumbs>

        <Hero as="header">
          <Title>
            From the field
            <TitleSub>Pendo insights from a certified Pendo consultant</TitleSub>
          </Title>
          <Lede>
            Real-world notes on Pendo installation, auditing, and getting the
            most out of product analytics, written while doing the work for{" "}
            <InlineLink to="/pendo-consultant">SaaS teams</InlineLink>.
          </Lede>
        </Hero>

        <Cards>
          <InsightCards items={publishedInsights} />
        </Cards>
      </Container>

      <PendoCTA />
      <ConsentBanner onOpenTerms={onOpenTerms} />
      <Contact onOpenTerms={onOpenTerms} />
    </Page>
  );
};

const Cards = styled.div`
  margin-top: 3rem;
`;

const InlineLink = styled(Link)`
  color: ${INK};
  text-decoration: underline;
  text-decoration-color: ${WARM};
  text-underline-offset: 4px;
  &:hover {
    color: ${WARM};
  }
`;
