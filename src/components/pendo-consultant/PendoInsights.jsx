/* The insights block on the Pendo page: the site's two-tone section header
   (shared spacing in common/sectionHeader), then the same card grid as
   /insights, inset to line up with the header.
   Keeps id="insights" so existing /pendo-consultant#insights links land.
   Also used on the homepage with the latest three (see InsightsStrip). */

import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  sectionContainer,
  sectionHeader,
  sectionInset,
  sectionLabel,
  sectionSubtitle,
  sectionTitle,
} from '../common/sectionHeader';
import { INK, WARM } from '../case-study';
import { InsightCards } from '../insights/InsightCards.jsx';
import { insightsHeader, publishedInsights } from './pendoInsightsData';

export const PendoInsights = ({ id = 'insights', items = publishedInsights, withIntro = true, compact = false }) => (
  <Wrap id={id} aria-labelledby="pendo-insights-title">
    <Header>
      <div>
        <Label>Pendo</Label>
        <Title id="pendo-insights-title">Insights</Title>
      </div>
      <Subtitle>{insightsHeader.subtitle}</Subtitle>
    </Header>
    <Body>
      <InsightCards items={items} withIntro={withIntro} compact={compact} />
      <AllLink to="/insights">All insights</AllLink>
    </Body>
  </Wrap>
);

const Wrap = styled.section`
  ${sectionContainer}
  padding-top: 5rem;
  @media (max-width: 768px) {
    padding-top: 3.5rem;
  }
`;

const Header = styled.div`
  ${sectionHeader}
  margin-bottom: 3rem;
  @media (max-width: 968px) {
    margin-bottom: 2rem;
  }
`;

const Label = styled.span`
  ${sectionLabel}
`;

const Title = styled.h2`
  ${sectionTitle}
`;

const Subtitle = styled.p`
  ${sectionSubtitle}
`;

const Body = styled.div`
  ${sectionInset}
`;

const AllLink = styled(Link)`
  display: inline-block;
  margin-top: 1.75rem;
  font-size: 15px;
  color: ${INK};
  text-decoration: underline;
  text-decoration-color: ${WARM};
  text-underline-offset: 4px;
  &:hover {
    color: ${WARM};
  }
`;
