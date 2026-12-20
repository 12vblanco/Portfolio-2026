import { Link } from "react-router-dom";
import styled from "styled-components";
import {
  caseStudyPath,
  otherCaseStudies,
} from "../../data/caseStudiesMeta";
import { DIM, DISPLAY, INK, RULE, TEXT, WARM } from "./primitives.jsx";

/* Sibling links at the foot of every case study. Without these the four study
   pages never pointed at each other: a reader who liked one had no route to the
   rest, and link equity pooled on the homepage instead of circulating through
   the cluster. Mirrors the "Related insights" block on the article pages.

   `slug` is the study being read, which is the one left out. */
export const RelatedWork = ({ slug }) => {
  const others = otherCaseStudies(slug);
  if (!others.length) return null;

  return (
    <Wrap aria-labelledby="more-work">
      <Head id="more-work">More work</Head>
      <Grid>
        {others.map((study) => (
          <Card key={study.slug} to={caseStudyPath(study.slug)}>
            <CardTag>
              {study.client} · {study.tag}
            </CardTag>
            <CardTitle>{study.cardTitle}</CardTitle>
            <CardIntro>{study.cardIntro}</CardIntro>
          </Card>
        ))}
      </Grid>
      <AllLink to="/work">See all work</AllLink>
    </Wrap>
  );
};

/* Same layout as a study section: heading left, the list on the right. Each
   study is a ruled entry rather than a card. */
const Wrap = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
  column-gap: 3rem;
  align-items: start;
  padding-top: 5rem;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding-top: 3.5rem;
  }
`;

const Head = styled.h2`
  font-family: ${DISPLAY};
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.025em;
  color: ${INK};
  margin: 0 0 1.5rem;
`;

const Grid = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${RULE};
`;

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  padding: 1.25rem 0 1.4rem;
  border-bottom: 1px solid ${RULE};
  text-decoration: none;
  &:hover h3 {
    color: ${WARM};
  }
  &:focus-visible {
    outline: 2px solid ${WARM};
    outline-offset: 3px;
  }
`;

const CardTag = styled.span`
  display: block;
  font-size: 14px;
  color: ${DIM};
  margin-bottom: 0.35rem;
`;

const CardTitle = styled.h3`
  font-family: ${DISPLAY};
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.25;
  color: ${INK};
  margin: 0 0 0.4rem;
  transition: color 0.2s ease;
`;

const CardIntro = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: ${TEXT};
  margin: 0;
  max-width: 60ch;
`;

const AllLink = styled(Link)`
  grid-column: 2;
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
  @media (max-width: 768px) {
    grid-column: 1;
  }
`;
