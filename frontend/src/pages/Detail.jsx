import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams, Link } from "react-router-dom";

function Detail() {
  const { id } = useParams();
  const [blog, setBlog] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:4001/api/blogs/single-blog/${id}`,
          {
            withCredentials: true,
            headers: { "Content-Type": "application/json" },
          }
        );
        setBlog(data);
      } catch (error) {
        console.log(error);
        toast.error("Không thể tải nội dung bài viết");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Thanh điều hướng phụ */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-3">
          <Link
            to="/blogs"
            className="text-blue-600 hover:underline text-sm font-medium flex items-center"
          >
            ← Quay lại danh sách bài viết
          </Link>
        </div>
      </div>

      <article className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Category & Title */}
        <div className="text-center mb-10">
          <span className="text-blue-600 uppercase text-xs font-bold tracking-widest bg-blue-50 px-3 py-1 rounded-full">
            {blog?.category}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mt-6 mb-8 text-gray-900 leading-tight">
            {blog?.title}
          </h1>

          {/* Author Info */}
          <div className="flex items-center justify-center space-x-4">
            <img
              src={blog?.adminPhoto}
              alt={blog?.adminName}
              className="w-12 h-12 rounded-full ring-2 ring-blue-100"
            />
            <div className="text-left">
              <p className="text-gray-900 font-bold leading-none">
                {blog?.adminName}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Đăng ngày 13 Tháng 1, 2026
              </p>
            </div>
          </div>
        </div>

        {/* Featured Image - Để kích thước lớn ở trung tâm */}
        {blog?.blogImage && (
          <div className="mb-12">
            <img
              src={blog?.blogImage?.url}
              alt={blog?.title}
              className="w-full h-auto rounded-3xl shadow-2xl object-cover max-h-[600px]"
            />
          </div>
        )}

        {/* Blog Content */}
        <div className="max-w-2xl mx-auto">
          <div className="prose prose-lg prose-blue text-gray-700 leading-relaxed whitespace-pre-line text-justify">
            {blog?.about}
          </div>

          {/* Footer bài viết */}
          <div className="mt-16 pt-8 border-t border-gray-100 text-center">
            <p className="text-gray-400 text-sm italic">
              Cảm ơn bạn đã đọc bài viết này!
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

export default Detail;
