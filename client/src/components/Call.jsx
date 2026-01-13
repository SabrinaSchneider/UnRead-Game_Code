import "../styles/Call.css";
import PropTypes from "prop-types";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PhoneForwardedIcon from "@mui/icons-material/PhoneForwarded";
import PhoneMissedIcon from "@mui/icons-material/PhoneMissed";
import DialpadIcon from "@mui/icons-material/Dialpad";

function Call(props) {
  const callHistory = props.callHistory;

  return (
    <div className="call-container">
      {/* Header */}
      <div className="call-header">Call History</div>

      {/* Call List */}
      <ul className="call-list">
        {callHistory &&
          callHistory.length > 0 &&
          callHistory.map((call, index) => (
            <li key={index} className="call-item">
              {/* Left Side: Icon and Name */}
              <div className="call-left">
                <div className={`call-icon `}>
                  {call.type === "incoming" ? (
                    <PhoneForwardedIcon />
                  ) : (
                    <PhoneMissedIcon />
                  )}
                </div>
                <p className="call-name">{call.name}</p>
              </div>

              {/* Right Side: date and Info */}
              <div className="call-right">
                <p className="call-date">{call.date}</p>
                <span className="call-info">
                  <InfoOutlinedIcon />
                </span>
              </div>
            </li>
          ))}
        {props.oldContent &&
          props.oldContent.call &&
          props.oldContent.call.map((call, index) => (
            <li key={index} className="call-item">
              {/* Left Side: Icon and Name */}
              <div className="call-left">
                <div className={`call-icon `}>
                  {call.type === "incoming" ? (
                    <PhoneForwardedIcon />
                  ) : (
                    <PhoneMissedIcon />
                  )}
                </div>
                <p className="call-name">{call.name}</p>
              </div>

              {/* Right Side: date and Info */}
              <div className="call-right">
                <p className="call-date">{call.date}</p>
                <span className="call-info">
                  <InfoOutlinedIcon />
                </span>
              </div>
            </li>
          ))}
        {!props.oldContent && !callHistory && (
          <p className="no-calls">No new calls</p>
        )}
      </ul>

      {/* Expand Keypad Button */}
      <div className="expand-keypad-button">
        <div className="expand-keypad-icon">
          <DialpadIcon />
        </div>
      </div>
    </div>
  );
}

Call.propTypes = {
  oldContent: PropTypes.object,
  callHistory: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      type: PropTypes.oneOf(["incoming", "outgoing"]).isRequired,
    })
  ),
};

export default Call;
