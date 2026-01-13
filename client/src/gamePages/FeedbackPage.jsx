import PropTypes from "prop-types";
import "../styles/FeedbackPage.css";

const FeedbackPage = ({ userId }) => {
  const surveyLink = `Link_Feedback=${userId}`;

  return (
    <div className="feedback-container">
      <div className="feedback-screen">
        <h1 className="feedback-headline">
          Thank you again for your time and contribution.
        </h1>
        <a
          className="feedback-button"
          href={surveyLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Go to Feedback Survey
        </a>
      </div>
    </div>
  );
};

FeedbackPage.propTypes = {
  userId: PropTypes.string.isRequired,
};

export default FeedbackPage;
