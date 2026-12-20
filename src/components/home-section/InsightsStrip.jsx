import styled from 'styled-components';
import { PendoInsights } from '../pendo-consultant/PendoInsights.jsx';
import { publishedInsights } from '../pendo-consultant/pendoInsightsData';

// Homepage insights block: the Pendo page's insights section (same header and
// gallery cards), limited to the latest four, without the card intros. Internal links from the
// strongest page on the site.
export const InsightsStrip = () => {
  const latest = publishedInsights.slice(0, 4);
  if (latest.length === 0) return null;

  return (
    <Spacer>
      <PendoInsights id="latest-insights" items={latest} withIntro={false} compact />
    </Spacer>
  );
};

const Spacer = styled.div`
  padding-bottom: 5rem;
  @media (max-width: 768px) {
    padding-bottom: 3.5rem;
  }
`;
