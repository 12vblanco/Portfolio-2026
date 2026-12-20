/* DRAFT: the insights list in the case-study "gallery" design.
   One ruled row per article: topic, date and reading time on the left, title
   and standfirst on the right. Replaces the cards (index page), the long cards
   with pills (Pendo page) and the related-insights cards (articles). */

import { Link } from "react-router-dom";
import styled from "styled-components";
import {
  DIM,
  DISPLAY,
  INK,
  RULE,
  SecHead,
  SecTitle,
  Section,
  TEXT,
  WARM,
} from "../case-study";

export const InsightRows = ({ items, withIntro = true }) => (
  <Rows>
    {items.map((item) => (
      <Row key={item.slug} to={`/insights/draft/${item.slug}`}>
        <Meta>
          <span>{item.tag}</span>
          <span>
            {item.date} · {item.read}
          </span>
        </Meta>
        <div>
          <RowTitle>{item.title}</RowTitle>
          {withIntro && <RowIntro>{item.subtitle}</RowIntro>}
        </div>
      </Row>
    ))}
  </Rows>
);

/* The block used on the Pendo page and under each article: heading and a
   line of intro on the left, the rows on the right. */
export const InsightsBlock = ({ title, intro, items, withIntro, allLink = true }) => (
  <Block aria-label={title}>
    <SecHead>
      <SecTitle>{title}</SecTitle>
      {intro && <BlockIntro>{intro}</BlockIntro>}
    </SecHead>
    <Right>
      <InsightRows items={items} withIntro={withIntro} />
      {allLink && <AllLink to="/insights/draft">All insights</AllLink>}
    </Right>
  </Block>
);

const Rows = styled.div`
  border-top: 1px solid ${RULE};
`;

const Row = styled(Link)`
  display: grid;
  grid-template-columns: 11rem minmax(0, 1fr);
  gap: 1.5rem;
  padding: 1.4rem 0 1.5rem;
  border-bottom: 1px solid ${RULE};
  text-decoration: none;
  &:hover h3 {
    color: ${WARM};
  }
  &:focus-visible {
    outline: 2px solid ${WARM};
    outline-offset: 3px;
  }
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 0.4rem;
  }
`;

const Meta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  font-size: 14px;
  line-height: 1.5;
  color: ${DIM};
  span:first-child {
    color: ${INK};
    font-weight: 600;
  }
  @media (max-width: 600px) {
    flex-direction: row;
    gap: 0.75rem;
  }
`;

const RowTitle = styled.h3`
  font-family: ${DISPLAY};
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.25;
  color: ${INK};
  margin: 0 0 0.4rem;
  transition: color 0.2s ease;
`;

const RowIntro = styled.p`
  font-size: 16px;
  line-height: 1.6;
  letter-spacing: 0;
  color: ${TEXT};
  margin: 0;
  max-width: 62ch;
`;

const Block = styled(Section)``;

const BlockIntro = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: ${DIM};
  margin-top: 1rem;
  max-width: 34ch;
`;

const Right = styled.div`
  && {
    grid-column: 2;
  }
  @media (max-width: 768px) {
    && {
      grid-column: 1 / -1;
    }
  }
`;

const AllLink = styled(Link)`
  display: inline-block;
  margin-top: 1.5rem;
  font-size: 15px;
  color: ${INK};
  text-decoration: underline;
  text-decoration-color: ${WARM};
  text-underline-offset: 4px;
  &:hover {
    color: ${WARM};
  }
`;
