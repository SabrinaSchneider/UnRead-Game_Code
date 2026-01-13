import "../styles/News.css";
import PropTypes from "prop-types";
import MenuIcon from "@mui/icons-material/Menu";

function News(props) {
  var newsContent;

  if (props.content && props.priming) {
    switch (props.primingCategory) {
      case "A":
        newsContent = props.content.newsA;
        break;
      case "B":
        newsContent = props.content.newsB;
        break;
      case "C":
        newsContent = props.content.newsC;
        break;
      case "D":
        newsContent = props.content.newsD;
        break;
    }
  } else {
    if (props.content) {
      newsContent = props.content.news;
    } else {
      newsContent = null;
    }
  }

  if (newsContent || props.oldContent) {
    return (
      <div className="news-container">
        <div className="news-header">News</div>
        <div className="company-header">
          <MenuIcon />{" "}
          <div className="company-name">MNN - Mobile News Network</div>
        </div>
        <div className="news-list">
          {newsContent && newsContent.map((item, index) => (
            <div key={index} className="news-item">
              <h1 className="news-headline">{item.headline}</h1>
              <div className="news-content">
                <img
                  src={item.img}
                  alt={item.headline}
                  className="news-image"
                />
                <p className="news-text">{item.text}</p>
              </div>
            </div>
          ))}
          {props.oldContent &&
            props.oldContent.news &&
            props.oldContent.news.map((item, index) => (
              <div key={index} className="news-item">
                <h1 className="news-headline">{item.headline}</h1>
                <div className="news-content">
                  <img
                    src={item.img}
                    alt={item.headline}
                    className="news-image"
                  />
                  <p className="news-text">{item.text}</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    );
  } else {
    return (
      <div className="news-container">
        <div className="news-header">News</div>
        <div className="company-header">
          <MenuIcon />{" "}
          <div className="company-name">MNN - Mobile News Network</div>
        </div>
      </div>
    );
  }
}

News.propTypes = {
  content: PropTypes.any,
  priming: PropTypes.bool,
  primingCategory: PropTypes.any,
  oldContent: PropTypes.object,
};

export default News;
