export function saveChatContent(chatName, oldChat, newMessages) {
  function isIterable(obj) {
    return (
      obj != null &&
      typeof obj[Symbol.iterator] === "function" &&
      typeof obj !== "string"
    );
  }
  return {
    ...oldChat,
    [chatName]: oldChat[chatName]
      ? [
          ...oldChat[chatName],
          ...(isIterable(newMessages) ? newMessages : [newMessages]),
        ]
      : isIterable(newMessages)
      ? [...newMessages]
      : [newMessages],
  };
}
