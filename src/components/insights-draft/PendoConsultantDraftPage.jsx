/* DRAFT of /pendo-consultant with the insights cards and the dark CTA band
   swapped for the gallery-design versions. Hero and services are unchanged.
   Preview only. */

import { useEffect } from "react";
import styled from "styled-components";
import { LINKS } from "../../data/siteConfig";
import { ConsentBanner } from "../common/ConsentBanner.jsx";
import { Contact } from "../common/Contact.jsx";
import { SEO } from "../common/SEO.jsx";
import { PendoExpert } from "../pendo-consultant/PendoExpert.jsx";
import { PendoHero } from "../pendo-consultant/PendoHero.jsx";
import {
  insightsHeader,
  publishedInsights,
} from "../pendo-consultant/pendoInsightsData";
import { InsightsBlock } from "./InsightRows.jsx";
import { PendoClosing } from "./PendoClosing.jsx";

export const PendoConsultantDraftPage = ({ onOpenTerms }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Pendo consultant (draft)"
        description="Draft of the Pendo consultant page."
        canonical={`${LINKS.site}/pendo-consultant`}
        noindex
      />
      <PendoHero />
      <PendoExpert />
      <Wrap id="insights">
        <InsightsBlock
          title="Pendo insights"
          intro={insightsHeader.subtitle}
          items={publishedInsights}
        />
      </Wrap>
      <PendoClosing />
      <ConsentBanner onOpenTerms={onOpenTerms} />
      <Contact onOpenTerms={onOpenTerms} />
    </>
  );
};

const Wrap = styled.div`
  width: 86%;
  max-width: 1180px;
  margin: 0 auto;
  @media (max-width: 768px) {
    width: 100%;
    padding: 0 1.25rem;
  }
`;
