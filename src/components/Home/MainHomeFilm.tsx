import { FC } from "react";
import { BannerInfo, HomeFilms } from "../../shared/types";
import Skeleton from "../Common/Skeleton";
import BannerSlider from "../Slider/BannerSlider";
import FilmItem from "../Common/FilmItem";

interface MainHomeFilmsProps {
  data: HomeFilms | undefined;
  dataDetail: BannerInfo[] | undefined;
  isLoadingBanner: boolean;
  isLoadingSection: boolean;
}

const MainHomeFilms: FC<MainHomeFilmsProps> = ({
  data,
  dataDetail,
  isLoadingBanner,
  isLoadingSection,
}) => {
  return (
    <>
      <BannerSlider
        films={data?.Trending}
        dataDetail={dataDetail}
        isLoadingBanner={isLoadingBanner}
      />

      <div className="flex flex-col gap-10 mt-12">
        {isLoadingSection ? (
          <>
            {new Array(2).fill("").map((_, index) => (
              <div key={index}>
                <Skeleton className="mb-3 max-w-[10%] h-8 rounded-md" />
                <div className="grid grid-cols-sm lg:grid-cols-lg gap-x-8 gap-y-10 pt-2">
                  {new Array(10).fill("").map((_, idx) => (
                    <Skeleton key={idx} className="h-0 pb-[160%]" />
                  ))}
                </div>
              </div>
            ))}
          </>
        ) : (
          Object.entries(data || ({} as HomeFilms))
            .filter((section) => section[0] !== "Trending")
            .map((section, index) => (
              <div key={index}>
                <h2 className="text-xl text-white font-medium tracking-wider mb-3">
                  {section[0]}
                </h2>

                <ul className="grid grid-cols-sm lg:grid-cols-lg gap-x-8 gap-y-10 pt-2">
                  {section[1]?.slice(0, 10).map((film) => (
                    <li key={film.id}>
                      <FilmItem item={film} />
                    </li>
                  ))}
                </ul>
              </div>
            ))
        )}
      </div>
    </>
  );
};

export default MainHomeFilms;
