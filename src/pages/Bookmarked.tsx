import { FunctionComponent, useEffect, useState } from "react";
import Title from "../components/Common/Title";
import FilmListViewForBookmarkAndHistory from "../components/FilmListViewForBookmarkAndHistory/FilmListViewForBookmarkAndHistory";
import Footer from "../components/Footer/Footer";
import { Item } from "../shared/types";
import { useAppSelector } from "../store/hooks";
import axios from "../shared/axios";

interface BookmarkedProps { }

const Bookmarked: FunctionComponent<BookmarkedProps> = () => {
  const currentUser = useAppSelector((state) => state.auth.user);
  const [bookmarkedFilms, setBookmarkedFilms] = useState<Item[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!currentUser) return;

    axios.get("/user/bookmarks")
      .then(res => {
        setBookmarkedFilms(res.data.results);
      })
      .catch(err => {
        setIsError(true);
      })
      .finally(() => setIsLoading(false));
  }, [currentUser]);

  if (isError) return <div>ERROR</div>;

  return (
    <>
      <Title value="Bookmark | MoonRecs" />

      <FilmListViewForBookmarkAndHistory
        films={bookmarkedFilms}
        isLoading={isLoading}
        pageType="bookmark"
      />
      <Footer />
    </>
  );
};

export default Bookmarked;
