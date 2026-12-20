import figmaArchiveJpg1440 from "../../assets/case-studies/sujin/figma-archive-1440.jpg";
import figmaArchiveWebp1440 from "../../assets/case-studies/sujin/figma-archive-1440.webp";
import figmaArchiveJpg720 from "../../assets/case-studies/sujin/figma-archive-720.jpg";
import figmaArchiveWebp720 from "../../assets/case-studies/sujin/figma-archive-720.webp";
import figmaExhibitionJpg1440 from "../../assets/case-studies/sujin/figma-exhibition-1440.jpg";
import figmaExhibitionWebp1440 from "../../assets/case-studies/sujin/figma-exhibition-1440.webp";
import figmaExhibitionJpg720 from "../../assets/case-studies/sujin/figma-exhibition-720.jpg";
import figmaExhibitionWebp720 from "../../assets/case-studies/sujin/figma-exhibition-720.webp";
import exhibitionJpg1440 from "../../assets/case-studies/sujin/live-exhibition-1440.jpg";
import exhibitionWebp1440 from "../../assets/case-studies/sujin/live-exhibition-1440.webp";
import exhibitionJpg720 from "../../assets/case-studies/sujin/live-exhibition-720.jpg";
import exhibitionWebp720 from "../../assets/case-studies/sujin/live-exhibition-720.webp";
import gridJpg1440 from "../../assets/case-studies/sujin/live-exhibition-grid-1440.jpg";
import gridWebp1440 from "../../assets/case-studies/sujin/live-exhibition-grid-1440.webp";
import gridJpg720 from "../../assets/case-studies/sujin/live-exhibition-grid-720.jpg";
import gridWebp720 from "../../assets/case-studies/sujin/live-exhibition-grid-720.webp";
import invitationJpg1440 from "../../assets/case-studies/sujin/live-invitation-1440.jpg";
import invitationWebp1440 from "../../assets/case-studies/sujin/live-invitation-1440.webp";
import invitationJpg720 from "../../assets/case-studies/sujin/live-invitation-720.jpg";
import invitationWebp720 from "../../assets/case-studies/sujin/live-invitation-720.webp";
import mExhibitionJpg390 from "../../assets/case-studies/sujin/live-mobile-exhibition-390.jpg";
import mExhibitionWebp390 from "../../assets/case-studies/sujin/live-mobile-exhibition-390.webp";
import mExhibitionJpg780 from "../../assets/case-studies/sujin/live-mobile-exhibition-780.jpg";
import mExhibitionWebp780 from "../../assets/case-studies/sujin/live-mobile-exhibition-780.webp";
import mLandingJpg390 from "../../assets/case-studies/sujin/live-mobile-landing-390.jpg";
import mLandingWebp390 from "../../assets/case-studies/sujin/live-mobile-landing-390.webp";
import mLandingJpg780 from "../../assets/case-studies/sujin/live-mobile-landing-780.jpg";
import mLandingWebp780 from "../../assets/case-studies/sujin/live-mobile-landing-780.webp";
import mTimelineJpg390 from "../../assets/case-studies/sujin/live-mobile-timeline-390.jpg";
import mTimelineWebp390 from "../../assets/case-studies/sujin/live-mobile-timeline-390.webp";
import mTimelineJpg780 from "../../assets/case-studies/sujin/live-mobile-timeline-780.jpg";
import mTimelineWebp780 from "../../assets/case-studies/sujin/live-mobile-timeline-780.webp";
import detailJpg1440 from "../../assets/case-studies/sujin/live-project-detail-1440.jpg";
import detailWebp1440 from "../../assets/case-studies/sujin/live-project-detail-1440.webp";
import detailJpg720 from "../../assets/case-studies/sujin/live-project-detail-720.jpg";
import detailWebp720 from "../../assets/case-studies/sujin/live-project-detail-720.webp";
import timelineJpg1440 from "../../assets/case-studies/sujin/live-timeline-1440.jpg";
import timelineWebp1440 from "../../assets/case-studies/sujin/live-timeline-1440.webp";
import timelineJpg720 from "../../assets/case-studies/sujin/live-timeline-720.jpg";
import timelineWebp720 from "../../assets/case-studies/sujin/live-timeline-720.webp";
import clipPoster from "../../assets/case-studies/sujin/sujin-interaction-poster.jpg";
import clipMp4 from "../../assets/case-studies/sujin/sujin-interaction.mp4";
import {
  caseStudyOgImage,
  getCaseStudyMeta,
} from "../../data/caseStudiesMeta";
import { LINKS } from "../../data/siteConfig";
import {
  Breadcrumb,
  Clip,
  Container,
  FigureWide,
  Hero,
  HeroFigure,
  Lede,
  P,
  Page,
  Prose,
  Quote,
  QuoteBy,
  QuoteText,
  RelatedWork,
  SIZES,
  SecHead,
  SecTitle,
  Section,
  Shot,
  Title,
  TitleSub,
  WallLabel,
  caseStudySchemas,
  shot,
  useReveal,
} from "../case-study";
import { ConsentBanner } from "../common/ConsentBanner.jsx";
import { Contact } from "../common/Contact.jsx";
import { SEO } from "../common/SEO.jsx";
import styled from "styled-components";
import { Link } from "react-router-dom";

