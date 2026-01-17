import { useEffect, useRef, useState } from "react";
import axios from "axios";

import TrendingCard from "../../Components/TrendingCard";
import LatestNewsCard from "../../Components/LatestNewsCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import TopNews from "../../Components/TopNews";

const CARD_WIDTH = 236;

const Home = () => {
  const [data, setData] = useState(null);
  const sliderRef = useRef(null);
  const [pause, setPause] = useState(false);

  // ================= FETCH API =================
  useEffect(() => {
    axios
      .get("https://news-server.ubautomation.com/api/v1/home")
      .then((res) => setData(res.data.data))
      .catch(console.error);
  }, []);

  // ================= AUTO SLIDE =================
  useEffect(() => {
    if (!sliderRef.current) return;

    const interval = setInterval(() => {
      if (!pause) {
        sliderRef.current.scrollBy({
          left: CARD_WIDTH,
          behavior: "smooth",
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [pause]);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -CARD_WIDTH, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: CARD_WIDTH, behavior: "smooth" });
  };

  if (!data) return <p className="text-center mt-10">Loading...</p>;

  const { top_news, latest_news, trending_news } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">

      {/* ================= TOP NEWS ================= */}
      <TopNews top_news={top_news.slice(0, 4)} />

      {/* ================= LATEST NEWS ================= */}
      <h3 className="text-xl font-bold my-6">Latest News</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {latest_news.slice(0, 4).map((item) => (
          <LatestNewsCard key={item.id} news={item} />
        ))}
      </div>

      {/* ================= TRENDING NEWS ================= */}
      <h3 className="text-xl font-bold my-8 text-center">
        Trending News
      </h3>

      <div className="relative w-full overflow-hidden">

        {/* LEFT ARROW */}
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-30
                     bg-white/90 w-8 h-8 flex items-center justify-center shadow"
        >
          <FaChevronLeft />
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-30
                     bg-white/90 w-8 h-8 flex items-center justify-center shadow"
        >
          <FaChevronRight />
        </button>

        {/* SLIDER */}
        <div
          ref={sliderRef}
          onMouseEnter={() => setPause(true)}
          onMouseLeave={() => setPause(false)}
          className="flex gap-3 overflow-x-hidden scroll-smooth no-scrollbar"
        >
          {trending_news.map((item) => (
            <TrendingCard key={item.id} news={item} />
          ))}
        </div>
      </div>

    </div>
  );
};

export default Home;
