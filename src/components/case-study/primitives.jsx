/* Shared visual language for every case-study page: the "gallery" design.
   Headings in the site's Switzer, black on the site grid, images hung with a
   hairline frame and captioned like wall labels, and sections laid out as a
   heading on the left with the writing on the right. No numbered sections, no
   mono labels, no pill buttons, no dark CTA band.

   A page imports what it needs and composes it; the only things a page
   defines locally are figures unique to that project. */

import { Link } from "react-router-dom";
import styled from "styled-components";

// ─── Tokens ───────────────────────────────────────────────────────────────────

/* Headings use the site's own face, at the weights the rest of the site uses. */
export const DISPLAY = "'Switzer', sans-serif";
export const INK = "#121110";
export const TEXT = "#2b2926";
export const DIM = "#6f6a62";
export const WARM = "#b07a3a";
export const RULE = "rgba(18, 17, 16, 0.1)";
// Kept for the few data-like spots (the screenshot placeholder).
export const MONO = "'SF Mono', 'Fira Code', Menlo, Consolas, monospace";

/* The hairline that frames every screenshot and clip, so dark captures don't
   melt into the page and light ones still have an edge. */
export const frame = `outline: 1px solid ${RULE};`;

// ─── Layout ───────────────────────────────────────────────────────────────────

export const Page = styled.div`
  padding-top: 4rem;
  color: ${INK};
`;

export const Container = styled.div`
  width: 86%;
  max-width: 1180px;
  margin: 0 auto;
  padding-bottom: 2rem;
  @media (max-width: 768px) {
    width: 100%;
    padding: 0 1.25rem 2rem;
  }
`;

/* Text links share one treatment: ink with a warm underline. */
const linkStyle = `
  color: ${INK};
  text-decoration: underline;
  text-decoration-color: ${WARM};
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
  &:hover {
    color: ${WARM};
  }
  &:focus-visible {
    outline: 2px solid ${WARM};
    outline-offset: 3px;
  }
`;

/* Text-like blocks sit in a section's right-hand column; on a phone the grid
   is one column, so they fall back to full width. The doubled class (&&)
   outranks the section's "> *" full-width default. */
const RIGHT = `
  && {
    grid-column: 2;
  }
  @media (max-width: 768px) {
    && {
      grid-column: 1 / -1;
    }
  }
`;

// ─── Breadcrumb ──
export const Crumbs = styled.nav`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 15px;
  color: ${DIM};
  margin-bottom: 1rem;
`;
export const CrumbLink = styled(Link)`
  color: ${DIM};
  &:hover {
    color: ${INK};
  }
  &:focus-visible {
    outline: 2px solid ${WARM};
    outline-offset: 2px;
  }
`;
export const CrumbDivider = styled.span`
  color: ${RULE};
`;
/* The current page in the site's pink, as on /work. */
export const CrumbCurrent = styled.span`
  color: #ff3863;
`;

/* Home / Work / <this study>. `current` is the study's display name. */
export const Breadcrumb = ({ current }) => (
  <Crumbs aria-label="Breadcrumb">
    <CrumbLink to="/">Home</CrumbLink>
    <CrumbDivider aria-hidden="true">/</CrumbDivider>
    <CrumbLink to="/work">Work</CrumbLink>
    <CrumbDivider aria-hidden="true">/</CrumbDivider>
    <CrumbCurrent aria-current="page">{current}</CrumbCurrent>
  </Crumbs>
);

// ─── Hero ──
export const Hero = styled.div`
  padding-bottom: 1rem;
`;

export const Title = styled.h1`
  font-family: ${DISPLAY};
  font-size: clamp(3rem, 8vw, 6.5rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.035em;
  color: ${INK};
  margin: 0 0 1.5rem;
`;
/* Lives INSIDE <Title> so the h1 carries what the study is about, not only the
   client's name: the name alone is a proper noun nobody searches to find a web
   developer. Set small and quiet so the name keeps the hierarchy. */
export const TitleSub = styled.span`
  display: block;
  /* One line on desktop, every study alike; wraps only on a phone. */
  white-space: nowrap;
  margin-top: 1.25rem;
  font-family: ${DISPLAY};
  font-size: 18px;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: 0;
  color: ${DIM};
  @media (max-width: 768px) {
    white-space: normal;
  }
`;
export const RoleLine = styled.p`
  font-size: 15px;
  color: ${DIM};
  margin: 0 0 2.5rem;
`;
export const Lede = styled.p`
  max-width: 52ch;
  margin: 0 0 1.25rem;
  font-size: 20px;
  line-height: 1.6;
  font-weight: 400;
  color: ${INK};
  @media (max-width: 768px) {
    font-size: 18px;
  }
`;
/* Text column keeps its measure; the side figure fills the leftover space. */
export const HeroBody = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: 3rem;
  align-items: start;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;
