import { useEffect, useState } from "react";

function TextArea({ text, setText }) {
  const fullText = "Start typing your message here...";
  const [placeholder, setPlaceholder] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setPlaceholder((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 50); // typing speed

      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <textarea
      className="textarea"
      placeholder={placeholder}
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );
}

export default TextArea;