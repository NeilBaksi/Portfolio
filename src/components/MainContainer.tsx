import { lazy, PropsWithChildren, Suspense, useEffect, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import ProductManagement from "./ProductManagement";
import Projects from "./Projects";
import setSplitText from "./utils/splitText";

const TechStack = lazy(() => import("./TechStack"));

const MainContainer = ({ children }: PropsWithChildren) => {
  // No `window` while pre-rendering at build time: the saved HTML is the
  // desktop layout. main.tsx only hydrates that HTML on desktop widths, so
  // the first client render always agrees with it.
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    typeof window === "undefined" ? true : window.innerWidth > 1024
  );
  // TechStack is a WebGL canvas, so it is mounted after load, not pre-rendered.
  const [clientReady, setClientReady] = useState(false);
  useEffect(() => setClientReady(true), []);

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
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Work />
            <ProductManagement />
            <Projects />
            {isDesktopView && clientReady && (
              <Suspense fallback={<div>Loading....</div>}>
                <TechStack />
              </Suspense>
            )}
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
