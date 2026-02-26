import "./App.css";
import { useState } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

function App() {
  const [isCopied, setIsCopied] = useState(false);

  const {
    transcript,
    browserSupportsSpeechRecognition,
    resetTranscript,
  } = useSpeechRecognition();

  if (!browserSupportsSpeechRecognition) {
    return <p>Browser does not support speech recognition.</p>;
  }

  const startListening = () => {
    SpeechRecognition.startListening({ continuous: true });
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
  };


  return (
    <div className="container">
      <h2>Speech to Text Converter</h2>

      <p>
        A React hook that converts speech from the microphone to text.
      </p>

      <div className="main-content">
        {transcript || "Start speaking..."}
      </div>

      <div className="btn-style">
      
        <button onClick={startListening}>Start Listening</button>
        <button onClick={stopListening}>Stop Listening</button>
        <button onClick={resetTranscript}>Clear</button>
        <button>submit</button>
      </div>
    </div>
  );
}

export default App;
