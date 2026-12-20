/* The insights block on the Pendo page: the page's own two-tone section header
   (as in PendoExpert), then the same card grid as /insights.
   Keeps id="insights" so existing /pendo-consultant#insights links land. */

import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { INK, WARM } from '../case-study';
import { InsightCards } from '../insights/InsightCards.jsx';
import { insightsHeader, publishedInsights } from './pendoInsightsData';

export const PendoInsights = () => (
  <Wrap id="insights" aria-labelledby="pendo-insights-title">
    <Header>
      <div>
        <Label>Pendo</Label>
        <Title id="pendo-insights-title">Insights</Title>
      </div>
      <Subtitle>{insightsHeader.subtitle}</Subtitle>
    </Header>
    <InsightCards items={publishedInsights} />
    <AllLink to="/insights">All insights</AllLink>
  </Wrap>
);

/* Same measure as the case-study and insights pages. */
const Wrap = styled.section`
  width: 86%;
  max-width: 1180px;
  margin: 0 auto;
  padding-top: 5rem;
  @media (max-width: 768px) {
    width: 100%;
    padding: 3.5rem 1.25rem 0;
  }
`;

/* Matches PendoExpert's header: dark label over a pink h2, text on the right. */
const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 3rem;
  @media (max-width: 968px) {
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 2rem;
  }
`;

const Label = styled.span`
  display: block;
  font-size: 2rem;
  color: #282828;
  line-height: 1.2;
  font-weight: 800;
`;

const Title = styled.h2`
  font-weight: 700;
  color: #ff3863;
  margin-bottom: 0;
  line-height: 1.1;
  letter-spacing: 0;
`;

const Subtitle = styled.p`
  font-size: 20px;
  color: #282828;
  max-width: 460px;
  @media (max-width: 968px) {
    font-size: 18px;
  }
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
