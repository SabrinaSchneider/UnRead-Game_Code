import { useEffect } from "react";
import { useState, useRef } from "react";
import PropTypes from "prop-types"; 
import ChatList from "./ChatList";
import "../styles/Chat.css"; 

import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function Chat(props) {
  const [allMessages, setAllMessages] = useState([]); // alle Nachrichten
  const [prevMessages, setPrevMessages] = useState([]); // bisherigen Nachrichten
  const [currentIndex, setCurrentIndex] = useState(0); // aktueller Nachrichtenindex
  const [currentChatName, setCurrentChatName] = useState(null);

  const [isTyping, setIsTyping] = useState(false); // für Typing Animation

  const messagesEndRef = useRef(null); // Referenz für das letzte Nachrichten-Element
  const lastOptionIdRef = useRef(props.currentChatData?.choiceId || null);

  const initIndexRef = useRef(props.currentChatData?.index || 0); 

  //Priming
  const chatContent = getChatContent();
  const chatType = chatContent?.type ? chatContent.type : null;

  const onSelectChat = (chatName) => {
    setCurrentChatName(chatName);
  };

  const handleBack = () => {
    setCurrentChatName(null);
  };

  function getChatContent() {
    if (props.priming) {
      switch (props.primingCategory) {
        case "A":
          return props.content.chatA;
        case "B":
          return props.content.chatB;
        case "C":
          return props.content.chatC;
        case "D":
          return props.content.chatD;
      }
    } else {
      return props.content?.chat ? props.content.chat : null;
    }
  }

  function getChatContact() {
    const contact = props.contacts.find((c) => c.name === currentChatName);
    return contact ? contact : null;
  }

  function calcDelay(textLength) {
    return Math.min(Math.max(textLength * 120, 1500), 2000); //6000);
  }

  // Initialisierung
  useEffect(() => {
    if (
      chatContent?.messages &&
      currentChatName === chatContent.chatName &&
      prevMessages.length === 0 // nicht erneut initialisieren
    ) {
      setAllMessages(chatContent.messages);

      const messages = chatContent.messages;

      const showNextInitial = () => {
        const index = initIndexRef.current;
        const msg = messages[index];

        if (index < messages.length && msg.type === "conversation") {
          setIsTyping(true);
          const delay = calcDelay(msg.text.length);

          initIndexRef.current += 1;
          setTimeout(() => {
            setPrevMessages((prev) => [...prev, msg]);
            setIsTyping(false);
            setCurrentIndex(initIndexRef.current);
          }, delay);
        } else if (index < messages.length && msg.type === "answer") {
          const match = msg.options.find((opt) => {
            return opt.id === lastOptionIdRef.current.current;
          });

          if (match) {
            setIsTyping(true);
            const delay = calcDelay(match.text.length);

            initIndexRef.current += 1;
            setTimeout(() => {
              setPrevMessages((prev) => [
                ...prev,
                { text: match.text, sender: match.sender },
              ]);
              setIsTyping(false);
              setCurrentIndex(initIndexRef.current);
            }, delay);
          } else {
            setCurrentIndex(initIndexRef.current);
          }
        } else {
          // Stopp bei anderen Typen oder Ende
          setCurrentIndex(initIndexRef.current);
        }
      };
      showNextInitial();
    }
  }, [chatContent, currentChatName]);

  // Scrollen zu messagesEndRef
  useEffect(() => {
    if (messagesEndRef.current) {
      const timer = setTimeout(() => {
        messagesEndRef.current.scrollIntoView({
          behavior: "smooth",
          block: "end",
        });
      }, 100); // 100ms Delay, anpassbar
      return () => clearTimeout(timer); // Cleanup bei Re-Renders
    }
  }, [prevMessages]);

  // Scrollt auch beim Laden alter Nachrichten nach unten
  useEffect(() => {
    if (
      currentChatName &&
      props.oldChat?.[currentChatName] &&
      messagesEndRef.current
    ) {
      const timer = setTimeout(() => {
        messagesEndRef.current.scrollIntoView({
          behavior: "smooth",
          block: "end",
        });
      }, 100); // kleiner Delay, damit DOM gerendert ist
      return () => clearTimeout(timer);
    }
  }, [currentChatName]);

  // Handler zum Setzen der Option
  function handleOption(option, isDecision = false) {
    if (isDecision) {
      const nextState = option.nextState || null;
      const save = option.save !== null ? option.save : true;

      props.onOptionSelect(option.id, nextState, save, option.decisionName);
    }
    lastOptionIdRef.current = option?.id ?? null;
    proceedToNextMessage(option?.id);
  }

  const proceedToNextMessage = (selectedOptionId = null) => {
    setPrevMessages((prevMessages) => {
      const updatedMessages = [...prevMessages];
      const msg = allMessages[currentIndex];
      var index = currentIndex;

      const pushUserResponse = (msg) => {
        const selected = msg.options.find((opt) => opt.id === selectedOptionId);
        if (selected) {
          updatedMessages.push({ text: selected.text, sender: "User" });
        }
      };

      if (msg) {
        if (msg.type === "decision" || msg.type === "choice") {
          pushUserResponse(msg);
          index++;
        } else if (msg.type === "singleAnswer") {
          updatedMessages.push({ text: msg.text, sender: msg.sender });
          index++;
        } else if (msg.type === "answer") {
          const match = msg.options.find(
            (opt) => opt.id === lastOptionIdRef.current
          );
          if (match) {
            updatedMessages.push({ text: match.text, sender: match.sender });
            index++;
          } else {
            index++; // keine passende Antwort -> überspringen
          }
        } else if (msg.type === "conversation") {
          // Wir fügen nur eine Nachricht auf einmal hinzu
          updatedMessages.push(msg);
          index++;
        }
      }

      setCurrentIndex(index);
      return updatedMessages;
    });
  };

  useEffect(() => {
    if (chatContent?.chatName) {
      props.onSaveTmpChat(
        chatContent.chatName,
        prevMessages.slice(0, currentIndex + 1)
      );
      props.onNewChatIndex(currentIndex, lastOptionIdRef, false);
    }
  }, [prevMessages]);

  useEffect(() => {
    if (!chatContent || allMessages.length === 0) {
      return;
    }

    if (currentIndex >= allMessages.length && allMessages.length !== 0) {
      props.onSaveTmpChat(
        chatContent.chatName,
        prevMessages.slice(0, currentIndex + 1)
      );
      props.onNewChatIndex(0, null, true);
      return;
    }

    const msg = allMessages[currentIndex];
    if (msg.type === "conversation") {
      setIsTyping(true);
      const delay = calcDelay(msg.text.length);

      const timer = setTimeout(() => {
        setIsTyping(false);
        proceedToNextMessage();
      }, delay);

      return () => clearTimeout(timer);
    }

    if (msg.type === "answer") {
      const matchedOption = msg.options.find(
        (opt) => opt.id === lastOptionIdRef.current
      );

      if (matchedOption) {
        setIsTyping(true);
        const delay = calcDelay(matchedOption.text.length);

        const timer = setTimeout(() => {
          setIsTyping(false);
          proceedToNextMessage();
        }, delay);

        return () => clearTimeout(timer);
      } else {
        // keine passende Antwort, direkt weitermachen
        proceedToNextMessage();
      }
    }
  }, [currentIndex]);

  function showChatHeader() {
    const contact = getChatContact();
    return (
      <div className="chat-header">
        <button className="chat-back-button" onClick={handleBack}>
          <ArrowBackIcon
            style={{
              color: "#003049",
              fontSize: "2rem",
              fontWeight: "bold",
              cursor: "pointer",
              "&:hover": {
                transform: "scale(1.3)",
              },
            }}
          />
        </button>

        <div className="chat-header-title">
          {contact?.img && (
            <div className="chat-contact">
              <div className="contact-icon">
                <img
                  src={contact.img}
                  alt={contact.name}
                  className="chat-icon"
                />
              </div>
              <p className="chat-name">{contact.name}</p>
            </div>
          )}
          {!contact && (
            <div className="chat-contact">
              <p className="group-chat-name">{currentChatName}</p>
            </div>
          )}
        </div>
      </div>
    );
  }
  function showOldMessages() {
    const oldMessages = props.oldChat[currentChatName];

    return (
      <div>
        {oldMessages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === "User" ? "User" : "NotUser"}`}
          >
            {msg.sender !== "User" && chatType === "group" && (
              <div className="nameSender">{msg.sender}</div>
            )}

            <span>{msg.text}</span>
          </div>
        ))}
        {currentChatName === chatContent?.chatName &&
          oldMessages?.length > 0 && (
            <div className="chat-deviderNewMessages"> New Messages</div>
          )}
      </div>
    );
  }

  function showPrevChatMessages() {
    return (
      <div className="messages">
        {props.oldChat && props.oldChat[currentChatName] && showOldMessages()}

        {currentChatName === chatContent?.chatName &&
          prevMessages.map((msg, index) => (
            <div
              key={index}
              className={`message ${
                msg.sender === "User" ? "User" : "NotUser"
              }`}
            >
              {msg.sender !== "User" && chatType === "group" && (
                <div className="nameSender">{msg.sender}</div>
              )}

              <span>{msg.text}</span>
            </div>
          ))}
        {currentChatName === chatContent?.chatName && isTyping && (
          <div className="container">
            <div className="dot" />
          </div>
        )}
        <div ref={messagesEndRef} style={{ height: "1px" }} />
      </div>
    );
  }

  function shuffle(array) {
  const arr = [...array]; // Kopie erstellen, Original nicht verändern
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}


  function showCurrentChatMessage() {
    const currentMsg = allMessages[currentIndex];

    if (!currentMsg || currentMsg.sender !== "User") return null;

    return (
      <div className="chat options">
        {Array.isArray(currentMsg.options) ? (
          shuffle(currentMsg.options).map(
            (option) => (
              <button
                key={option.id}
                onClick={() =>
                  handleOption(option, currentMsg?.type === "decision")
                }
              >
                {option.text}
              </button>
            )
          )
        ) : currentMsg.type === "singleAnswer" ? (
          <button onClick={() => handleOption(null, false)}>
            {currentMsg.text}
          </button>
        ) : null}
      </div>
    );
  }

  if (currentChatName === null) {
    return (
      <ChatList
        currentChat={chatContent}
        oldChat={props.oldChat}
        onSelectChat={onSelectChat}
        contacts={props.contacts}
      />
    );
  } else {
    return (
      <div className="chat-container">
        {showChatHeader()}
        {currentChatName && showPrevChatMessages()}
        {currentChatName === chatContent?.chatName &&
          !isTyping &&
          showCurrentChatMessage()}
      </div>
    );
  }
}

Chat.propTypes = {
  content: PropTypes.any,
  oldChat: PropTypes.any,
  priming: PropTypes.bool,
  primingCategory: PropTypes.any,
  onOptionSelect: PropTypes.func,
  onSaveTmpChat: PropTypes.func,
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      img: PropTypes.string, 
    })
  ),
  onNewChatIndex: PropTypes.func,
  currentChatData: PropTypes.any,
};

export default Chat;
