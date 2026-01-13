import PropTypes from "prop-types";
import "../styles/ChatList.css";

const ChatList = (props) => {
  const chatNames = Object.keys(props.oldChat || {});
  const filteredChatNames = chatNames.filter(
    (name) => name !== props.currentChat?.chatName
  );

  function getChatContact() {
    const contact = props.contacts.find(
      (c) => c.name === props.currentChat?.chatName
    );
    return contact ? contact : null;
  }

  let mainContact = getChatContact();

  return (
    <div className="chat-list-container">
      <h2 className="chat-list-header">Chats</h2>
      <div className="chat-list-list">
        {props.currentChat && (
          <div
            className="chat-list-entry active"
            onClick={() => props.onSelectChat(props.currentChat.chatName)}
          >
            <div className="contact-left">
              {
                <div className="contact-icon">
                  {mainContact?.img ? (
                    <img src={mainContact.img} className="" />
                  ) : (
                    <div className="chat-list-avatar-placeholder"></div>
                  )}
                </div>
              }
              <span className="chat-list-contact-name">
                {props.currentChat?.chatName}
              </span>
            </div>
          </div>
        )}

        {filteredChatNames.map((name) => {
          let contact = props.contacts.find((c) => c.name === name);

          return (
            <div
              key={name}
              className="chat-list-entry"
              onClick={() => props.onSelectChat(name)}
            >
              {!contact ? (
                <div className="chat-list-personal">
                  <div className="chat-list-avatar-placeholder" />
                  <span>{name}</span>
                </div>
              ) : (
                <div className="chat-list-personal">
                  <img
                    src={contact.img}
                    alt={name}
                    className="chat-list-avatar"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  <span>{name}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

ChatList.propTypes = {
  currentChat: PropTypes.any,
  oldChat: PropTypes.any,
  onSelectChat: PropTypes.any,
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      img: PropTypes.string,
    })
  ),
};

export default ChatList;
