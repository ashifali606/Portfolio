import React, { useState } from "react";
import IntroSequence from "./components/IntroSequence";

function App() {
  const [isAudioDisabled, setIsAudioDisabled] = useState(false);

  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden">
      <IntroSequence
        isAudioDisabled={isAudioDisabled}
        setIsAudioDisabled={setIsAudioDisabled}
      />
    </div>
  );
}

export default App;
