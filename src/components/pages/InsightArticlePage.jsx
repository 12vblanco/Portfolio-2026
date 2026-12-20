/* An insight article in the site's "gallery" design (the case-study tokens).
   No card wrapper, numbered sections, drop cap, pink callouts or pills: each
   headed part of the article is laid out like a case-study section, heading
   left and writing right, with tables, pull quotes and the dashboard running
   full width. */

import { Fragment, useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { BRAND, LINKS } from "../../data/siteConfig";
import {
  B,
  Container,
  CrumbCurrent,
  CrumbDivider,
  CrumbLink,
  Crumbs,
  DIM,
  Hero,
  INK,
  Lede,
  MONO,
  P,
  Page,
  Quote,
  QuoteBy,
  QuoteText,
  RULE,
  SecHead,
  SecTitle,
  Section,
  TEXT,
  Title,
  WARM,
} from "../case-study";
import { ConsentBanner } from "../common/ConsentBanner.jsx";
import { Contact } from "../common/Contact.jsx";
import { SEO } from "../common/SEO.jsx";
import {
  ApiFlowFigure,
  AuditAreasFigure,
  AuditIssueBarsFigure,
  ClicksVsVisitorsFigure,
  ConnectedStackFigure,
  McpFlowFigure,
} from "../pendo-consultant/ArticleFigures.jsx";
import { PendoAnalyticsDashboard } from "../pendo-consultant/PendoAnalyticsDashboard";
import {
  getInsightBySlug,
  publishedInsights,
} from "../pendo-consultant/pendoInsightsData";
import { InsightCardsSection } from "../insights/InsightCards.jsx";
import { PendoCTA } from "../pendo-consultant/PendoCTA.jsx";

const ARTICLE_FIGURES = {
  auditAreas: AuditAreasFigure,
  auditIssueBars: AuditIssueBarsFigure,
  clicksVsVisitors: ClicksVsVisitorsFigure,
  apiFlow: ApiFlowFigure,
  mcpFlow: McpFlowFigure,
  connectedStack: ConnectedStackFigure,
};

/* Intro sections (no heading) join the opening group; each heading starts a
   new group. */
const groupSections = (sections) =>
  sections.reduce((groups, section) => {
    if (section.heading || groups.length === 0) {
      groups.push({ heading: section.heading, parts: [section] });
    } else {
      groups[groups.length - 1].parts.push(section);
    }
    return groups;
  }, []);

export const InsightArticlePage = ({ onOpenTerms }) => {
  const { slug } = useParams();
  const article = getInsightBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) return <Navigate to="/pendo-consultant" replace />;

  const canonical = `${LINKS.site}/insights/${article.slug}`;
  const ogImage = `${LINKS.site}/og/${article.slug}.png`;
  const related = publishedInsights
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);
  const [authorName, authorRole] = (article.name || "Victor Blanco").split(
    " - ",
  );

  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.meta.description,
    url: canonical,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    image: ogImage,
    inLanguage: "en-GB",
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    keywords: article.pills,
    author: {
      "@type": "Person",
      name: "Victor Blanco",
      url: LINKS.site,
      image: BRAND.logo,
      jobTitle: "Certified Pendo Consultant",
      sameAs: [LINKS.github, LINKS.upwork, LINKS.credly],
    },
    // Organization rather than Person: Article.publisher.logo is where Google
    // reads a publisher logo, and that property is only valid on Organization.
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      url: LINKS.site,
      logo: { "@type": "ImageObject", url: BRAND.logo, width: 512, height: 512 },
    },
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: LINKS.site },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: `${LINKS.site}/insights`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: canonical,
      },
    ],
  };

  return (
    <Page>
      <SEO
        title={article.meta.title}
        description={article.meta.description}
        canonical={canonical}
        ogType="article"
        ogTitle={article.title}
        ogImage={ogImage}
        structuredData={[articleStructuredData, breadcrumbStructuredData]}
      />

      <Container as="article">
        <Crumbs aria-label="Breadcrumb">
          <CrumbLink to="/">Home</CrumbLink>
          <CrumbDivider aria-hidden="true">/</CrumbDivider>
          <CrumbLink to="/insights">Insights</CrumbLink>
          <CrumbDivider aria-hidden="true">/</CrumbDivider>
          <CrumbCurrent aria-current="page">{article.tag}</CrumbCurrent>
        </Crumbs>

        <Hero as="header">
          <ArticleTitle>
            {article.titleBreak && article.title.includes(": ") ? (
              <>
                {article.title.slice(0, article.title.indexOf(": ") + 1)}{" "}
                <br />
                {article.title.slice(article.title.indexOf(": ") + 2)}
              </>
            ) : (
              article.title
            )}
          </ArticleTitle>
          <Byline>
            By {authorName}
            {authorRole && `, ${authorRole}`} · {article.date} · {article.read}
          </Byline>
          <Standfirst>{article.subtitle}</Standfirst>
        </Hero>

        {groupSections(article.sections).map((group, g) => (
          <ArticleSection key={g} $first={g === 0}>
            {group.heading && (
              <SecHead>
                <PartTitle>{group.heading}</PartTitle>
              </SecHead>
            )}
            {group.parts.map((section, i) => {
              const Figure = section.figure
                ? ARTICLE_FIGURES[section.figure]
                : null;
              return (
                <Fragment key={i}>
                  {section.paragraphs.length > 0 && (
                    <Col>
                      {section.paragraphs.map((para, j) => (
                        <P key={j}>{para}</P>
                      ))}
                    </Col>
                  )}

                  {section.pull && (
                    <Quote>
                      <QuoteText>{section.pull}</QuoteText>
                    </Quote>
                  )}

                  {Figure && (
                    <FigureCol>
                      <Figure />
                    </FigureCol>
                  )}

                  {section.code && (
                    <Col>
                      <Code>
                        {section.code.title && <span>{section.code.title}</span>}
                        <pre>
                          <code>{section.code.content}</code>
                        </pre>
                      </Code>
                    </Col>
                  )}

                  {section.paragraphsAfter?.length > 0 && (
                    <Col>
                      {section.paragraphsAfter.map((para, j) => (
                        <P key={j}>{para}</P>
                      ))}
                    </Col>
                  )}

                  {section.list && (
                    <Col>
                      <Dashes>
                        {section.list.map((item) => (
                          <li key={item.term}>
                            <B>{item.term}:</B> {item.text}
                          </li>
                        ))}
                      </Dashes>
                    </Col>
                  )}

                  {section.steps && (
                    <Col>
                      <Steps>
                        {section.steps.map((step) => (
                          <li key={step.label}>
                            <span>{step.label}</span>
                            <span>{step.text}</span>
                          </li>
                        ))}
                      </Steps>
                    </Col>
                  )}

                  {section.table && (
                    <TableWrap>
                      <Table $tagLast={section.table.tagLast}>
                        <thead>
                          <tr>
                            {section.table.head.map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, r) => (
                            <tr key={r}>
                              {row.map((cell, c) => (
                                <td key={c}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </TableWrap>
                  )}

                  {section.recommendation && (
                    <Col>
                      <Advice>
                        <strong>My recommendation</strong>
                        <p>{section.recommendation}</p>
                        <span>Victor Blanco, Pendo consultant</span>
                      </Advice>
                    </Col>
                  )}
                </Fragment>
              );
            })}
          </ArticleSection>
        ))}

        <EndMatter>
          {article.quote?.text && (
            <Quote>
              <QuoteText>{article.quote.text}</QuoteText>
              {article.quote.attribution && (
                <QuoteBy>{article.quote.attribution}</QuoteBy>
              )}
            </Quote>
          )}

          {article.dashboard && (
            <Dashboard>
              <PendoAnalyticsDashboard />
            </Dashboard>
          )}

          {article.pills?.length > 0 && (
            <Col>
              <Filed>
                <span>Filed under </span>
                {article.pills.join(", ")}
              </Filed>
            </Col>
          )}
        </EndMatter>

        {related.length > 0 && (
          <InsightCardsSection title="More insights" items={related} />
        )}
      </Container>

      <PendoCTA />
      <ConsentBanner onOpenTerms={onOpenTerms} />
      <Contact onOpenTerms={onOpenTerms} />
    </Page>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

/* Right-hand column of a section; full width on a phone. */
const Col = styled.div`
  && {
    grid-column: 2;
  }
  /* The text column is two thirds of the page, so paragraphs use all of it. */
  p {
    max-width: none;
  }
  @media (max-width: 768px) {
    && {
      grid-column: 1 / -1;
    }
  }
`;

/* Articles split a third for the heading, two thirds for the text (the case
   studies run 1 : 1.4). Mobile stays one column via Section's own query. */
const thirds = `
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ArticleTitle = styled(Title)`
  font-size: clamp(2.4rem, 5vw, 4.2rem);
  line-height: 1.02;
  max-width: 22ch;
  margin-bottom: 1.25rem;
`;

/* The article's opening paragraph runs the full width of the page. */
const Standfirst = styled(Lede)`
  max-width: none;
`;

const Byline = styled.p`
  font-size: 15px;
  color: ${DIM};
  margin: 0 0 2rem;
`;

const ArticleSection = styled(Section)`
  ${thirds}
  padding-top: ${(p) => (p.$first ? "3rem" : "4.5rem")};
`;

/* Article headings are sentences, not labels, so they run smaller than a
   case-study section title. */
const PartTitle = styled(SecTitle)`
  font-size: clamp(1.5rem, 2.4vw, 2rem);
  line-height: 1.15;
  max-width: 20ch;
`;

const FigureCol = styled(Col)`
  counter-increment: fig;
  margin: 1.5rem 0 2rem;
  max-width: none;
  figure {
    margin: 0;
  }
  figcaption {
    font-size: 14px;
    color: ${DIM};
    margin-top: 0.9rem;
  }
  figcaption::before {
    content: "Fig. " counter(fig) ". ";
    color: ${INK};
    font-weight: 600;
  }
`;

const Code = styled.div`
  margin: 0.5rem 0 1.5rem;
  outline: 1px solid ${RULE};
  background: #f4f2ed;
  span {
    display: block;
    font-size: 13px;
    color: ${DIM};
    padding: 0.6rem 1rem;
    border-bottom: 1px solid ${RULE};
  }
  pre {
    margin: 0;
    padding: 1rem;
    overflow-x: auto;
  }
  code {
    font-family: ${MONO};
    font-size: 12.5px;
    line-height: 1.55;
    color: ${INK};
    white-space: pre;
  }
`;

const Dashes = styled.ul`
  list-style: none;
  margin: 0 0 1.25rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  li {
    position: relative;
    padding-left: 1.4rem;
    font-size: 18px;
    line-height: 1.7;
    color: ${TEXT};
  }
  li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.85em;
    width: 0.7rem;
    height: 1px;
    background: ${DIM};
  }
`;

const Steps = styled.ol`
  list-style: none;
  margin: 0.5rem 0 1.5rem;
  padding: 0;
  border-top: 1px solid ${RULE};
  li {
    display: grid;
    grid-template-columns: 7rem minmax(0, 1fr);
    gap: 1.25rem;
    padding: 1rem 0;
    border-bottom: 1px solid ${RULE};
  }
  li span:first-child {
    font-size: 15px;
    font-weight: 600;
    color: ${INK};
    padding-top: 0.15rem;
  }
  li span:last-child {
    font-size: 17px;
    line-height: 1.65;
    color: ${TEXT};
  }
  @media (max-width: 600px) {
    li {
      grid-template-columns: 1fr;
      gap: 0.3rem;
    }
  }
`;

const TableWrap = styled.div`
  overflow-x: auto;
  margin: 1.5rem 0 2.5rem;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  border-top: 1px solid ${INK};
  th {
    text-align: left;
    font-size: 14px;
    font-weight: 600;
    color: ${INK};
    padding: 0.85rem 1.25rem 0.85rem 0;
    border-bottom: 1px solid ${RULE};
  }
  td {
    font-size: 16px;
    line-height: 1.6;
    color: ${TEXT};
    padding: 1rem 1.25rem 1rem 0;
    border-bottom: 1px solid ${RULE};
    vertical-align: top;
  }
  ${({ $tagLast }) =>
    $tagLast
      ? `td:last-child { font-weight: 600; color: ${INK}; white-space: nowrap; }`
      : `th:first-child, td:first-child { width: 22%; }`}
  @media (max-width: 768px) {
    th,
    td {
      font-size: 14px;
      padding: 0.7rem 0.9rem 0.7rem 0;
    }
  }
`;

/* The consultant's call, set apart by a pink rule rather than a pink box. */
const Advice = styled.aside`
  margin: 1rem 0 1.75rem;
  padding-left: 1.25rem;
  border-left: 2px solid #ff3863;
  strong {
    display: block;
    font-size: 15px;
    font-weight: 600;
    color: ${INK};
    margin-bottom: 0.4rem;
  }
  p {
    font-size: 18px;
    line-height: 1.65;
    letter-spacing: 0;
    color: ${INK};
    margin: 0 0 0.5rem;
  }
  span {
    font-size: 14px;
    color: ${DIM};
  }
`;

const EndMatter = styled(Section)`
  ${thirds}
  padding-top: 1rem;
`;

const Dashboard = styled.div`
  margin-top: 3rem;
`;

const Filed = styled.p`
  margin-top: 2.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid ${RULE};
  font-size: 15px;
  line-height: 1.6;
  color: ${INK};
  span {
    color: ${DIM};
  }
`;
