import AppButton from "./AppButton";
import PropTypes from "prop-types";
import ForumIcon from "@mui/icons-material/Forum";
import CallIcon from "@mui/icons-material/Call";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PermContactCalendarIcon from "@mui/icons-material/PermContactCalendar";
import HelpIcon from "@mui/icons-material/Help";
import SettingsIcon from "@mui/icons-material/Settings";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import AssignmentIcon from "@mui/icons-material/Assignment";
import Diversity1Icon from "@mui/icons-material/Diversity1";
//import EmailIcon from "@mui/icons-material/Email";
import "../styles/PhoneScreen.css";

const PhoneScreen = (props) => {
  const apps = [
    {
      name: "chat",
      icon: <ForumIcon style={{ fontSize: "clamp(2rem, 10vw, 3rem)" }} />,
      appear: 1,
    },
    {
      name: "call",
      icon: <CallIcon style={{ fontSize: "clamp(2rem, 10vw, 3rem)" }} />,
      appear: 1,
    },

    {
      name: "contacts",
      icon: (
        <PermContactCalendarIcon
          style={{ fontSize: "clamp(2rem, 10vw, 3rem)" }}
        />
      ),
      appear: 1,
    },
    {
      name: "calendar",
      icon: (
        <CalendarMonthIcon style={{ fontSize: "clamp(2rem, 10vw, 3rem)" }} />
      ),
      appear: 1,
    },

    {
      name: "help",
      icon: <HelpIcon style={{ fontSize: "clamp(2rem, 10vw, 3rem)" }} />,
      appear: 1,
    },
    {
      name: "news",
      icon: <NewspaperIcon style={{ fontSize: "clamp(2rem, 10vw, 3rem)" }} />,
      appear: 200, //5,
    },
    {
      name: "socialMedia",
      icon: <Diversity1Icon style={{ fontSize: "clamp(2rem, 10vw, 3rem)" }} />,
      appear: 502, //21,
    },
    {
      name: "petition",
      icon: <AssignmentIcon style={{ fontSize: "clamp(2rem, 10vw, 3rem)" }} />,
      appear: 2800, //13,
    },
    {
      name: "settings",
      icon: <SettingsIcon style={{ fontSize: "clamp(2rem, 10vw, 3rem)" }} />,
      appear: 5400, //19,
    },
  ];

  /*
   {
      name: "email",
      icon: <EmailIcon style={{ fontSize: "clamp(2rem, 10vw, 3rem)" }} />,
      appear: 20000, //26,
    },
  */

  return (
    <div className="phone-screen">
      {apps.map((app) => {
        if (app.appear <= props.state.state_id) {
          return (
            <AppButton
              key={app.name}
              name={app.name}
              icon={app.icon}
              hasNotification={
                props.state.focus_type
                  ? props.state.focus_type.includes(app.name)
                  : false
              } // Benachrichtigung anzeigen, wenn der Typ übereinstimmt
              onClick={props.openApp}
            />
          );
        }
      })}
    </div>
  );
};

PhoneScreen.propTypes = {
  state: PropTypes.object,
  openApp: PropTypes.func.isRequired,
};

export default PhoneScreen;
