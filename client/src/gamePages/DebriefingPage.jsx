import "../styles/DebriefingPage.css";
import PropTypes from "prop-types";

const DebriefingPage = (props) => {
  function CategoryText() {
    switch (props.primingCategory) {
      case "A":
        return (
          <p className="debriefing-category">
            You were in favor of surveillance, and the content was designed to
            reinforce this view.
          </p>
        );
      case "B":
        return (
          <p className="debriefing-category">
            You were in favor of surveillance, and the content aimed to
            challenge your stance.
          </p>
        );
      case "C":
        return (
          <p className="debriefing-category">
            You were against surveillance, and the content was intended to
            reinforce this view.
          </p>
        );
      case "D":
        return (
          <p className="debriefing-category">
            You were against surveillance, and the content aimed to challenge
            your stance.
          </p>
        );
      default:
        return <p> No Category</p>;
    }
  }

  return (
    <div className="debriefing-container">
      <div className="debriefing-screen">
        <h1 className="debriefing-headline">
          Thank you for participating in this study.
        </h1>
        <p className="debriefing-text">
          This interactive experience was part of a research project designed to
          investigate public attitudes toward surveillance, privacy, and
          security. Throughout the game, you were unknowingly placed into one of
          four experimental categories. These categories were structured based
          on your initial tendency to support or oppose surveillance and the aim
          was either to reinforce or to challenge your existing opinion:
        </p>
        <CategoryText />
        <p className="debriefing-text">
          The goal of this design was to explore how subtle cues can influence
          your perception about surveillance, particularly in relation to
          different types of crimes and threats. We also aimed to understand how
          opinions might shift when users are exposed to different forms of
          information and how much social context can affect personal beliefs.
        </p>
        <p className="debriefing-text">
          We acknowledge the importance of transparency in research. While the
          full purpose of the study could not be revealed beforehand to avoid
          influencing your decisions, we hope this debriefing has clarified the
          intent and methodology behind the experience.
        </p>
        <p className="debriefing-text">
          All data collected during this study, including your choices,
          demographic information, and time spent, will remain strictly
          anonymous and will only be used for academic research purposes. We don
          not save any personally identifying information.
        </p>
        <button className="continue-button" onClick={props.onContinue}>Continue</button>
      </div>
    </div>
  );
};

export default DebriefingPage;

DebriefingPage.propTypes = {
  primingCategory: PropTypes.any.isRequired,
   onContinue: PropTypes.func.isRequired,
};
