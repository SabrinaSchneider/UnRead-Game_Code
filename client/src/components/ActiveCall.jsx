import { useState, useEffect, useRef } from "react";
import "../styles/ActiveCall.css";
import PropTypes from "prop-types";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CallEndIcon from "@mui/icons-material/CallEnd";

const ActiveCall = (props) => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCallEnded, setIsCallEnded] = useState(false);
  const [choiceId, setChoiceId] = useState(null);

  const [isPlaying, setIsPlaying] = useState(false); // Gibt an, ob das Audio abgespielt wird
  const audioRef = useRef(null); // Referenz für das Audio-Element

  const content = props.state.activecall_content;
  const [currentContent, setCurrentContent] = useState(null);

  const [shuffledOptions, setShuffledOptions] = useState([]);

  const sliderRef = useRef(null);
  const [startX, setStartX] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const SLIDER_THRESHOLD = 0.7;

  useEffect(() => {
    if (!currentContent) return;

    if (currentContent.type === "answer") {
      handleAudioChange(currentContent.options[choiceId - 1]?.audio);
    } else if (currentContent.audio) {
      handleAudioChange(currentContent.audio);
    }

    if (
      (currentContent.type === "decision" ||
        currentContent.type === "choice") &&
      currentContent.options
    ) {
      setShuffledOptions(shuffle(currentContent.options));
    }
  }, [currentIndex, currentContent]);

  function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      handleDrag(e.clientX);
    };

    const handleMouseUp = () => {
      if (!isDragging) return;
      handleDragEnd();
    };

    const handleTouchMove = (e) => {
      if (!isDragging) return;
      handleDrag(e.touches[0].clientX);
    };

    const handleTouchEnd = () => {
      if (!isDragging) return;
      handleDragEnd();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isDragging]);

  // Funktion, die das Audio wechselt und abspielt
  function handleAudioChange(audioSrc) {
    if (audioSrc && audioRef.current) {
      resetAudio();

      // Setze das neue Audio (src)
      /*audioRef.current.src = audioSrc;
        audioRef.current.play(); //Kein Audio abspielen
        setIsPlaying(true);*/
    }
  }

  const acceptCall = () => {
    setIsAccepted(true);
    resetAudio();
    setIsPlaying(false);
    nextMessage(false);
  };

  const resetAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  function nextMessage(controlPlaying = true) {
    controlPlaying = false;
    if (!controlPlaying || !isPlaying) {
      setCurrentContent(content.conversation[currentIndex]);
      ChangeIndex();
    }
  }

  function ChangeIndex() {
    if (currentIndex < content.conversation.length) {
      setCurrentIndex((prevIndex) => {
        const newIndex = prevIndex + 1;
        return newIndex;
      });
    } else {
      setIsCallEnded(true);
    }
  }

  const handleOptionSelect = (option, type) => {
    setChoiceId(option.id);

    if (option.decisionName != "singleDecision" && type === "choice") {
      props.onOptionSelect(option.id, null, true, option.decisionName);
    } else if (option.decisionName != "singleDecision" && type === "decision") {
      props.onOptionSelect(
        option.id,
        option.nextState,
        true,
        option.decisionName
      );
    }

    nextMessage();
  };

  /* // Kein Audio abspielen
  function handleMouseEnter() {
    if (!isPlaying && !isAccepted) {
      handleAudioChange("/audio/Ringtone/phone-ringtone-sound-294438.mp3");
    }
  }*/
  function handleDrag(currentX) {
    const track = sliderRef.current.parentElement.getBoundingClientRect();
    const deltaX = currentX - startX;
    const limitedDelta = Math.min(Math.max(0, deltaX), track.width);
    sliderRef.current.style.transform = `translateX(${limitedDelta}px)`;
  }

  function handleDragEnd() {
    setIsDragging(false);
    const track = sliderRef.current.parentElement.getBoundingClientRect();
    const thumb = sliderRef.current.getBoundingClientRect();
    const draggedFarEnough =
      thumb.right - track.left > track.width * SLIDER_THRESHOLD;

    if (draggedFarEnough) {
      sliderRef.current.style.transform = "translateX(${track.width}px)";
      acceptCall();
    } else {
      sliderRef.current.style.transform = "translateX(0px)";
    }
  }
  return (
    <div className="call-container">
      <audio
        ref={audioRef}
        src={"/audio/Ringtone/phone-ringtone-sound-294438.mp3"}
        onEnded={() => setIsPlaying(false)}
      />
      {/* Phone is ringing -> Accept Call*/}
      {!isAccepted && !isCallEnded && (
        <div className="call-screen" /*onMouseEnter={handleMouseEnter}*/>
          {/*Kein Audio abspielen*/}
          <div className="contact">
            <img src={content.callerImg} className="profile-image" />
            <h2 className="caller-name">{content.callerName}</h2>
          </div>

          <div className="slide-container">
            <div className="slide-track">
              <div
                className="slider-thumb"
                ref={sliderRef}
                onMouseDown={(e) => {
                  setStartX(e.clientX);
                  setIsDragging(true);
                }}
                onTouchStart={(e) => {
                  setStartX(e.touches[0].clientX);
                  setIsDragging(true);
                }}
              >
                <PlayArrowIcon />
              </div>

              <span className="slide-label">Slide to Accept</span>
            </div>
          </div>
        </div>
      )}
      {/*While Call */}
      {isAccepted && !isCallEnded && (
        <div className="call-active-screen">
          <div className="call-active-screen-contact">
            <img src={content.callerImg} className="profile-image" />
            <h2 className="caller-name">{content.callerName}</h2>
          </div>
          {/* Messages before Decision */}
          {currentContent.type === "conversation" && (
            <div className="call-content">
              <div className="call-text">
                <p>{currentContent && currentContent.text}</p>
              </div>
              <div className="button-container">
                <button className="next-button" onClick={nextMessage}>
                  {currentIndex < content.conversation.length
                    ? "Next"
                    : "Goodbye"}
                </button>
              </div>
            </div>
          )}
          {(currentContent.type === "decision" ||
            currentContent.type === "choice") && (
            <div className="call-content">
              <div className="call-question">
                <p>{currentContent.text}</p>
              </div>
              <div className="active-call options">
                {shuffledOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() =>
                      handleOptionSelect(option, currentContent.type)
                    }
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            </div>
          )}
          {currentContent.type === "answer" && (
            <div className="call-content">
              <div className="call-text">
                <p>
                  {currentContent && currentContent.options[choiceId - 1].text}
                </p>
              </div>
              <div className="button-container">
                <button className="next-button" onClick={nextMessage}>
                  {currentIndex < content.conversation.length
                    ? "Next"
                    : "Goodbye"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {isCallEnded && (
        <div className="call-ended">
          <div className="contact">
            <img src={content.callerImg} className="profile-image" />
            <h2 className="caller-name">{content.callerName}</h2>
          </div>
          <div className="end-message">
            <span className="end-icon">
              <CallEndIcon style={{ fontSize: "5rem", color: "#780000" }} />
            </span>
            <h2>Call Ended</h2>
          </div>
        </div>
      )}
    </div>
  );
};

ActiveCall.propTypes = {
  state: PropTypes.any,
  onOptionSelect: PropTypes.func,
};

export default ActiveCall;
