import { FunctionComponent, useEffect, useState } from "react";
import Title from "../components/Common/Title";
import FilmListViewForBookmarkAndHistory from "../components/FilmListViewForBookmarkAndHistory/FilmListViewForBookmarkAndHistory";
import Footer from "../components/Footer/Footer";
import { Item } from "../shared/types";
import { useAppSelector } from "../store/hooks";
import axios from "../shared/axios";

interface HistoryProps { }

const History: FunctionComponent<HistoryProps> = () => {
  const currentUser = useAppSelector((state) => state.auth.user);
  const [recentlyWatchFilms, setRecentlyWatchFilms] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!currentUser) return;

    axios.get("/user/history")
      .then(res => {
        setRecentlyWatchFilms(res.data.results);
      })
      .catch(err => {
        console.error(err);
        setIsError(true);
      })
      .finally(() => setIsLoading(false));

  }, [currentUser]);

  if (isError) return <div>ERROR</div>;

  return (
    <>
      <Title value="History | MoonRecs" />
      <FilmListViewForBookmarkAndHistory
        films={recentlyWatchFilms}
        isLoading={isLoading}
        pageType="history"
      />

      <Footer />
    </>
  );
};

export default History;
