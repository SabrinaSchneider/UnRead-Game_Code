import "../styles/Email.css";
import PropTypes from "prop-types";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import EmailIcon from "@mui/icons-material/Email";
import SendIcon from "@mui/icons-material/Send";
import CloseIcon from "@mui/icons-material/Close";
import MinimizeIcon from "@mui/icons-material/Minimize";
import OpenInFullIcon from "@mui/icons-material/OpenInFull";

function Email(props) {
  const [selectedOption, setSelectedOption] = useState(null);

  const handleOptionChange = (option) => {
    props.onOptionSelect(
      option.id,
      option.nextState,
      true,
      option.decisionName
    );
    setSelectedOption(option.text);
  };

  if (props.content) {
    return (
      <div className="email-container">
        <div className="email-header">
          <div className="email-name-header">
            <EmailIcon />
            <div className="email-name">BEmail</div>
          </div>
        </div>
        <div className="email-list">
          {props.content && selectedOption !== "delete" && (
            <div className="email-item">
              {selectedOption === null && (
                <div className="email-newMessage">
                  new Message
                  <span className="email-closingBar">
                    <MinimizeIcon style={{ fontSize: "1rem" }} />
                    <OpenInFullIcon style={{ fontSize: "1rem" }} />
                    <CloseIcon style={{ fontSize: "1rem" }} />
                  </span>
                </div>
              )}

              <div className="email-receiver">To : {props.content.to}</div>
              <div className="email-subject">
                Subject : {props.content.subject}
              </div>
              <div className="email-start">{props.content.start}</div>
              <div className="email-text">{props.content.text}</div>
              <div className="email-end">{props.content.end}</div>
              {selectedOption === null && (
                <div className="email options">
                  {props.content.options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleOptionChange(option)}
                    >
                      {option.text === "send" && <SendIcon />}
                      {option.text === "send" && <div>Send</div>}
                      {option.text === "delete" && <DeleteIcon />}
                      {option.text === "delete" && <div>Delete</div>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          {selectedOption !== null && selectedOption === "send" && (
            <div className="email-item">
              <div className="email-receiver">
                From : {props.content.answerFrom}
              </div>
              <div className="email-subject">
                Subject : {props.content.answerSubject}
              </div>
              <div className="email-start">{props.content.answerStart}</div>
              <div className="email-text">{props.content.answerText}</div>
              <div className="email-end">{props.content.answerEnd}</div>
            </div>
          )}
          {selectedOption !== null && selectedOption === "delete" && (
            <div className="deleteStatus">Draft deleted</div>
          )}
        </div>
      </div>
    );
  } else {
    return (
      <div className="email-container">
        <div className="email-header">
          <div className="email-header">
            <EmailIcon />
            <div className="email-name">BMail</div>
          </div>
        </div>
      </div>
    );
  }
}

Email.propTypes = {
  content: PropTypes.any,
  onOptionSelect: PropTypes.func,
};

export default Email;
