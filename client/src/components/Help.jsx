import "../styles/Help.css";
import HelpIcon from "@mui/icons-material/Help";
import ForumIcon from "@mui/icons-material/Forum";
import CallIcon from "@mui/icons-material/Call";
import PermContactCalendarIcon from "@mui/icons-material/PermContactCalendar";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import SettingsIcon from "@mui/icons-material/Settings";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import AssignmentIcon from "@mui/icons-material/Assignment";
import Diversity1Icon from "@mui/icons-material/Diversity1";
import PropTypes from "prop-types";
import EmailIcon from "@mui/icons-material/Email";

function Help(props) {
  return (
    <div className="help-container">
      <div className="help-header">Help</div>
      <div className="help-explainApp">
        <div className="help-icon">
          <HelpIcon />
        </div>
        <div className=" help-explanation">
          This is the Help app, which you can always access via the icon on the
          left on your smartphone screen. It will explain the game to you in
          detail below. At the bottom you will find information on every single
          app that appears in the game.
        </div>
      </div>
      <div className="help-explainApp">
        <div className="help-icon"></div>
        <div className=" help-explanation">
          The game works as follows: This is now your smart phone, through the
          various apps, you can interact with it. The red notification icons
          (circles) show you which apps are currently relevant for progressing
          the story. You can make decisions during the game. You have one or
          more buttons to choose from, which you have to click. You can return
          to the home screen at any time using the home button. Please note that
          your interaction in the respective app is complete.
        </div>
      </div>
      <div className="help-explainApp">
        <div className="help-icon">Call</div>
        <div className=" help-explanation">
          When you receive a call, you must accept it by pressing accept. When
          callin. When the call is over, you can return to the home screen by
          pressing the home button.
        </div>
      </div>

      <div className="help-explainApp">
        <div className="help-icon">
          <ForumIcon />
        </div>
        <div className=" help-explanation">
          The icon on the left shows the chat app. Here you can have
          conversations with your contacts. The messages can be a little longer,
          so you can usually scroll here. At the bottom of the screen under the
          black line you can select your answers. Sometimes you can only send a
          specific message and sometimes you can choose between more options. If
          you do not have the option to send a message and no new messages
          appear, the conversation is over for the moment and you can return to
          the home screen via the home button.
        </div>
      </div>
      <div className="help-explainApp">
        <div className="help-icon">
          <CallIcon />
        </div>
        <div className=" help-explanation">
          The icon on the left shows the Call History app. Here you can keep
          track of your previous calls.
        </div>
      </div>
      <div className="help-explainApp">
        <div className="help-icon">
          <PermContactCalendarIcon />
        </div>
        <div className=" help-explanation">
          The icon on the left shows the Contacts app. Here you can keep track
          of your contacts as you can see their profile pictures.
        </div>
      </div>
      <div className="help-explainApp">
        <div className="help-icon">
          <CalendarMonthIcon />
        </div>
        <div className=" help-explanation">
          The icon on the left shows the Calendar app. Here you have a monthly
          overview. Important dates are marked with an emoji.
        </div>
      </div>
      {props.stateId >= 19 && (
        <div className="help-explainApp">
          <div className="help-icon">
            <SettingsIcon />
          </div>
          <div className=" help-explanation">
            The icon on the left shows the Settings app. You can set properties
            here if the story requires it. There are two buttons for each
            setting. At the end, you should save your settings with the save
            button. Then you can use the home button to return to the home
            screen.
          </div>
        </div>
      )}
      {props.stateId >= 5 && (
        <div className="help-explainApp">
          <div className="help-icon">
            <NewspaperIcon />
          </div>
          <div className=" help-explanation">
            The icon on the left shows the News app. Here you can read the
            latest headlines in the newspaper and once you have finished
            reading, you can return to the home screen by pressing the home
            button.
          </div>
        </div>
      )}
      {props.stateId >= 13 && (
        <div className="help-explainApp">
          <div className="help-icon">
            <AssignmentIcon />
          </div>

          <div className=" help-explanation">
            The icon on the left shows the Petition app. If the story requires
            it, you can sign petitions here that you agree with or delete
            petitions that you do not want to sign. You can then use the home
            button to return to the home screen.
          </div>
        </div>
      )}
      {props.stateId >= 21 && (
        <div className="help-explainApp">
          <div className="help-icon">
            <Diversity1Icon />
          </div>
          <div className=" help-explanation">
            The icon on the left shows the socialMedia app called Y. If the
            story requires it, you can decide if you want to post something on
            it. Here, you can also like posts.
          </div>
        </div>
      )}
      {/** props.stateId >= 26 && (
        <div className="help-explainApp">
          <div className="help-icon">
            <EmailIcon />
          </div>
          <div className=" help-explanation">
            The icon on the left shows the Email app called Bemail. If the story
            requires it, you can decide if you want to send a certain email or
            not.
          </div>
        </div>
      )*/}
    </div>
  );
}

Help.propTypes = {
  stateId: PropTypes.any,
};

export default Help;
