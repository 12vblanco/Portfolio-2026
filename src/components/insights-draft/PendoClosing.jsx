/* DRAFT: replaces the dark PendoCTA band with the case-study closing:
   heading on the left, a sentence and two text links on the right. */

import styled from "styled-components";
import {
  CTAActions,
  CTABand,
  CTAText,
  CTATitle,
  GhostLink,
  PrimaryLink,
} from "../case-study";
import { ctaData } from "../pendo-consultant/pendoData";

export const PendoClosing = () => (
  <Wrap>
    <CTABand as="section" aria-label={ctaData.title}>
      <CTATitle>{ctaData.title}</CTATitle>
      <CTAText>{ctaData.subtitle}</CTAText>
      <CTAActions>
        <PrimaryLink
          href={ctaData.primaryButtonLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          {ctaData.primaryButtonText} ↗
        </PrimaryLink>
        <GhostLink
          href={ctaData.secondaryButtonLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          {ctaData.secondaryButtonText} ↗
        </GhostLink>
      </CTAActions>
    </CTABand>
  </Wrap>
);

/* Same measure as the case-study container, so it lines up on every page. */
const Wrap = styled.div`
  width: 86%;
  max-width: 1180px;
  margin: 0 auto;
  @media (max-width: 768px) {
    width: 100%;
    padding: 0 1.25rem;
  }
`;
