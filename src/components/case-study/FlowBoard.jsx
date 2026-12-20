/* A design-board figure: a row of screens read left to right as a flow, with
   optional tabs switching the whole row between fidelities (wireframe, hi-fi,
   before/after). The board only supplies chrome; `renderScreen` decides what
   goes in each frame, so a page can mix screenshots and inline SVG.

   With a single view the tablist is dropped and the board is just a flow. */

import { useRef, useState } from "react";
import styled from "styled-components";
import { Caption, DIM, INK, WARM, frame } from "./primitives.jsx";

export const FlowBoard = ({
  title,
  views,
  screens,
  renderScreen,
  caption,
  tabsLabel = "View",
  idPrefix = "board",
}) => {
  const [view, setView] = useState(views[0].id);
  const tabRefs = useRef([]);

  // Left/right arrows move between tabs, as expected of a tablist.
  const onKeyDown = (e) => {
    const i = views.findIndex((v) => v.id === view);
    const next =
      e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const target = views[(next + views.length) % views.length];
    setView(target.id);
    tabRefs.current[views.indexOf(target)]?.focus();
  };

  const tabbed = views.length > 1;

  return (
    <BoardWrap>
      <BoardBar>
        <BoardTitle>{title}</BoardTitle>
        {tabbed && (
          <TabList role="tablist" aria-label={tabsLabel} onKeyDown={onKeyDown}>
            {views.map((v, i) => (
              <Tab
                key={v.id}
                ref={(el) => (tabRefs.current[i] = el)}
                type="button"
                role="tab"
                id={`${idPrefix}-tab-${v.id}`}
                aria-selected={view === v.id}
                aria-controls={`${idPrefix}-panel-${v.id}`}
                tabIndex={view === v.id ? 0 : -1}
                $active={view === v.id}
                onClick={() => setView(v.id)}
              >
                {v.label}
              </Tab>
            ))}
          </TabList>
        )}
      </BoardBar>

      {views.map((v) => (
        <BoardCanvas
          key={v.id}
          role={tabbed ? "tabpanel" : undefined}
          id={tabbed ? `${idPrefix}-panel-${v.id}` : undefined}
          aria-labelledby={tabbed ? `${idPrefix}-tab-${v.id}` : undefined}
          hidden={view !== v.id}
          $count={screens.length}
        >
          {screens.map((screen, i) => (
            <BoardCell key={screen.id}>
              {i > 0 && <Flow aria-hidden="true">→</Flow>}
              <BoardFrame>
                <FrameName>{screen.name}</FrameName>
                <FrameBody>{renderScreen(screen, v.id)}</FrameBody>
                {screen.note && <FrameNote>{screen.note}</FrameNote>}
              </BoardFrame>
            </BoardCell>
          ))}
        </BoardCanvas>
      ))}

      {caption && <Caption>{caption}</Caption>}
    </BoardWrap>
  );
};

/* No board chrome: the screens hang in a row on the page itself, each with
   a wall-label name and note, like a series on a gallery wall. */
const BoardWrap = styled.div``;
const BoardBar = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;
const BoardTitle = styled.span`
  font-size: 15px;
  color: ${DIM};
`;
const TabList = styled.div`
  display: flex;
  gap: 1.5rem;
`;
const Tab = styled.button`
  font-size: 15px;
  padding: 0 0 2px;
  border: 0;
  border-bottom: 1px solid ${(p) => (p.$active ? INK : "transparent")};
  background: none;
  cursor: pointer;
  color: ${(p) => (p.$active ? INK : DIM)};
  &:hover {
    color: ${INK};
  }
  &:focus-visible {
    outline: 2px solid ${WARM};
    outline-offset: 3px;
  }
`;
const BoardCanvas = styled.div`
  display: grid;
  grid-template-columns: repeat(${(p) => p.$count}, 1fr);
  align-items: start;
  gap: 3rem;
  max-width: ${(p) => (p.$count <= 3 ? "900px" : "none")};
  margin: 0 auto;
  &[hidden] {
    display: none;
  }
  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
    max-width: 300px;
  }
`;
const BoardCell = styled.div`
  position: relative;
`;
/* The flow arrow sits in the gutter between frames, so it goes when they stack. */
const Flow = styled.span`
  position: absolute;
  left: -2rem;
  top: 46%;
  width: 1rem;
  text-align: center;
  color: ${DIM};
  font-size: 15px;
  @media (max-width: 700px) {
    display: none;
  }
`;
const BoardFrame = styled.div`
  display: flex;
  flex-direction: column;
`;
/* Name and note come after the image, as a wall label would. */
const FrameName = styled.span`
  order: 2;
  margin-top: 0.9rem;
  font-size: 14px;
  font-weight: 600;
  color: ${INK};
`;
const FrameBody = styled.div`
  order: 1;
  ${frame}
  background: #fffefa;
  img {
    outline: 0;
  }
`;
const FrameNote = styled.span`
  order: 3;
  font-size: 14px;
  color: ${DIM};
  line-height: 1.5;
`;
