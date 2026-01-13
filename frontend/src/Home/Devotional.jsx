import React from "react";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";

function Devotional() {
  const { blogs, loading } = useAuth();

  // Lọc các bài viết thuộc danh mục "Devotion" hoặc "Tâm hồn" tùy theo backend của bạn
  const devotionalBlogs = blogs?.filter((blog) => blog.category === "Devotion");

  // console.log(devotionalBlogs); // Đã comment phần log theo yêu cầu

  return (
    <div className="bg-white py-10">
      <div className="container mx-auto px-4">
        {/* Tiêu đề & Mô tả */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl font-bold text-gray-800 mb-4 border-l-4 border-yellow-500 pl-4">
            Góc Tâm Hồn & Đời Sống
          </h1>
          <p className="text-gray-600 max-w-3xl">
            Nơi chia sẻ những giá trị tinh thần, niềm tin và những trải nghiệm
            sâu sắc trong cuộc sống. Cùng khám phá những câu chuyện truyền cảm
            hứng để tìm thấy sự bình yên giữa nhịp sống hối hả.
          </p>
        </div>

        {/* Danh sách bài viết */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {!loading ? (
            devotionalBlogs && devotionalBlogs.length > 0 ? (
              devotionalBlogs.map((blog) => (
                <Link
                  to={`/blog/${blog._id}`}
                  key={blog._id}
                  className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
                >
                  {/* Ảnh nền bài viết */}
                  <div className="h-64 md:h-72">
                    <img
                      src={blog?.blogImage?.url}
                      alt={blog?.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* Lớp phủ Gradient mượt hơn */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                  {/* Nội dung text đè lên */}
                  <div className="absolute bottom-0 p-6 w-full">
                    <span className="text-[10px] uppercase tracking-widest text-yellow-400 font-bold bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
                      {blog?.category}
                    </span>
                    <h2 className="text-xl font-semibold text-white mt-3 leading-tight group-hover:text-yellow-200 transition-colors">
                      {blog?.title}
                    </h2>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-gray-400 italic">
                Hiện tại chưa có bài viết nào trong mục này.
              </div>
            )
          ) : (
            <div className="col-span-full flex justify-center items-center h-40">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500"></div>
              <span className="ml-3 text-gray-500 italic">
                Đang tải cảm hứng...
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Devotional;