const canonical = `${LINKS.site}/work/sujin-kim`;
// Titles, descriptions and dates live in the shared registry so this page,
// the /work hub, the OG card and the sitemap cannot drift apart.
const meta = getCaseStudyMeta("sujin-kim");
const ogImage = caseStudyOgImage("sujin-kim");

const SHOTS = {
  timeline: shot({
    webp: [
      [timelineWebp720, 720],
      [timelineWebp1440, 1440],
    ],
    jpg: [
      [timelineJpg720, 720],
      [timelineJpg1440, 1440],
    ],
    width: 1440,
    height: 900,
  }),
  exhibition: shot({
    webp: [
      [exhibitionWebp720, 720],
      [exhibitionWebp1440, 1440],
    ],
    jpg: [
      [exhibitionJpg720, 720],
      [exhibitionJpg1440, 1440],
    ],
    width: 1440,
    height: 900,
  }),
  grid: shot({
    webp: [
      [gridWebp720, 720],
      [gridWebp1440, 1440],
    ],
    jpg: [
      [gridJpg720, 720],
      [gridJpg1440, 1440],
    ],
    width: 1440,
    height: 900,
  }),
  detail: shot({
    webp: [
      [detailWebp720, 720],
      [detailWebp1440, 1440],
    ],
    jpg: [
      [detailJpg720, 720],
      [detailJpg1440, 1440],
    ],
    width: 1440,
    height: 900,
  }),
  invitation: shot({
    webp: [
      [invitationWebp720, 720],
      [invitationWebp1440, 1440],
    ],
    jpg: [
      [invitationJpg720, 720],
      [invitationJpg1440, 1440],
    ],
    width: 1440,
    height: 900,
  }),
  // Sujin's own Figma, exported from the file the build was made against.
  figmaArchive: shot({
    webp: [
      [figmaArchiveWebp720, 720],
      [figmaArchiveWebp1440, 1440],
    ],
    jpg: [
      [figmaArchiveJpg720, 720],
      [figmaArchiveJpg1440, 1440],
    ],
    width: 1440,
    height: 1700,
  }),
  figmaExhibition: shot({
    webp: [
      [figmaExhibitionWebp720, 720],
      [figmaExhibitionWebp1440, 1440],
    ],
    jpg: [
      [figmaExhibitionJpg720, 720],
      [figmaExhibitionJpg1440, 1440],
    ],
    width: 1440,
    height: 900,
  }),
  // Shot at 390 rather than the usual 510: below 480 the hero drops its canvas
  // for the static treatment the design specifies for phones.
  mobileLanding: shot({
    webp: [
      [mLandingWebp390, 390],
      [mLandingWebp780, 780],
    ],
    jpg: [
      [mLandingJpg390, 390],
      [mLandingJpg780, 780],
    ],
    width: 780,
    height: 1688,
  }),
  mobileTimeline: shot({
    webp: [
      [mTimelineWebp390, 390],
      [mTimelineWebp780, 780],
    ],
    jpg: [
      [mTimelineJpg390, 390],
      [mTimelineJpg780, 780],
    ],
    width: 780,
    height: 1688,
  }),
  mobileExhibition: shot({
    webp: [
      [mExhibitionWebp390, 390],
      [mExhibitionWebp780, 780],
    ],
    jpg: [
      [mExhibitionJpg390, 390],
      [mExhibitionJpg780, 780],
    ],
    width: 780,
    height: 1688,
  }),
};