export const HeroSideFigure = styled.figure`
  margin: 0;
`;
export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  margin-top: 1.75rem;
`;
export const HeroFigure = styled.div`
  margin: 3rem 0 1rem;
`;

/* Outbound links (live site, repo, booking). Plain underlined text with an
   optional trailing icon, in place of the site's pill buttons. */
export const PrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 17px;
  font-weight: 600;
  ${linkStyle}
  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
  }
`;
export const GhostLink = styled(PrimaryLink)`
  font-weight: 400;
`;

// ─── Sections ──
/* Heading on the left, writing on the right; figures, comparisons and quotes
   run the full width underneath. Text-like blocks opt into the right column
   (see RIGHT), so a page never has to say where anything goes. */
export const Section = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
  column-gap: 3rem;
  align-items: start;
  padding: 5rem 0 0;
  > * {
    grid-column: 1 / -1;
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding-top: 3.5rem;
  }
`;
export const SecHead = styled.div`
  && {
    grid-column: 1;
  }
  margin-bottom: 1.5rem;
`;
export const SecTitle = styled.h2`
  font-family: ${DISPLAY};
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.025em;
  color: ${INK};
  margin: 0;
`;

// ─── Prose ──
export const Prose = styled.div`
  ${RIGHT}
  max-width: 60ch;
`;
export const P = styled.p`
  font-size: 18px;
  line-height: 1.7;
  letter-spacing: 0;
  color: ${TEXT};
  margin: 0 0 1.1rem;
  max-width: 60ch;
  a {
    ${linkStyle}
  }
  @media (max-width: 768px) {
    font-size: 17px;
  }
`;
export const B = styled.strong`
  font-weight: 600;
  color: ${INK};
`;

// ─── Figures & captions ──
export const Figure = styled.figure`
  margin: 0;
`;
/* A figure that follows body copy or a grid and needs air above it. */
export const FigureBlock = styled.figure`
  margin: 3.5rem 0 0;
`;
/* Sits under the section's opening text. */
export const FigureWide = styled.figure`
  margin: 3rem 0 0;
`;
/* The phone fills its column on desktop; on a narrow screen it stops short of
   full width so it still reads as a handset rather than a page. */
export const PhoneFigure = styled.figure`
  margin: 0;
  width: 100%;
  @media (max-width: 700px) {
    margin: 0 auto;
    max-width: 360px;
  }
`;
/* Captions read as wall labels: small, quiet, left-aligned, short measure. */
export const Caption = styled.figcaption`
  font-size: 14px;
  color: ${DIM};
  line-height: 1.5;
  margin-top: 0.9rem;
  max-width: 46ch;
`;

/* A museum wall label: the piece's title, its medium in grey, then an
   optional line of description. Use in place of <Caption> where a figure
   deserves naming. */
const Label = styled(Caption)`
  strong {
    display: block;
    font-weight: 600;
    color: ${INK};
  }
  em {
    display: block;
    font-style: normal;
  }
  span {
    display: block;
    margin-top: 0.4rem;
  }
`;
export const WallLabel = ({ title, medium, children }) => (
  <Label>
    <strong>{title}</strong>
    {medium && <em>{medium}</em>}
    {children && <span>{children}</span>}
  </Label>
);

// ─── Outcomes ──
export const StatBand = styled.div`
  ${RIGHT}
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem 2rem;
  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;
export const StatTile = styled.div``;
export const StatValue = styled.div`
  font-family: ${DISPLAY};
  font-size: clamp(2.2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${INK};
  line-height: 1;
`;
export const StatLabel = styled.span`
  display: block;
  font-size: 14px;
  color: ${DIM};
  margin-top: 0.6rem;
  line-height: 1.5;
`;
/* Marks a number still to be confirmed by the client. */
export const Stat = styled.span`
  color: ${INK};
  background: rgba(176, 122, 58, 0.14);
  padding: 0 6px;
  border-radius: 3px;
  white-space: nowrap;
`;

// ─── Before & after ──
export const BeforeAfterGrid = styled.div`
  display: grid;
  /* Two stacked landscape shots on the left against one portrait phone on the
     right: this split lands the columns at roughly equal height. */
  grid-template-columns: 1.3fr 1fr;
  gap: 3rem;
  align-items: start;
  margin-top: 3rem;
  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;
export const BACol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;
export const BATag = styled.span`
  font-size: 15px;
  font-weight: 600;
  color: ${INK};
  margin-bottom: -1rem;
