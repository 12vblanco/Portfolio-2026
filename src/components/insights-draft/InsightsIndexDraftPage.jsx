/* DRAFT of /insights in the case-study "gallery" design. Preview only. */

import { useEffect } from "react";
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
import { publishedInsights } from "../pendo-consultant/pendoInsightsData";
import { InsightRows } from "./InsightRows.jsx";
import { PendoClosing } from "./PendoClosing.jsx";

export const InsightsIndexDraftPage = ({ onOpenTerms }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Page>
      <SEO
        title="Pendo Insights & Guides | Victor Blanco (draft)"
        description="Draft of the insights index."
        canonical={`${LINKS.site}/insights`}
        noindex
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

        <List>
          <InsightRows items={publishedInsights} />
        </List>
      </Container>

      <PendoClosing />
      <ConsentBanner onOpenTerms={onOpenTerms} />
      <Contact onOpenTerms={onOpenTerms} />
    </Page>
  );
};

const List = styled.div`
  margin-top: 3.5rem;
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
