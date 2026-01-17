import { Link } from "react-router-dom";

const TopNews = ({ top_news }) => {

  if (!top_news || top_news.length === 0) {
    return (
      <div className="p-4 bg-yellow-100 text-center">
        No top news found
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 mb-10">

      {/* ================= LEFT BIG (Top 1) ================= */}
      {top_news[0] && (
        <Link
          to={`/news/${top_news[0].slug}`}
          className="relative md:row-span-2 h-[420px] overflow-hidden"
        >
          <img
            src={top_news[0].image}
            alt={top_news[0].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
          <h2 className="absolute bottom-4 left-4 right-4 text-white text-2xl font-bold leading-snug">
            {top_news[0].title}
          </h2>
        </Link>
      )}

      {/* ================= RIGHT TOP (Top 2) ================= */}
      {top_news[1] && (
        <Link
          to={`/news/${top_news[1].slug}`}
          className="relative h-[200px] overflow-hidden"
        >
          <img
            src={top_news[1].image}
            alt={top_news[1].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
          <h3 className="absolute bottom-3 left-3 right-3 text-white text-lg font-semibold">
            {top_news[1].title}
          </h3>
        </Link>
      )}

      {/* ================= RIGHT BOTTOM LEFT (Top 3) ================= */}
      {top_news[2] && (
        <Link
          to={`/news/${top_news[2].slug}`}
          className="relative h-[200px] overflow-hidden"
        >
          <img
            src={top_news[2].image}
            alt={top_news[2].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
          <h3 className="absolute bottom-3 left-3 right-3 text-white text-base font-semibold">
            {top_news[2].title}
          </h3>
        </Link>
      )}

      {/* ================= RIGHT BOTTOM RIGHT (Top 4) ================= */}
      {top_news[3] && (
        <Link
          to={`/news/${top_news[3].slug}`}
          className="relative h-[200px] overflow-hidden"
        >
          <img
            src={top_news[3].image}
            alt={top_news[3].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
          <h3 className="absolute bottom-3 left-3 right-3 text-white text-base font-semibold">
            {top_news[3].title}
          </h3>
        </Link>
      )}

    </div>
  );
};

export default TopNews;
