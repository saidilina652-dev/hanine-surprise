import { useState } from "react";
import Intro from "./components/Intro";
import Sky from "./components/Sky";
import Envelope from "./components/Envelope";
import Letter from "./components/Letter";
import Gallery from "./components/Gallery";
import Ending from "./components/Ending";
import VideoSection from "./components/VideoSection";
function App() {

  const [page, setPage] = useState(1);

  return (
    <>
      {page === 1 && (
        <Intro onStart={() => setPage(2)} />
      )}

      {page === 2 && (
        <Sky onNext={() => setPage(3)} />
      )}
      {page === 3 && (
    <Envelope
        onOpen={() => setPage(4)}
    />
)}
{page === 4 && (
    <Letter
        onNext={() => setPage(5)}
    />
)}
{page === 5 && (
    <Gallery onNext={() => setPage(6)} />
)}
{page === 6 && (
    <VideoSection
        onFinish={() => setPage(7)}
    />
)}

{page === 6 && (
    <VideoSection
        onFinish={() => setPage(7)}
    />
)}
{page === 7 && <Ending />}
    </>
  );
}

export default App;