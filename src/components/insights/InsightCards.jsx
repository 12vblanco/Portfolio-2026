/* Insight cards in the site's "gallery" design (same tokens as the case
   studies): a centred three-up grid of plain cards with a hairline frame, the
   topic and date in quiet text, no pills, no pink mono labels. Used on
   /insights, on the Pendo page and under each article. */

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

export const InsightCards = ({ items, withIntro = true, compact = false }) => (
  <Grid $compact={compact}>
    {items.map((item) => (
      <Card key={item.slug} to={`/insights/${item.slug}`}>
        <Topic>{item.tag}</Topic>
        <CardTitle>{item.title}</CardTitle>
        <Meta>
          {item.date} · {item.read}
        </Meta>
        {withIntro && <Intro>{item.subtitle}</Intro>}
        <More aria-hidden="true">Read the article</More>
      </Card>
    ))}
  </Grid>
);

/* Heading on the left and a line of intro on the right, as in a case-study
   section, then the card grid across the full width. */
export const InsightCardsSection = ({
  id,
  title,
  intro,
  items,
  withIntro,
  allLink = true,
}) => (
  <Section id={id} aria-label={title}>
    <SecHead>
      <SecTitle>{title}</SecTitle>
    </SecHead>
    {intro && <SideIntro>{intro}</SideIntro>}
    <InsightCards items={items} withIntro={withIntro} />
    {allLink && <AllLink to="/insights">All insights</AllLink>}
  </Section>
);

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  /* compact (homepage): four narrower cards, 3rem apart, centred in the
     section; 2x2 below 1300px so they don't get cramped. */
  ${({ $compact }) =>
    $compact &&
    `
    grid-template-columns: repeat(4, minmax(0, 17.75rem));
    column-gap: 3rem;
    justify-content: center;
    @media (max-width: 1300px) {
      grid-template-columns: repeat(2, minmax(0, 17.75rem));
    }
  `}
  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 1.5rem;
  }
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  padding: 1.75rem 1.75rem 1.5rem;
  background: #fffefa;
  outline: 1px solid ${RULE};
  text-decoration: none;
  transition: outline-color 0.2s ease;
  &:hover {
    outline-color: ${INK};
  }
  &:hover h3 {
    color: #ff3863;
  }
  &:focus-visible {
    outline: 2px solid ${WARM};
    outline-offset: 3px;
  }
`;

/* The site's pink: the one accent the cards carry. */
const RED = "#ff3863";

const Topic = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${RED};
  margin-bottom: 0.75rem;
`;

const CardTitle = styled.h3`
  font-family: ${DISPLAY};
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.25;
  color: ${INK};
  margin: 0 0 0.5rem;
  transition: color 0.2s ease;
`;

const Meta = styled.span`
  font-size: 14px;
  color: ${DIM};
  margin-bottom: 1rem;
`;

const Intro = styled.p`
  font-size: 16px;
  line-height: 1.6;
  letter-spacing: 0;
  color: ${TEXT};
  margin: 0 0 1.5rem;
`;

/* Pinned to the foot of the card so every card ends on the same line. */
const More = styled.span`
  margin-top: auto;
  align-self: flex-start;
  font-size: 15px;
  font-weight: 600;
  color: ${RED};
  text-decoration: underline;
  text-decoration-color: ${RED};
  text-underline-offset: 4px;
`;

const SideIntro = styled.p`
  && {
    grid-column: 2;
  }
  font-size: 18px;
  line-height: 1.6;
  color: ${TEXT};
  max-width: 52ch;
  margin: 0 0 2.5rem;
  @media (max-width: 768px) {
    && {
      grid-column: 1 / -1;
    }
  }
`;

const AllLink = styled(Link)`
  justify-self: start;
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
