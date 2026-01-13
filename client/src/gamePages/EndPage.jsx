import DebriefingPage from "./DebriefingPage";
import UserDataScreen from "./UserDataScreen";
import FeedbackPage from "./FeedbackPage"; // Import hinzufügen

import PropTypes from "prop-types";
import { useState, useRef } from "react";

import { submitDecisions } from "../utils/submitDecisions";
import { submitUser } from "../utils/submitUser";
import { getUniqueUserId } from "../utils/getUserId";

const EndPage = (props) => {
  const [collectedUserData, setCollectedUserData] = useState(false); //false
  const [showFeedbackPage, setShowFeedbackPage] = useState(false);
  const [userId, setUserId] = useState(null);

  const userIdRef = useRef(null); // ← bleibt bei allen Renders gleich

  async function saveUserData(userData) {
    await saveData(userData);
  }

  async function saveData(userData) {
    if (!collectedUserData && !userIdRef.current) {
      const userId = await getUniqueUserId();

      userIdRef.current = userId;

      setUserId(userId);

      const id = userIdRef.current;

      if (userId) {
        await submitUser(userData, id, props.playTime);
        await submitDecisions(props.decisions, id);
        setCollectedUserData(true);
      }
    }
  }

  function onContinue() {
    setShowFeedbackPage(true);
  }

  if (!collectedUserData) {
    return (
      <UserDataScreen
        saveUserData={saveUserData}
        primingCategory={props.primingCategory}
      />
    );
  }
  if (showFeedbackPage && userIdRef.current) {
    return <FeedbackPage userId={userIdRef.current} />;
  } else {
    return (
      <DebriefingPage
        primingCategory={props.primingCategory}
        onContinue={onContinue}
      />
    );
  }
};

EndPage.propTypes = {
  decisions: PropTypes.any,
  primingCategory: PropTypes.any.isRequired,
  playTime: PropTypes.number,
};
export default EndPage;
