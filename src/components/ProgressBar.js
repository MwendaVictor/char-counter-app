function ProgressBar({ text, limit }) {
  const percentage = Math.min((text.length / limit) * 100, 100);

  return (
    <div className="progress-container">
      <div
        className={`progress-bar ${
          text.length > limit ? "over-limit" : ""
        }`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
}

export default ProgressBar;