import "../styles/SocialMedia.css";
import PropTypes from "prop-types";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import PublishIcon from "@mui/icons-material/Publish";
import DeleteIcon from "@mui/icons-material/Delete";
import FavoriteIcon from "@mui/icons-material/Favorite";

function SocialMedia(props) {
  const [selectedOption, setSelectedOption] = useState(null);

  const [likeCounts, setLikeCounts] = useState(() => {
    const posts = props?.content?.posts;
    const postCount = Array.isArray(posts) ? posts.length : 0;
    return Array.from({ length: postCount }, () => getRandomNumber(30, 40));
  });

  const [oldLikeCounts, setOldLikeCounts] = useState(props.oldContent?.likes);

  const [likes, setLikes] = useState(props.likes);

  function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const handleOptionChange = (option) => {
    props.onOptionSelect(
      option.id,
      option.nextState,
      true,
      option.decisionName
    );
    setSelectedOption(option.text);
  };

  const toggleLike = (event, index) => {
    const icon = event.currentTarget.querySelector("svg");
    var offset = props.oldContent?.likes?.length || 0;

    if (icon.style.color != "gray") {
      icon.style.color = "gray";
      const newCounts = [...likeCounts];
      newCounts[index] = likeCounts[index] - 1;
      props.onLike(index + offset, 0);

      setLikeCounts(newCounts);
    } else {
      icon.style.color = "#780000";
      const newCounts = [...likeCounts];
      newCounts[index] = likeCounts[index] + 1;

      props.onLike(index + offset, 1);

      setLikeCounts(newCounts);
    }
  };

  const toggleOldLike = (event, index) => {
    const icon = event.currentTarget.querySelector("svg");
    if (icon.style.color != "gray") {
      icon.style.color = "gray";
      const newCounts = [...oldLikeCounts];
      newCounts[index] = oldLikeCounts[index] - 1;
      props.onLike(index, 0);
      setLikes((prevLikes) => {
        const newLikes = [...prevLikes];
        newLikes[index] = 0;
        return newLikes;
      });
      setOldLikeCounts(newCounts);
    } else {
      icon.style.color = "#780000";
      const newCounts = [...oldLikeCounts];
      newCounts[index] = oldLikeCounts[index] + 1;
      props.onLike(index, 1);
      setLikes((prevLikes) => {
        const newLikes = [...prevLikes];
        newLikes[index] = 1;
        return newLikes;
      });
      setOldLikeCounts(newCounts);
    }
  };

  function showOldPosts() {
    return (
      <div className="socialMedia-oldFeedSection">
        <div className="socialMedia-oldFeedTitle">Old Feed</div>
        <div className="socialMedia-oldFeedSection"></div>
        {props.oldContent?.posts?.map((item, index) => (
          <div key={item.title} className="socialMedia-wholeitem">
            <div className="socialMedia-item">
              <div className="socialMedia-title">{item.title}</div>
              <div className="socialMedia-post">
                {item.textPost &&
                  item.textPost.map((text, index) => (
                    <p key={index} className="socialMedia-textPost">
                      {text}
                    </p>
                  ))}
                {item.imgPost && (
                  <img src={item.imgPost} className="socialMedia-imgPost" />
                )}
              </div>
              <div className="socialMedia-author">{item.author}</div>
            </div>
            <div>
              {(likes[likes.length - 1 - index] ?? 0) !== 1 && (
                <div className="socialMedia-like">
                  <button
                    className="socialMedia-likeButton"
                    onClick={(event) => toggleOldLike(event, index)}
                  >
                    <FavoriteIcon
                      style={{
                        color: "gray",
                        fontSize: "2.5rem",
                        cursor: "pointer",
                        "&:hover": {
                          transform: "scale(1.3)",
                        },
                      }}
                    />
                  </button>
                  <div className="socialMedia-likeNumber">
                    {oldLikeCounts[index]}
                  </div>
                </div>
              )}

              {(likes[likes.length - 1 - index] ?? 0) === 1 && (
                <div className="socialMedia-like">
                  <button
                    className="socialMedia-likeButton"
                    onClick={(event) => toggleOldLike(event, index)}
                  >
                    <FavoriteIcon
                      className="socialMedia-heart"
                      style={{
                        color: "#780000",
                        fontSize: "2.5rem",
                        cursor: "pointer",
                        "&:hover": {
                          transform: "scale(1.3)",
                        },
                      }}
                    />
                  </button>
                  <div className="socialMedia-likeNumber">
                    {oldLikeCounts[index]}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  function showContent() {
    return (
      <div>
        {props.content &&
          props.content.posts &&
          props.content.posts.map((item, index) => (
            <div key={item.title} className="socialMedia-wholeitem">
              {(!item.options || selectedOption === "post") && (
                <div className="socialMedia-item">
                  <div className="socialMedia-title">{item.title}</div>
                  <div className="socialMedia-post">
                    {item.textPost &&
                      item.textPost.map((text, index) => (
                        <p key={index} className="socialMedia-textPost">
                          {text}
                        </p>
                      ))}
                    {item.imgPost && !item.options && (
                      <img src={item.imgPost} className="socialMedia-imgPost" />
                    )}
                  </div>
                  {(!item.options || selectedOption === "post") && (
                    <div className="socialMedia-author">{item.author}</div>
                  )}
                </div>
              )}
              <div>
                {!item.options && (
                  <div className="socialMedia-like">
                    <button
                      className="socialMedia-likeButton"
                      onClick={(event) => toggleLike(event, index)}
                    >
                      <FavoriteIcon
                        className="socialMedia-heart"
                        style={{
                          color: "gray",
                          fontSize: "2.5rem",
                          cursor: "pointer",
                          "&:hover": {
                            transform: "scale(1.3)",
                          },
                        }}
                      />
                    </button>
                    <div className="socialMedia-likeNumber">
                      {likeCounts[index]}
                    </div>
                  </div>
                )}
              </div>
              {item.options && selectedOption === null && draftPost(item)}
            </div>
          ))}
      </div>
    );
  }

  function draftPost(item) {
    return (
      <div className="socialMedia-draftItem">
        <div className="socialMedia-draftLabel">New Post</div>
        <div className="socialMedia-item draft">
          <div className="socialMedia-title">{item.title}</div>
          <div className="socialMedia-post">
            {item.textPost &&
              item.textPost.map((text, index) => (
                <p key={index} className="socialMedia-textPost">
                  {text}
                </p>
              ))}
            {item.imgPost && (
              <img src={item.imgPost} className="socialMedia-imgPost" />
            )}
          </div>
          <div className="socialMedia-author">{item.author}</div>
        </div>
        <div className="socialMedia options">
          {selectedOption === null &&
            item.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleOptionChange(option)}
              >
                {option.text === "post" && <PublishIcon />}
                {option.text === "post" && <div>Upload</div>}
                {option.text === "delete" && <DeleteIcon />}
                {option.text === "delete" && <div>Delete</div>}
              </button>
            ))}
        </div>
      </div>
    );
  }

  if (props.content) {
    return (
      <div className="socialMedia-container">
        <div className="socialMedia-header">
          <div className="socialMedia-name-header">
            <MenuIcon />{" "}
            <div className="socialMedia-name">Y - The Social Media App</div>
          </div>
        </div>
        <div className="socialMedia-list">
          {showContent()}
          {props.oldContent && showOldPosts()}
        </div>
      </div>
    );
  } else {
    return (
      <div className="socialMedia-container">
        <div className="socialMedia-header">
          <div className="socialMedia-name-header">
            <MenuIcon />{" "}
            <div className="socialMedia-name">Y - The Social Media App</div>
          </div>
        </div>
        {props.oldContent && (
          <div className="socialMedia-list"> {showOldPosts()} </div>
        )}
      </div>
    );
  }
}

SocialMedia.propTypes = {
  content: PropTypes.any,
  onOptionSelect: PropTypes.func,
  oldContent: PropTypes.any,
  onLike: PropTypes.func,
  likes: PropTypes.any,
};

export default SocialMedia;
