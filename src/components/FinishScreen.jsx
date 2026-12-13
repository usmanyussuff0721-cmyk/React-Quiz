function FinishScreen({ points, maxPossiblePoints, highscore, dispatch }) {
  const percentage = (points / maxPossiblePoints) * 100;

  let emoji;
  if (percentage === 100) emoji = "🥳";
  else if (percentage >= 70 && percentage < 100) emoji = "😎";
  else if (percentage >= 60 && percentage < 70) emoji = "🙂";
  else if (percentage >= 50 && percentage < 60) emoji = "😐";
  else if (percentage >= 45 && percentage < 50) emoji = "😕";
  else if (percentage >= 1 && percentage < 45) emoji = "😟";
  else emoji = "😢";

  return (
    <>
      <p className="result">
        <span>{emoji}</span> You scored <strong>{points}</strong> out of
        <strong> {maxPossiblePoints}</strong> ({Math.ceil(percentage)}%) points.
      </p>
      <p className="highscore">(Highest Score: {highscore} points)</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart Quiz
      </button>
    </>
  );
}

export default FinishScreen;
