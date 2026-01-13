import PropTypes from "prop-types";
import Chat from "../components/Chat";
import Call from "../components/Call";
import Contacts from "../components/Contacts";
import Calendar from "../components/Calendar";
import News from "../components/News";
import Help from "../components/Help";
import Settings from "../components/Settings";
import Petition from "../components/Petition";
import Email from "../components/Email";
import contacts from "../../public/contacts/contactList";
import SocialMedia from "../components/SocialMedia";

function LoadAppPage(props) {
  switch (props.openedApp) {
    case "chat":
      if (props.state.chat_content) {
        return (
          <Chat
            content={props.state.chat_content}
            oldChat={props.oldChat}
            priming={props.state.priming}
            primingCategory={props.primingCategory}
            onOptionSelect={props.onOptionSelect}
            contacts={contacts}
            onSaveTmpChat={props.onSaveTmpChat}
            onNewChatIndex={props.onNewChatIndex}
            currentChatData={props.currentChatData}
          />
        );
      } else {
        return <Chat oldChat={props.oldChat} contacts={contacts} />; 
      }
    case "call":
      if (props.state.call_content) {
        return (
          <Call
            callHistory={props.state.call_content}
            oldContent={props.oldContent}
          />
        );
      } else {
        return <Call oldContent={props.oldContent} />;
      }
    case "contacts":
      return <Contacts contacts={contacts} />;

    case "calendar":
      if (props.state.calendar_content) {
        return <Calendar date={props.state.calendar_content} />;
      } else {
        return <Calendar />;
      }

    case "help":
      return <Help stateId={props.state.id} />;

    case "settings":
      if (props.state.settings_content) {
        return (
          <Settings
            content={props.state.settings_content}
            onOptionSelect={props.onOptionSelect}
          />
        );
      } else {
        return <Settings />;
      }
    case "news":
      if (props.state.news_content) {
        return (
          <News
            content={props.state.news_content}
            priming={props.state.priming}
            primingCategory={props.primingCategory}
            oldContent={props.oldContent}
          />
        );
      } else {
        return <News oldContent={props.oldContent} />;
      }
    case "petition":
      if (props.state.petition_content) {
        return (
          <Petition
            content={props.state.petition_content}
            onOptionSelect={props.onOptionSelect}
            oldContent={props.oldContent}
            onSavePetitionChoice={props.onSavePetitionChoice}
            petitionInfo={props.petitionInfo}
          />
        );
      } else {
        return (
          <Petition
            oldContent={props.oldContent}
            petitionInfo={props.petitionInfo}
          />
        );
      }
    case "socialMedia":
      if (props.state.socialmedia_content) {
        return (
          <SocialMedia
            content={props.state.socialmedia_content}
            onOptionSelect={props.onOptionSelect}
            oldContent={props.oldContent.socialMedia}
            onLike={props.onLike}
            likes={props.likes}
          />
        );
      } else {
        return (
          <SocialMedia
            oldContent={props.oldContent.socialMedia}
            onLike={props.onLike}
            likes={props.likes}
          />
        );
      }
    case "email":
      if (props.state.email_content) {
        return (
          <Email
            content={props.state.email_content}
            onOptionSelect={props.onOptionSelect}
          />
        );
      } else {
        return <Email />;
      }
  }
}

LoadAppPage.propTypes = {
  state: PropTypes.object,
  oldContent: PropTypes.object,
  oldChat: PropTypes.object,
  primingCategory: PropTypes.any,
  openedApp: PropTypes.string,
  onOptionSelect: PropTypes.func,
  onSaveTmpChat: PropTypes.func,
  onNewChatIndex: PropTypes.func,
  currentChatData: PropTypes.any,
  onSavePetitionChoice: PropTypes.any,
  petitionInfo: PropTypes.any,
  onLike: PropTypes.func,
  likes: PropTypes.any,
};

export default LoadAppPage;
