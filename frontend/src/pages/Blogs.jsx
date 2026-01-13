import { useAuth } from "../context/auth/useAuth";
import { Link } from "react-router-dom";

function Blogs() {
  const { blogs, loading } = useAuth();

  // Hàm hỗ trợ định dạng ngày tháng tiếng Việt
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("vi-VN", options);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Tiêu đề trang */}
        <div className="max-w-3xl mb-12 border-l-8 border-blue-600 pl-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Tất Cả Bài Viết
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Nơi chia sẻ kiến thức về lập trình, hướng dẫn xây dựng hệ thống API
            .NET 8 và những trải nghiệm thực tế trong ngành công nghệ.
          </p>
        </div>

        {/* Trạng thái Loading */}
        {loading ? (
          <div className="flex flex-col justify-center items-center h-64 space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600 border-solid border-gray-200"></div>
            <p className="text-blue-600 font-medium italic">
              Đang tải kiến thức...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogs && blogs.length > 0 ? (
              blogs.map((blog) => (
                <article
                  key={blog._id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col group"
                >
                  <Link
                    to={`/blog/${blog._id}`}
                    className="relative block h-52 overflow-hidden"
                  >
                    {/* Badge Category */}
                    <span className="absolute top-4 left-4 z-10 px-3 py-1 text-[10px] font-bold bg-white/90 text-blue-600 rounded-full shadow-sm uppercase tracking-widest">
                      {blog?.category}
                    </span>

                    <img
                      src={blog?.blogImage?.url}
                      alt={blog?.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                  </Link>

                  <div className="p-6 flex flex-col flex-grow">
                    {/* Ngày đăng */}
                    <div className="text-xs text-gray-400 font-medium mb-3 flex items-center">
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        ></path>
                      </svg>
                      {blog?.createdAt
                        ? formatDate(blog.createdAt)
                        : "13 Tháng 1, 2026"}
                    </div>

                    {/* Tiêu đề */}
                    <Link to={`/blog/${blog._id}`}>
                      <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 hover:text-blue-600 transition-colors leading-snug">
                        {blog?.title}
                      </h2>
                    </Link>

                    {/* Mô tả ngắn (Trích dẫn nội dung) */}
                    <p className="text-gray-500 text-sm line-clamp-3 mb-6 leading-relaxed">
                      {blog?.about}
                    </p>

                    {/* Footer của Card: Tác giả & Link */}
                    <div className="mt-auto pt-5 border-t border-gray-50 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={
                            blog?.adminPhoto ||
                            "https://ui-avatars.com/api/?name=" +
                              blog?.adminName
                          }
                          className="w-8 h-8 rounded-full border border-gray-100"
                          alt="admin"
                        />
                        <span className="text-xs font-bold text-gray-700">
                          {blog?.adminName || "Tác giả"}
                        </span>
                      </div>

                      <Link
                        to={`/blog/${blog._id}`}
                        className="text-blue-600 text-xs font-bold flex items-center group-hover:translate-x-1 transition-transform"
                      >
                        ĐỌC TIẾP
                        <svg
                          className="w-3 h-3 ml-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          ></path>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-full text-center py-20 bg-white rounded-3xl shadow-inner border border-dashed border-gray-200">
                <p className="text-gray-400 text-lg italic">
                  Chưa tìm thấy bài viết nào phù hợp...
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Blogs;
