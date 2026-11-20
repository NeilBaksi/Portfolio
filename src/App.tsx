import { lazy, Suspense, useEffect, useState } from "react";
import "./App.css";

import MainContainer from "./components/MainContainer";
import { LoadingProvider } from "./context/LoadingProvider";

const CharacterModel = lazy(() => import("./components/Character"));

const App = () => {
  // The 3D character is WebGL-only, so it is left out of the pre-rendered
  // HTML and mounted right after load (it was already lazy-loaded before).
  const [clientReady, setClientReady] = useState(false);
  useEffect(() => setClientReady(true), []);

  return (
    <>
      <LoadingProvider>
        <MainContainer>
          {clientReady && (
            <Suspense>
              <CharacterModel />
            </Suspense>
          )}
        </MainContainer>
      </LoadingProvider>
    </>
  );
};

export default App;
