import Header from "./components/Header.jsx";  // Correct relative path
import Scores from "./components/Scores.jsx";
import Statistics from "./components/Statistics.jsx";


import { JAVA_RESULTS, PYTHON_RESULTS, HTML_RESULTS, ENGLISH_RESULTS } from "./data.js";

function App() {
  return (
    <>
      <Header batchName="PNC batch 2024" />

      <main className="scores-container">
        <Scores courseName="Java" courseResults={JAVA_RESULTS} />
        <Scores courseName="Python" courseResults={PYTHON_RESULTS} />
        <Scores courseName="HTML" courseResults={HTML_RESULTS} />
        <Scores courseName="English" courseResults={ENGLISH_RESULTS} />
      </main>

      <footer className="statistics-container">
        <Statistics courseResults={JAVA_RESULTS} />
        <Statistics courseResults={PYTHON_RESULTS} />
        <Statistics courseResults={HTML_RESULTS} />
        <Statistics courseResults={ENGLISH_RESULTS} />
      </footer>
    </>
  );
}

export default App;
