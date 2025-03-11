function Statistics({ courseResults }) {
    if (!courseResults.length) return null;
  
    const scores = courseResults.map(student => student.score);
    const average = (scores.reduce((acc, score) => acc + score, 0) / scores.length).toFixed(2);
    const min = Math.min(...scores);
    const max = Math.max(...scores);
  
    return (
      <div className="statistics">
        <p>Average Score: {average}</p>
        <p>Min Score: {min}</p>
        <p>Max Score: {max}</p>
      </div>
    );
  }
  
  export default Statistics;
  