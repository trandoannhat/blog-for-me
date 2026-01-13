import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

/* ===== Types ===== */
interface BlogImage {
  url: string;
}

interface Blog {
  _id: string;
  title: string;
  category: string;
  blogImage?: BlogImage;
}

/* ===== Component ===== */
const MyBlogs: React.FC = () => {
  const [myBlogs, setMyBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL as string;

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const { data } = await axios.get<Blog[]>(
          `${BACKEND_URL}/api/blogs/my-blog`,
          { withCredentials: true }
        );
        setMyBlogs(data);
      } catch (error) {
        toast.error("Không thể tải danh sách bài viết");
      } finally {
        setLoading(false);
      }
    };

    fetchMyBlogs();
  }, [BACKEND_URL]);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa bài viết này không?"))
      return;

    try {
      const res = await axios.delete(`${BACKEND_URL}/api/blogs/delete/${id}`, {
        withCredentials: true,
      });

      toast.success(res.data?.message || "Đã xóa bài viết thành công");
      setMyBlogs((prev) => prev.filter((blog) => blog._id !== id));
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Không thể xóa bài viết");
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
            {myBlogs.length > 0 ? (
              myBlogs.map((blog) => (
                <div
                  key={blog._id}
                  className="bg-white shadow-md hover:shadow-xl rounded-xl overflow-hidden transition-shadow duration-300 border border-gray-100 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-48">
                    {blog.blogImage?.url ? (
                      <img
                        src={blog.blogImage.url}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                        Không có ảnh
                      </div>
                    )}

                    <div className="absolute top-2 right-2 bg-blue-600 text-white text-[10px] px-2 py-1 rounded uppercase font-bold">
                      {blog.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex-grow">
                    <h4 className="text-lg font-bold text-gray-800 line-clamp-2 mb-4">
                      {blog.title}
                    </h4>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                      <Link
                        to={`/blog/update/${blog._id}`}
                        className="flex-1 mr-2 text-center text-sm font-semibold py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300"
                      >
                        CẬP NHẬT
                      </Link>
                      <button
                        onClick={() => handleDelete(blog._id)}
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
};

export default MyBlogs;
