import "../styles/GamePage.css";

import { useEffect, useState } from "react";
import LoadAppPage from "../utils/LoadAppPage";
import { saveAppContent } from "../utils/saveAppContent";
import { saveChatContent } from "../utils/saveChatContent";

import PhoneScreen from "../components/PhoneScreen";
import EndPage from "../gamePages/EndPage";
import ActiveCall from "../components/ActiveCall";
import { fetchState } from "../utils/fetchState";

function GamePage() {
  const [state, setState] = useState({ type: "default" });
  const [stateId, setStateId] = useState(110); // default: 110 ohne Tutorial
  const [apps, setApps] = useState(true);
  const [end, setEnd] = useState(false);
  const [openedApp, setOpenedApp] = useState(null);
  const [decisions, setDecisions] = useState([]);
  const [nextState, setNextState] = useState(stateId);
  const [primingCategory, setPrimingCategory] = useState(null);

  const [tmpChat, setTmpChat] = useState(null);
  const [tmpChatData, setTmpChatData] = useState({
    index: null,
    choiceId: null,
    end: false,
  });

  const [oldContent, setOldContent] = useState(null);
  const [oldChat, setOldChat] = useState({});
  const [currentChatData, setCurrentChatData] = useState({
    index: 0,
    choiceId: null,
    end: false,
  });

  const [petitionInfo, setPetitionInfo] = useState([]);

  const [likes, setLikes] = useState([]);

  const [startTime, setStartTime] = useState(Date.now());

  const finalState = 20000;

  useEffect(() => {
    const getState = async () => {
      try {
        const data = await fetchState(stateId);
        setState(data);
      } catch (error) {
        console.error("Fehler:", error);
      }
    };
    getState();
    setOldContent(saveAppContent(state, oldContent, primingCategory));
  }, [stateId]); // Wird neu geladen, wenn stateId sich ändert

  function openApp(event) {
    setOpenedApp(event.currentTarget.name);
    setApps(false);
  }

  function ChoosePrimingCategory(decisionName) {
    if (decisionName === "proSurveillance") {
      const randNumber = Math.floor(Math.random() * 2) + 1; //
      switch (randNumber) {
        case 1:
          setPrimingCategory("A"); //  Pro Surveillance verstärken
          break;
        case 2:
          setPrimingCategory("B"); // Pro Surveillance gegenteilig

          break;
      }
    } else if (decisionName === "proPrivacy") {
      const randNumber = Math.floor(Math.random() * 2) + 1; //
      switch (randNumber) {
        case 1:
          setPrimingCategory("C"); //  Pro Privacy verstärken
          break;
        case 2:
          setPrimingCategory("D"); // Pro Privacy gegenteilig
          break;
      }
    }
  }

  function onLike(index, value) {
    setLikes((prevLikes) => {
      const newLikes = [...prevLikes];
      newLikes[index] = value;
      return newLikes;
    });
  }

  function onSaveTmpChat(chatName, prevMessages) {
    setTmpChat({ chatName: chatName, chat: prevMessages });
  }

  function onSavePetitionChoice(choiceId) {
    setPetitionInfo((prev) => [...prev, choiceId]);
  }

  function onNewChatIndex(index, choiceId, isEnd) {
    setTmpChatData({ index: index, choiceId: choiceId, end: isEnd });
  }

  function onOptionSelect(
    optionId,
    nextStateId = null,
    save = true,
    decisionName = null
  ) {
    if (primingCategory === null) {
      ChoosePrimingCategory(decisionName);
    }

    if (save) {
      setDecisions((prevDecisions) => [
        ...prevDecisions,
        { stateId: stateId, optionId: optionId, decisionName: decisionName },
      ]);
    }
    if (nextStateId) {
      setNextState(nextStateId);
    }
  }

  function backToPhone() {
    if (tmpChat != null && openedApp === "chat") {
      const updatedOldChat = saveChatContent(
        tmpChat.chatName,
        oldChat,
        tmpChat.chat
      );
      setOldChat(updatedOldChat);
      setTmpChat(null);
      setCurrentChatData({
        index: tmpChatData.index,
        choiceId: tmpChatData.choiceId,
        end: tmpChatData.end,
      });
    }

    if (
      openedApp === "news" &&
      state.news_content &&
      state.news_content.nextState
    ) {
      setNextState(state.news_content.nextState);

      if (nextState + 1 >= finalState || stateId + 1 >= finalState) {
        setEnd(true);
      }
      setStateId(state.news_content.nextState);
    } else if (state?.chat_content && tmpChatData.end === true) {
      setStateId(nextState);
      setCurrentChatData((prev) => ({
        ...prev,
        end: false,
      }));
    } else if (!state?.chat_content) {
      setStateId(nextState);
    } else {
      console.log("No match case");
    }
    if (nextState + 1 >= finalState || stateId + 1 >= finalState) {
      setEnd(true);
    }

    setApps(true);
    setOpenedApp(null);
  }

  useEffect(() => {
    if (
      openedApp === "news" &&
      state.news_content &&
      state.news_content.nextState
    ) {
      setNextState(state.news_content.nextState);
    } else if (
      openedApp === "socialMedia" &&
      state.socialmedia_content &&
      state.socialmedia_content.nextState
    ) {
      setNextState(state.socialmedia_content.nextState);
    }
  }, [openedApp, state]);

  useEffect(() => {
    return;
  }, [stateId, decisions]);

  function checkActiveCall() {
    if (
      state &&
      state.focus_type &&
      state.focus_type.includes("activeCall") &&
      state.activecall_content
    ) {
      return true;
    } else {
      return false;
    }
  }

  return (
    <div className="phone">
      <div className="phone-speaker"></div>
      {end ? (
        <EndPage
          decisions={decisions}
          primingCategory={primingCategory}
          playTime={Math.floor((Date.now() - startTime) / 1000)}
        />
      ) : checkActiveCall() ? (
        <ActiveCall state={state} onOptionSelect={onOptionSelect} />
      ) : apps ? (
        <PhoneScreen key={stateId} state={state} openApp={openApp} />
      ) : (
        <LoadAppPage
          state={state}
          oldContent={oldContent}
          oldChat={oldChat}
          primingCategory={primingCategory}
          openedApp={openedApp}
          onOptionSelect={onOptionSelect}
          onSaveTmpChat={onSaveTmpChat}
          onNewChatIndex={onNewChatIndex}
          currentChatData={currentChatData}
          onSavePetitionChoice={onSavePetitionChoice}
          petitionInfo={petitionInfo}
          onLike={onLike}
          likes={likes}
        />
      )}
      <button className="backButton" onClick={backToPhone}></button>
    </div>
  );
}

export default GamePage;
