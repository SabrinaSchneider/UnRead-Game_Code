import "../styles/Settings.css";
import PropTypes from "prop-types";
import { useState } from "react";

function Settings(props) {
  const [selectedOption, setSelectedOption] = useState(() => {
    const settings = props?.content?.settings;
    const length = Array.isArray(settings) ? settings.length : 0;
    return Array(length).fill(2);
  });
  const [sendStatus, setSendStatus] = useState(false);

  function getSetting(item, index) {
    switch (item.functionality) {
      case "decision":
        return (
          <div className="options">
            {item.options.map((option) => (
              <button
                className={
                  selectedOption && option.id === selectedOption[index]
                    ? "selected"
                    : ""
                }
                key={option.id}
                onClick={() => handleOptionChange(option.id, index)}
              >
                {option.text}
              </button>
            ))}
          </div>
        );
      default:
        return <div>Default</div>;
    }
  }

  // Handler zum Setzen der Option
  const handleOptionChange = (optionId, index) => {
    const newArray = [...selectedOption];
    newArray[index] = optionId;
    setSelectedOption(newArray);
  };

  // Entscheidung abschicken
  const handleSaveDecision = () => {
    const hasNoUndefined = selectedOption.every(
      (element) => element !== undefined
    );
    if (
      hasNoUndefined &&
      selectedOption.length === props.content.settings.length &&
      selectedOption !== null
    ) {
      setSendStatus(true);

      props.content.settings.map((item, index) => {
        const chosenOption = item.options.find(
          (element) => element.id === selectedOption[index]
        );

        props.onOptionSelect(
          chosenOption.id,
          null,
          true,
          chosenOption.decisionName
        );
      });

      props.onOptionSelect(null, props.content.nextState, false, null);

      setSelectedOption(null);
    }
  };

  if (props.content && !sendStatus) {
    return (
      <div className="settings-container">
        <div className="settings-header">Settings</div>
        <div className="settings-list">
          {props.content.settings.map((item, index) => (
            <div key={item.title} className="settings-item">
              <div className="settings-name">{item.title}</div>
              <div className="settings-explanation">{item.explanation}</div>
              {getSetting(item, index)}
            </div>
          ))}
        </div>
        {!sendStatus && (
          <button className="save-button" onClick={handleSaveDecision}>
            Save
          </button>
        )}
      </div>
    );
  } else {
    return (
      <div className="settings-container">
        <div className="settings-header">Settings</div>
      </div>
    );
  }
}

Settings.propTypes = {
  content: PropTypes.any,
  onOptionSelect: PropTypes.func,
};

export default Settings;
