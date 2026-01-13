import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function MyBlogs() {
  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lấy URL từ biến môi trường
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const { data } = await axios.get(`${BACKEND_URL}/api/blogs/my-blog`, {
          withCredentials: true,
        });
        // console.log(data); // Đã comment log
        setMyBlogs(data);
      } catch (error) {
        // console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyBlogs();
  }, [BACKEND_URL]);

  const handleDelete = async (id) => {
    // Thêm xác nhận trước khi xóa để an toàn
    if (window.confirm("Bạn có chắc chắn muốn xóa bài viết này không?")) {
      try {
        const res = await axios.delete(
          `${BACKEND_URL}/api/blogs/delete/${id}`,
          {
            withCredentials: true,
          }
        );
        toast.success(res.data.message || "Đã xóa bài viết thành công");
        setMyBlogs((prevBlogs) => prevBlogs.filter((blog) => blog._id !== id));
      } catch (error) {
        toast.error(error.response?.data?.message || "Không thể xóa bài viết");
      }
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-8 text-gray-800 border-l-4 border-blue-600 pl-4">
          Bài Viết Của Tôi
        </h1>

        {loading ? (
          <div className="flex justify-center py-20 italic text-gray-500 animate-pulse">
            Đang tải danh sách bài viết...
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {myBlogs && myBlogs.length > 0 ? (
              myBlogs.map((element) => (
                <div
                  className="bg-white shadow-md hover:shadow-xl rounded-xl overflow-hidden transition-shadow duration-300 border border-gray-100 flex flex-col"
                  key={element._id}
                >
                  {/* Hình ảnh */}
                  <div className="relative h-48">
                    {element?.blogImage ? (
                      <img
                        src={element?.blogImage.url}
                        alt={element.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                        Không có ảnh
                      </div>
                    )}
                    <div className="absolute top-2 right-2 bg-blue-600 text-white text-[10px] px-2 py-1 rounded uppercase font-bold">
                      {element.category}
                    </div>
                  </div>

                  {/* Nội dung */}
                  <div className="p-5 flex-grow">
                    <h4 className="text-lg font-bold text-gray-800 line-clamp-2 mb-4">
                      {element.title}
                    </h4>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                      <Link
                        to={`/blog/update/${element._id}`}
                        className="flex-1 mr-2 text-center text-sm font-semibold py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300"
                      >
                        CẬP NHẬT
                      </Link>
                      <button
                        onClick={() => handleDelete(element._id)}
                        className="flex-1 ml-2 text-center text-sm font-semibold py-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors duration-300"
                      >
                        XÓA
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <p className="text-gray-500 text-lg mb-4">
                  Bạn chưa đăng bài viết nào để hiển thị!
                </p>
                <Link
                  to="/dashboard"
                  className="text-blue-600 font-bold hover:underline"
                >
                  Đăng bài ngay bây giờ
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBlogs;
