import { lazy, PropsWithChildren, Suspense, useEffect, useRef, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import setSplitText from "./utils/splitText";
import { initialFX } from "./utils/initialFX";

const TechStack = lazy(() => import("./TechStack"));

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );
  const [shouldLoadTechStack, setShouldLoadTechStack] = useState(false);
  const techStackAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    initialFX();
  }, []);

  useEffect(() => {
    if (!isDesktopView || shouldLoadTechStack) return;
    const anchor = techStackAnchorRef.current;
    if (!anchor) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadTechStack(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" }
    );

    observer.observe(anchor);
    return () => observer.disconnect();
  }, [isDesktopView, shouldLoadTechStack]);

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, [isDesktopView]);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <Landing>{!isDesktopView && children}</Landing>
      <About />
      <WhatIDo />
      <Career />
      <Work />
      {isDesktopView && (
        <div ref={techStackAnchorRef} style={{ minHeight: "100vh" }}>
          {shouldLoadTechStack && (
            <Suspense fallback={<div className="techstack"><h2>My Techstack</h2></div>}>
              <TechStack />
            </Suspense>
          )}
        </div>
      )}
      <Contact />
    </div>
  );
};

export default MainContainer;
