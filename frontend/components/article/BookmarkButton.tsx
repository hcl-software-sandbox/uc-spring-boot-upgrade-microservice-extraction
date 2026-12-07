import Router from "next/router";
import React from "react";
import useSWR, { mutate } from "swr";

import ArticleAPI from "../../lib/api/article";
import checkLogin from "../../lib/utils/checkLogin";
import { SERVER_BASE_URL } from "../../lib/utils/constant";
import storage from "../../lib/utils/storage";

const BOOKMARKED_CLASS = "btn btn-sm btn-secondary";
const NOT_BOOKMARKED_CLASS = "btn btn-sm btn-outline-secondary";

const BookmarkButton = ({ article, style = {} }) => {
  const { data: currentUser } = useSWR("user", storage);
  const isLoggedIn = checkLogin(currentUser);

  const [bookmark, setBookmark] = React.useState({
    bookmarked: !!article?.bookmarked,
    bookmarksCount: article?.bookmarksCount || 0,
  });

  React.useEffect(() => {
    setBookmark({
      bookmarked: !!article?.bookmarked,
      bookmarksCount: article?.bookmarksCount || 0,
    });
  }, [article?.bookmarked, article?.bookmarksCount]);

  const handleClickBookmark = async () => {
    if (!isLoggedIn) {
      Router.push(`/user/login`);
      return;
    }

    const previous = bookmark;
    setBookmark({
      bookmarked: !previous.bookmarked,
      bookmarksCount: previous.bookmarked
        ? previous.bookmarksCount - 1
        : previous.bookmarksCount + 1,
    });

    try {
      const { data } = previous.bookmarked
        ? await ArticleAPI.unbookmark(article.slug, currentUser?.token)
        : await ArticleAPI.bookmark(article.slug, currentUser?.token);
      mutate(
        `${SERVER_BASE_URL}/articles/${encodeURIComponent(article.slug)}`,
        data,
        false
      );
    } catch (error) {
      setBookmark(previous);
    }
  };

  if (!article) return null;

  return (
    <button
      className={bookmark.bookmarked ? BOOKMARKED_CLASS : NOT_BOOKMARKED_CLASS}
      onClick={handleClickBookmark}
      title={bookmark.bookmarked ? "Remove bookmark" : "Bookmark article"}
      style={style}
    >
      <i className="ion-bookmark" /> {bookmark.bookmarksCount}
    </button>
  );
};

export default BookmarkButton;