const PHONES = [
  {
    name: "Entrance",
    shot: SHOTS.mobileLanding,
    alt: "The landing page on a phone: A curated archive of Design and Perspective set in a large editorial serif, black on bone white, with Curated by Sujin Kim on a rule and a Scroll to begin prompt",
  },
  {
    name: "Archive",
    shot: SHOTS.mobileTimeline,
    alt: "A career chapter on a phone: the year 2023 set large in an editorial serif above ADsologist, Marketing Agency Toronto Canada, the title UIUX Graphic Designer, a paragraph of description and a list of five disciplines, white on near black",
  },
  {
    name: "Exhibition",
    shot: SHOTS.mobileExhibition,
    alt: "The project grid on a phone: a photograph of red and white takeaway packaging above the title Logo Design, the year 2025, the tools used and a short description, with the next project beginning below",
  },
];

const structuredData = caseStudySchemas({
  headline: meta.headline,
  description: meta.schemaDescription,
  canonical,
  image: ogImage,
  datePublished: meta.datePublished,
  dateModified: meta.dateModified,
  crumb: "Sujin Kim",
  about: {
    "@type": "Person",
    name: "Sujin Kim",
    jobTitle: "UI/UX, Branding and Graphic Designer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Toronto",
      addressCountry: "CA",
    },
  },
});

/* The study is told as a walk through Sujin's own rooms (Entrance, Archive,
   Exhibition, Invitation), because that metaphor is the site's architecture. */
