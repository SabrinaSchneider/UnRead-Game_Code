function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function saveAppContent(state, oldContent, primingCategory) {
  var combinedPetition = oldContent ? oldContent.petition : null;
  var combinedNews = oldContent ? oldContent.news : null;
  var combinedCall = oldContent ? oldContent.call : null;
  var combinedSocialMedia = oldContent ? oldContent.socialMedia : null;
  if (state) {
    if (state.petition_content) {
      const prtitionContent = state.petition_content[0];
      if (oldContent && oldContent.petition) {
        combinedPetition = [
          {
            title: prtitionContent.title,
            options: prtitionContent.options,
            explanation: prtitionContent.explanation,
          },
          ...oldContent.petition,
        ];
      } else {
        combinedPetition = [
          {
            title: prtitionContent.title,
            options: prtitionContent.options,
            explanation: prtitionContent.explanation,
          },
        ];
      }
    }
    if (state.news_content) {
      var newsContent;
      if (state.priming) {
        switch (primingCategory) {
          case "A":
            newsContent = state.news_content.newsA;
            break;
          case "B":
            newsContent = state.news_content.newsB;
            break;
          case "C":
            newsContent = state.news_content.newsC;
            break;
          case "D":
            newsContent = state.news_content.newsD;
            break;
        }
      } else {
        newsContent = state.news_content.news;
      }
      newsContent = newsContent[0];
      if (oldContent && oldContent.news) {
        combinedNews = [
          {
            headline: newsContent.headline,
            img: newsContent.img,
            text: newsContent.text,
          },
          ...oldContent.news,
        ];
      } else {
        combinedNews = [
          {
            headline: newsContent.headline,
            img: newsContent.img,
            text: newsContent.text,
          },
        ];
      }
    }
    if (state.call_content) {
      const callContent = state.call_content[0];
      if (oldContent && oldContent.call) {
        combinedCall = [
          {
            name: callContent.name,
            date: callContent.date,
            type: callContent.type,
          },
          ...oldContent.call,
        ];
      } else {
        combinedCall = [
          {
            name: callContent.name,
            date: callContent.date,
            type: callContent.type,
          },
        ];
      }
    }
    if (state.socialmedia_content && state.socialmedia_content.posts) {
      const posts = state?.socialmedia_content?.posts.filter(
        (post) => !post.options
      );
      const postCount = Array.isArray(posts) ? posts.length : 0;
      const likes = Array.from({ length: postCount }, () =>
        getRandomNumber(40, 60)
      );
      const oldpostCount = Array.isArray(oldContent?.socialMedia?.likes)
        ? oldContent.socialMedia.likes.length
        : 0;
      const improvedOldLikes = Array.from({ length: oldpostCount }, () =>
        getRandomNumber(2, 8)
      );
      const updatedOldLikes = oldContent?.socialMedia?.likes.map(
        (like, index) => like + improvedOldLikes[index]
      );

      if (oldContent.socialMedia) {
        combinedSocialMedia = {
          posts: [...posts, ...oldContent.socialMedia.posts],
          likes: [...likes, ...updatedOldLikes],
        };
      } else {
        combinedSocialMedia = {
          posts: [...posts],
          likes: [...likes],
        };
      }
    }

    const content = {
      news: combinedNews,
      call: combinedCall,
      petition: combinedPetition,
      socialMedia: combinedSocialMedia,

    };

    return content;
  } else if (oldContent) {
    return oldContent;
  } else {
    return null;
  }
}
