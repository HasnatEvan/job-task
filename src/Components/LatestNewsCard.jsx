const LatestNewsCard = ({ news }) => {
  return (
    <div className="cursor-pointer group w-full">
      
      {/* IMAGE */}
      <div className="overflow-hidden rounded-md">
        <img
          src={news.image}
          alt={news.title}
          className="
            w-full 
            h-44 sm:h-48 md:h-36
            object-cover 
            transition duration-300 
            group-hover:scale-105
          "
        />
      </div>

      {/* CONTENT */}
      <div className="mt-3">
        <h4
          className="
            text-sm md:text-[13px] 
            font-semibold 
            leading-snug 
            line-clamp-3
          "
        >
          {news.title}
        </h4>

        {news.short_description && (
          <p
            className="
              text-xs 
              text-gray-600 
              mt-2 
              line-clamp-2
            "
          >
            {news.short_description}
          </p>
        )}
      </div>
    </div>
  );
};

export default LatestNewsCard;
