function Stats({ text, limit }) {
  const charCount = text.length;
  const wordCount =
    text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const remaining = limit - charCount;

  return (
    <div className="stats">
      <p>Characters: {charCount}</p>
      <p>Words: {wordCount}</p>
      <p className={remaining < 0 ? "danger" : "safe"}>
        Remaining: {remaining}
      </p>
      
    </div>
  );
}

export default Stats;