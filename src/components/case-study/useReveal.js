/* Shared by every case-study page. The gallery design has no scroll-reveal
   animation: work is hung, not flown in. The hook keeps the one job that still
   matters, starting each study at the top of the page. */

import { useEffect } from "react";

export const useReveal = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
};
