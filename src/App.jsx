import React, { useState } from "react";
import Home from "./components/Home";

function App() {
  const [isAudioDisabled, setIsAudioDisabled] = useState(false);

  return (
    <Home
      isAudioDisabled={isAudioDisabled}
      setIsAudioDisabled={setIsAudioDisabled}
    />
  );
}

export default App;
