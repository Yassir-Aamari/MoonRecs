import { useQuery } from "@tanstack/react-query";
import { FC } from "react";
import { Link } from "react-router-dom";
import { getRecommendGenres2 } from "../../services/search";
import { getRecommendGenres2Type } from "../../shared/types";
import { useAutoAnimate } from "@formkit/auto-animate/react";

const getRandomGenres = (genres: { id: number; name: string }[]) => {
  if (!genres || genres.length === 0) return [];
  // Shuffle array and take first 7 (or less)
  const shuffled = [...genres].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 7);
};

interface RecommendGenresProps {
  currentTab: string;
}

const RecommendGenres: FC<RecommendGenresProps> = ({ currentTab }) => {
  const { isLoading, data, isError, error } = useQuery<
    getRecommendGenres2Type,
    Error
  >(["genres"], getRecommendGenres2);
  const [parent] = useAutoAnimate();

  if (isError) return <div>ERROR: {error.message}</div>;

  if (isLoading)
    return (
      <div className="mt-36 mb-20 mx-auto h-10 w-10 rounded-full border-[5px] border-dark-lighten border-t-transparent animate-spin"></div>
    );

  //  as { id: number; name: string }[]
  const randomGenres = getRandomGenres(
    currentTab === "movie" ? data.movieGenres : data.tvGenres
  );

  return (
    <ul
      // @ts-ignore
      ref={parent}
      className="mt-28 flex gap-3 flex-wrap "
    >
      {randomGenres.map((genre) => (
        <li key={genre.id} className="mb-2">
          <Link
            to={`/explore?genre=${String(genre.id)}`}
            className="px-4 py-2 bg-dark-lighten rounded-full hover:brightness-75 transition duration-300"
          >
            {genre.name}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default RecommendGenres;
