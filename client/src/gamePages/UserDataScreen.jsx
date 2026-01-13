import "../styles/UserDataScreen.css";

import { useState, useEffect } from "react";
import { useRef } from "react";

import PropTypes from "prop-types";

const UserDataScreen = (props) => {
  const [step, setStep] = useState(0);
  const inputRef = useRef(null);
  const [finished, setFinished] = useState(false);

  const [userData, setUserData] = useState({
    primingCategory: props.primingCategory,
    gender: "",
    age: "",
    location: "",
    education: "",
    occupation: "",
  });

  const questions = [
    {
      key: "doNotSave",
      question:
        "Please answer the following questions for the study. By selecting an option, you consent to your responses being stored for research purposes. All responses will be recorded anonymously to protect your privacy",
      options: ["I consent"],
    },
    {
      key: "gender",
      question: "What is your Gender?",
      options: ["Female", "Male", "Other", "Prefer not to say"],
    },
    {
      key: "age",
      question: "How old are you?",
      options: [
        "under 20",
        "20-39",
        "40-59",
        "60-79",
        "80+",
        "Prefer not to say",
      ],
    },
    {
      key: "education",
      question: "What is your highest level of education?",
      options: [
        "No formal education",
        "High school diploma",
        "Vocational training",
        "Technical school",
        "Vocational diploma",
        "College degree",
        "Certified engineer",
        "Other",
        "Prefer not to say",
      ],
    },
    {
      key: "location",
      question: "In which German state do you currently live?",
      options: [
        "Baden-Württemberg",
        "Bavaria",
        "Berlin",
        "Brandenburg",
        "Bremen",
        "Hamburg",
        "Hesse",
        "Lower Saxony",
        "Mecklenburg-Vorpommern",
        "North Rhine-Westphalia",
        "Rhineland-Palatinate",
        "Saarland",
        "Saxony",
        "Saxony-Anhalt",
        "Schleswig-Holstein",
        "Thuringia",
        "Prefer not to say",
      ],
    },
  ];

  /** { key: "age", question: "How old are you", type: "number" }, */

  function handleNext(option) {
    if (!option) {
      option = inputRef.current.value.trim(); // Wert aus dem Input-Feld holen
      if (!option) return; // Falls das Feld leer ist, passiert nichts
    }

    const currentKey = questions[step].key;
    if (currentKey != "doNotSave") {
      const newUserData = { ...userData, [currentKey]: option };
      setUserData(newUserData);
    }

    if (inputRef.current) inputRef.current.value = ""; // Eingabe für den nächsten Schritt zurücksetzen

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setFinished(true);
      //props.saveUserData(userData);
    }
  }

  useEffect(() => {
    if (finished) {
      props.saveUserData(userData);
    }
  }, [finished, userData, props]);

  return (
    <div className="userdata-container">
      <div className="userdata-screen">
        <h2 className="userdata-question">{questions[step].question}</h2>
        {questions[step].options ? (
          <div className="userdata-options">
            {questions[step].options.map((option) => (
              <button
                key={option}
                className="userdata-button"
                onClick={() => handleNext(option)}
              >
                {option}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 w-full">
            <input
              type={questions[step].type || "text"}
              className="userdata-input"
              ref={inputRef}
            />
            <button className="userdata-button" onClick={handleNext}>
              Weiter
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

UserDataScreen.propTypes = {
  saveUserData: PropTypes.func,
  primingCategory: PropTypes.any,
};

export default UserDataScreen;
