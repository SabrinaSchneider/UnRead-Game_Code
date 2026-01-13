import "../styles/Petition.css";
import PropTypes from "prop-types";
import DeleteIcon from "@mui/icons-material/Delete";
import CreateIcon from "@mui/icons-material/Create";
import { useState } from "react";

function Petition(props) {
  const [selectedOption, setSelectedOption] = useState(null);
  // Handler zum Setzen der Option
  const handleOptionChange = (option) => {
    props.onOptionSelect(
      option.id,
      option.nextState,
      true,
      option.decisionName
    );
    props.onSavePetitionChoice(option.id);
    setSelectedOption(option.text);
  };

  if (props.content || props.oldContent.petition) {
    return (
      <div className="petition-container">
        <div className="petition-header">Petition</div>
        <div className="petition-list">
          {props.content &&
            props.content.map((item) => (
              <div key={item.title} className="petition-item">
                <div className="petition-name">{item.title}</div>
                <div className="petition-explanation">{item.explanation}</div>
                {selectedOption === null && (
                  <div className="petition options">
                    {item.options.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleOptionChange(option)}
                      >
                        {option.text === "sign" && <CreateIcon />}
                        {option.text === "delete" && <DeleteIcon />}
                      </button>
                    ))}
                  </div>
                )}
                {selectedOption !== null && selectedOption === "sign" && (
                  <div className="signStatus">Signed</div>
                )}
                {selectedOption !== null && selectedOption === "delete" && (
                  <div className="deleteStatus">Deleted</div>
                )}
              </div>
            ))}

          {props.oldContent &&
            props.oldContent.petition &&
            props.oldContent.petition.map((item, index) => (
              <div key={index} className="petition-item">
                <div className="petition-name">{item.title}</div>
                <div className="petition-explanation">{item.explanation}</div>
                {props.petitionInfo?.length !== 0 &&
                  props.petitionInfo[
                    props.oldContent?.petition?.length - 1 - index
                  ] === 1 && <div className="signStatus">Signed</div>}
                {props.petitionInfo?.length !== 0 &&
                  props.petitionInfo[
                    props.oldContent?.petition?.length - 1 - index
                  ] === 2 && <div className="deleteStatus">Deleted</div>}
              </div>
            ))}
        </div>
        <div />
      </div>
    );
  } else {
    return (
      <div className="petition-container">
        <div className="petition-header">Petition</div>
      </div>
    );
  }
}

Petition.propTypes = {
  content: PropTypes.any,
  onOptionSelect: PropTypes.func,
  oldContent: PropTypes.object,
  onSavePetitionChoice: PropTypes.any,
  petitionInfo: PropTypes.any,
};

export default Petition;
