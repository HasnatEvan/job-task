const TrendingCard = ({ news }) => {
  return (
    <div
      className="
        relative
        w-[200px]
        h-[300px]
        flex-shrink-0
        overflow-hidden
        cursor-pointer
      "
    >
      <img
        src={news.image}
        alt={news.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute bottom-0 p-3 text-white">
        <h4 className="text-sm font-medium line-clamp-3">
          {news.title}
        </h4>
      </div>
    </div>
  );
};

export default TrendingCard;