export const SujinCaseStudyPage = ({ onOpenTerms }) => {
  useReveal();

  return (
    <Page>
      <SEO
        title={meta.title}
        description={meta.description}
        canonical={canonical}
        ogType="article"
        ogTitle={meta.ogTitle}
        ogImage={ogImage}
        structuredData={structuredData}
      />

      <Container>
        <Breadcrumb current="Sujin Kim" />

        <Hero as="header">
          <Title>
            Sujin Kim
            <TitleSub>
              React 19 portfolio website for a graphic designer, hung like an
              exhibition
            </TitleSub>
          </Title>
          <Lede>
            Sujin is a UI/UX, branding and graphic designer in Toronto. She
            designed her portfolio as a gallery, three rooms and a career you
            walk through, and asked me to build it in React. This is a walk
            through those rooms, and what it took to make each one behave like
            a place.
          </Lede>
        </Hero>

        <HeroFigure>
          <Clip
            src={clipMp4}
            poster={clipPoster}
            width={1200}
            height={750}
            label="A recording of the site being used: the cursor scatters the word Perspective into particles, a rule collapses and hands over to the career archive, two chapters advance a year at a time, then the exhibition opens, its category image splits apart on hover to reveal a definition card, and a project detail page assembles itself as it scrolls"
          />
          <WallLabel title="Walking the rooms" medium="Screen recording, 22 seconds">
            The entrance comes apart, a rule wipes into the archive, two years
            pass a scroll at a time, and the exhibition splits open.
          </WallLabel>
        </HeroFigure>

        {/* ── Entrance ── */}
        <Section>
          <SecHead>
            <SecTitle>The Entrance</SecTitle>
          </SecHead>
          <Prose>
            <P>
              At rest the word on the landing page is real text. When a cursor
              enters it, it becomes roughly 90,000 particles sampled from her
              own display typeface.
            </P>
            <P>
              The word is painted to a canvas once and read back pixel by pixel.
              Anything above alpha 50 becomes a particle with its own size and
              its own sensitivity to the cursor; within 100px, they are pushed
              away along the line from the mouse. Two layers crossfade, so the
              typography stays crisp when nobody is near it, and the particles
              only cost anything while someone is touching them.
            </P>
          </Prose>
        </Section>

        {/* ── Archive ── */}
        <Section>
          <SecHead>
            <SecTitle>The Archive</SecTitle>
          </SecHead>
          <Prose>
            <P>
              In Figma her career was one column, 6,235 pixels tall, every year
              stacked under the last. A static frame can&apos;t say what a
              scroll means, so that was the build&apos;s job: twelve chapters,
              one per screen, with a year rail along the bottom so you always
              know where you are.
            </P>
            <P>
              The page never really scrolls. It is overflow hidden, with Lenis
              measuring a hidden element and each chapter moved on a transform.
              Wheel, touch, keys and the rail feed a single index behind a
              1000ms lockout, so one flick of a trackpad moves exactly one year.
              The chapters come from one data file; adding a year is copying an
              object.
            </P>
          </Prose>
          <Diptych>
            <figure>
              <Shot
                shot={SHOTS.figmaArchive}
                sizes="(max-width: 768px) 100vw, 480px"
                alt="The career archive as a single Figma frame: year blocks for 2024, 2023 and 2022 stacked one under another down a tall dark column, each with a large serif year, an employer, a job title and a description"
              />
              <WallLabel title="The archive, as drawn" medium="Figma, by Sujin Kim">
                The top of one 6,235px column.
              </WallLabel>
            </figure>
            <Low>
              <Shot
                shot={SHOTS.timeline}
                sizes="(max-width: 768px) 100vw, 600px"
                alt="One chapter of the built archive filling the viewport: 2023 set large with 2022 beneath it, the ADsologist entry beside them, and a year rail from 1991 to 2025 along the bottom with a warm glow falling from the active dot"
              />
              <WallLabel title="The archive, as built" medium="React 19 and Lenis">
                One year per screen. A warm glow falls from the active year
                onto the rail.
              </WallLabel>
            </Low>
          </Diptych>
        </Section>

        {/* ── Exhibition ── */}
        <Section>
          <SecHead>
            <SecTitle>The Exhibition</SecTitle>
          </SecHead>
          <Prose>
            <P>
              Her design put a search field above the work. With six projects
              in five categories that is a room to browse, not a database to
              query, so search went and the filters stayed. They run on tags,
              so a logo can hang under Branding and Graphic at once. The
              logotype over the room became two halves that slide apart to show
              a dictionary entry.
            </P>
          </Prose>
          <Diptych $flip>
            <figure>
              <Shot
                shot={SHOTS.figmaExhibition}
                sizes="(max-width: 768px) 100vw, 480px"
                alt="The exhibition page in Figma: the three-item navigation, five filter pills with ALL filled in white, a search field reading Type to dig through the archive, and the Korean logotype palbangmiin below"
              />
              <WallLabel title="The exhibition, as drawn" medium="Figma, by Sujin Kim" />
            </figure>
            <Low>
              <Shot
                shot={SHOTS.exhibition}
                sizes="(max-width: 768px) 100vw, 600px"
                alt="The built exhibition page: the same navigation and five filter pills, with the Korean logotype palbangmiin large and white below them and the first row of project cards beginning at the foot of the screen"
              />
              <WallLabel title="The exhibition, as built" medium="React 19">
                No search; a logotype that opens.
              </WallLabel>
            </Low>
          </Diptych>
          <FigureWide>
            <Shot
              shot={SHOTS.grid}
              sizes={SIZES.full}
              alt="The project grid: four large project photographs in two columns, each captioned with its title, year, the tools used and a short description in white on near black"
            />
            <WallLabel title="The gallery floor" medium="Six projects, five categories" />
          </FigureWide>
          <FigureWide>
            <Shot
              shot={SHOTS.detail}
              sizes={SIZES.full}
              alt="A project detail page: a full-width photograph of yellow supplement packaging on a blue and cream ground, under a Back to Exhibition button and the site navigation"
            />
            <WallLabel title="A project page" medium="React 19, IntersectionObserver">
              Each block has its own entrance, fired as it comes into view, so
              the page assembles rather than simply appearing.
            </WallLabel>
          </FigureWide>
          <Phones>
            {PHONES.map((p) => (
              <figure key={p.name}>
                <Shot shot={p.shot} sizes="(max-width: 768px) 70vw, 300px" alt={p.alt} />
                <WallLabel title={p.name} medium="On a phone" />
              </figure>
            ))}
          </Phones>
        </Section>

        {/* ── Invitation ── */}
        <Section>
          <SecHead>
            <SecTitle>The Invitation</SecTitle>
          </SecHead>
          <Prose>
            <P>
              The last room is a note left on a desk: two cards dropped at a
              slight angle. And somewhere along the way, seven photographs of
              her dog became cursors.
            </P>
          </Prose>
          <Narrow>
            <Shot
              shot={SHOTS.invitation}
              sizes="(max-width: 768px) 100vw, 640px"
              alt="The contact page: two cards dropped at slight opposing angles on a near black ground, a dark form card headed Name with phone, email and note fields above a Send Note button, and a bone white card behind it carrying Leave a Note in an oval"
            />
            <WallLabel title="The Invitation" medium="React 19, 2025" />
          </Narrow>
          <Quote>
            <QuoteText>
              &ldquo;Victor is absolutely amazing developer to work with. He is
              very responsible, professional, and his kind advice will make
              your project even better.&rdquo;
            </QuoteText>
            <QuoteBy>
              Sujin Kim, in the visitors&rsquo; book (
              <a href={LINKS.upwork} target="_blank" rel="noopener noreferrer">
                Upwork
              </a>
              )
            </QuoteBy>
          </Quote>
        </Section>

        {/* ── After closing ── */}
        <Section>
          <SecHead>
            <SecTitle>After closing</SecTitle>
          </SecHead>
          <Prose>
            <P>
              Keeping real text at rest and only switching to particles on
              contact is what let the entrance be both good typography and a
              physical effect. Generating the archive from data was slower up
              front, and it is the only reason the site is still hers to edit.
            </P>
            <P>
              What I&apos;d change: there is no reduced-motion path, which on a
              site this animated is the first fix. And nothing is linkable;
              without a router there is no URL for a project or a year. It
              suited the single canvas, but next time I&apos;d put that cost on
              the table at the start.
            </P>
            <P>
              Have a design that only makes sense in motion?{" "}
              <a href={LINKS.calendly} target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
              , or <Link to="/work">see the rest of the work</Link>.
            </P>
          </Prose>
        </Section>

        <RelatedWork slug="sujin-kim" />
      </Container>

      <ConsentBanner onOpenTerms={onOpenTerms} />
      <Contact onOpenTerms={onOpenTerms} />
    </Page>
  );
};

// ─── Figures unique to this study ─────────────────────────────────────────────

/* Figma and build hung side by side, the build set lower and larger, as two
   pieces on a wall rather than a before/after table. */
const Diptych = styled.div`
  display: grid;
  grid-template-columns: ${(p) => (p.$flip ? "1fr 1.25fr" : "0.8fr 1.25fr")};
  gap: 3rem;
  align-items: start;
  margin-top: 3rem;
  figure {
    margin: 0;
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;
const Low = styled.figure`
  margin-top: 6rem !important;
  @media (max-width: 768px) {
    margin-top: 0 !important;
  }
`;

const Phones = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  max-width: 900px;
  margin: 4rem auto 0;
  figure {
    margin: 0;
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    max-width: 300px;
  }
`;

const Narrow = styled.figure`
  max-width: 640px;
  margin: 3rem auto 0;
`;
