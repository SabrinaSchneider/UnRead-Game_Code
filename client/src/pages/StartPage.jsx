import { useNavigate } from "react-router-dom";
import "../styles/StartPage.css";

function StartPage() {
  const navigate = useNavigate();

  const handleStartGame = () => {
    navigate("/game");
  };

  return (
    <div className="app-container">
      <h1>Welcome!</h1>
      <div className="start-text">
        <p>
          I'm a computer science student at the University of Bonn and as part
          of my master's thesis, I was challenged to create this interactive
          game.
        </p>
        <p>
          The goal? To explore how people make choices in different scenarios.
          Your gameplay will help me gather insights for my master's thesis.
        </p>
        <p>
          As you play, you'll be given a virtual phone to explore. You're
          stepping into the shoes of the phone's owner, facing decisions that
          come your way. Just follow your instincts and play as you naturally
          would. No need to overthink it.
        </p>
        <p>
          The Home button will always take you back to the home screen. If you
          need help, you'll find an app with a question mark that can explain
          everything in detail. Please do not reload the page during the game,
          as this will reset your progress.
        </p>
        <p>Ready to jump in? Enjoy discovering what your phone has in store!</p>
      </div>

      <button className="start-button" onClick={handleStartGame}>
        Start the Game
      </button>
    </div>
  );
}

export default StartPage;