`;
export const ChangeList = styled.ul`
  ${RIGHT}
  list-style: none;
  margin: 3rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  max-width: 60ch;
`;
export const ChangeItem = styled.li`
  font-size: 16px;
  line-height: 1.65;
  color: ${TEXT};
`;
export const ChangeKey = styled.strong`
  font-weight: 600;
  color: ${INK};
`;
export const Arrow = styled.span`
  color: ${DIM};
`;

// ─── Build notes ──
export const DefList = styled.div`
  ${RIGHT}
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  margin-top: 3rem;
  max-width: 60ch;
`;
export const DefItem = styled.div``;
export const DefTerm = styled.h3`
  font-family: ${DISPLAY};
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.3;
  color: ${INK};
  margin: 0 0 0.4rem;
`;
export const DefText = styled.p`
  font-size: 17px;
  line-height: 1.7;
  letter-spacing: 0;
  color: ${TEXT};
  margin: 0;
`;
export const CraftLine = styled.p`
  ${RIGHT}
  font-size: 15px;
  line-height: 1.6;
  color: ${DIM};
  margin-top: 2rem;
  max-width: 60ch;
`;

// ─── Stack ──
export const ChipRow = styled.p`
  ${RIGHT}
  margin-top: 1.25rem;
  font-size: 15px;
  line-height: 1.6;
  color: ${INK};
  max-width: 60ch;
`;
export const StackLabel = styled.span`
  color: ${DIM};
  margin-right: 0.4rem;
`;
export const Chip = styled.span`
  &:not(:last-child)::after {
    content: ", ";
  }
`;

/* "Built with" and a plain comma list, since every study ends its build
   section with one. */
export const StackRow = ({ items, label = "Built with" }) => (
  <ChipRow>
    <StackLabel>{label}</StackLabel>
    {items.map((item) => (
      <Chip key={item}>{item}</Chip>
    ))}
  </ChipRow>
);

// ─── Bullets ──
export const Bullets = styled.ul`
  ${RIGHT}
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 60ch;
`;
export const Bullet = styled.li`
  font-size: 18px;
  line-height: 1.7;
  color: ${TEXT};
  padding-left: 1.4rem;
  position: relative;
  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.85em;
    width: 0.7rem;
    height: 1px;
    background: ${DIM};
  }
  @media (max-width: 768px) {
    font-size: 17px;
  }
`;

// ─── The client's words ──
export const Quote = styled.blockquote`
  max-width: 820px;
  margin: 4.5rem auto 0;
  padding: 0;
  text-align: left;
`;
export const QuoteText = styled.p`
  font-family: ${DISPLAY};
  font-size: clamp(1.5rem, 3vw, 2.2rem);
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: ${INK};
  margin: 0;
`;
export const QuoteBy = styled.cite`
  display: block;
  font-style: normal;
  font-size: 14px;
  color: ${DIM};
  margin-top: 1rem;
  a {
    ${linkStyle}
  }
`;

// ─── Reflection ──
export const ReflectGrid = styled.div`
  ${RIGHT}
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  max-width: 60ch;
`;
export const ReflectHead = styled.h3`
  font-family: ${DISPLAY};
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${INK};
  margin: 0 0 1rem;
`;

// ─── Closing ──
/* The study ends in the same layout as its sections: a heading on the left
   and a sentence with links on the right. No band, no buttons. */
export const CTABand = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
  column-gap: 3rem;
  align-items: start;
  padding: 5rem 0 3rem;
  > * {
    grid-column: 2;
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding-top: 3.5rem;
    > * {
      grid-column: 1;
    }
  }
`;
export const CTATitle = styled.h2`
  grid-column: 1;
  grid-row: 1 / span 3;
  font-family: ${DISPLAY};
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.025em;
  color: ${INK};
  margin: 0 0 1.5rem;
  @media (max-width: 768px) {
    grid-row: auto;
  }
`;
export const CTAText = styled.p`
  font-size: 18px;
  line-height: 1.7;
  color: ${TEXT};
  margin: 0 0 1.25rem;
  max-width: 60ch;
`;
export const CTAActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
`;
export const BackLink = styled(Link)`
  display: inline-block;
  margin-top: 1.75rem;
  font-size: 15px;
  color: ${DIM};
  &:hover {
    color: ${INK};
  }
`;
