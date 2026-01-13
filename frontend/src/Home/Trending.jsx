import { useAuth } from "../context/auth/useAuth";
import { Link } from "react-router-dom";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

function Trending() {
  const { blogs, loading } = useAuth();

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4, // Giảm xuống 4 để card trông thoáng hơn
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <div className="container mx-auto px-4 my-10">
      <h1 className="text-2xl font-bold mb-6 border-l-4 border-blue-600 pl-3">
        Xu Hướng Hiện Nay
      </h1>

      {!loading && blogs && blogs.length > 0 ? (
        <Carousel
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={3000}
          keyBoardControl={true}
          showDots={false}
          removeArrowOnDeviceType={["tablet", "mobile"]}
        >
          {blogs.slice(0, 6).map((element) => (
            <div
              key={element._id}
              className="p-2" // Thêm padding ngoài để các card không dính sát nhau
            >
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                <Link to={`/blog/${element._id}`}>
                  {/* Ảnh bài viết */}
                  <div className="relative">
                    <img
                      src={element?.blogImage?.url}
                      alt={element?.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-blue-600/90 text-white px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                      {element?.category}
                    </div>
                  </div>

                  {/* Nội dung card */}
                  <div className="p-4 flex flex-col justify-between h-40">
                    <h2 className="text-md font-bold text-gray-800 line-clamp-2 hover:text-blue-600 transition-colors">
                      {element?.title}
                    </h2>

                    <div className="flex items-center mt-4">
                      <img
                        src={element?.adminPhoto}
                        alt="author"
                        className="w-8 h-8 rounded-full object-cover border border-blue-100"
                      />
                      <div className="ml-3 overflow-hidden">
                        <p className="text-sm font-medium text-gray-700 truncate">
                          {element?.adminName}
                        </p>
                        <p className="text-[10px] text-gray-400">Tác giả</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </Carousel>
      ) : (
        <div className="flex justify-center items-center py-20 text-gray-400 italic">
          <div className="animate-pulse">Đang tải các bài viết xu hướng...</div>
        </div>
      )}
    </div>
  );
}

export default Trending;
