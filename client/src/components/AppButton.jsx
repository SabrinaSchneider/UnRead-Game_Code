import PropTypes from "prop-types";
import "../styles/AppButton.css";

function AppButton(props) {
  return (
    <div className="app">
      <button name={props.name} className="appButton" onClick={props.onClick}>
        {props.icon}
        {props.hasNotification && ( // Anzeige des Benachrichtigungspunkts
          <div className="notification"></div>
        )}
      </button>
    </div>
  );
}

AppButton.propTypes = {
  name: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
  hasNotification: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default AppButton;
