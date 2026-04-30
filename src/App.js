import { useState } from "react";
import TextArea from "./components/TextArea";
import Stats from "./components/Stats";
import ProgressBar from "./components/ProgressBar";

function App() {
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const limit = 200;

  const handleTyping = (value) => {
    setText(value);
    setIsTyping(true);

    setTimeout(() => setIsTyping(false), 500);
  };

  return (
    <div className="container">
      <h1>Live Character Counter</h1>

      <TextArea text={text} setText={handleTyping} />

      <ProgressBar text={text} limit={limit} />

      <Stats text={text} limit={limit} />

      <div className={`typing-indicator ${isTyping ? "active" : ""}`}>
        Typing...
      </div>
    </div>
  );
}

export default App;