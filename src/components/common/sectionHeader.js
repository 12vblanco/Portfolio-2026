/* Shared spacing for the site's two-tone section headers (dark label over a
   pink h2, description on the right): Case Studies, Experience, Pendo
   Consultant and Insights. Sections keep their own animations; only the
   layout and spacing live here so every header lines up. */

import { css } from 'styled-components';

/* Outer measure: content runs to 1805px, centred. */
export const sectionContainer = css`
  max-width: 1805px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
`;

/* Horizontal inset shared by the header and any content meant to line up
   with it. */
export const sectionInset = css`
  padding-left: 136px;
  padding-right: 120px;

  @media (max-width: 968px) {
    padding: 0 2rem 0 6rem;
  }

  @media (max-width: 426px) {
    padding: 0 2rem;
  }
`;

export const sectionHeader = css`
  ${sectionInset}
  margin-bottom: 24px;
  flex-shrink: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;

  @media (max-width: 968px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const sectionLabel = css`
  display: block;
  font-size: 2rem;
  color: #282828;
  line-height: 1.2;
  font-weight: 800;
  min-height: 1.2em;
`;

export const sectionTitle = css`
  font-weight: 700;
  color: #ff3863;
  margin-bottom: 16px;
  letter-spacing: 0;
`;

export const sectionSubtitle = css`
  font-size: 20px;
  color: #282828;
  max-width: 460px;
  margin-top: 2rem;

  @media (max-width: 968px) {
    font-size: 18px;
    max-width: 400px;
    margin-top: 0;
  }
`;
