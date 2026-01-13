import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

function UpdateBlog() {
  const navigateTo = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [about, setAbout] = useState("");
  const [blogImage, setBlogImage] = useState("");
  const [blogImagePreview, setBlogImagePreview] = useState("");

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const changePhotoHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setBlogImagePreview(reader.result);
        setBlogImage(file);
      };
    }
  };

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(
          `${BACKEND_URL}/api/blogs/single-blog/${id}`,
          { withCredentials: true }
        );
        setTitle(data?.title);
        setCategory(data?.category);
        setAbout(data?.about);
        setBlogImage(data?.blogImage?.url);
      } catch (error) {
        toast.error("Không thể tải thông tin bài viết!");
      }
    };
    fetchBlog();
  }, [id, BACKEND_URL]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("about", about);

    // Chỉ gửi blogImage nếu nó là một File (người dùng đã chọn ảnh mới)
    if (blogImage instanceof File) {
      formData.append("blogImage", blogImage);
    }

    try {
      const { data } = await axios.put(
        `${BACKEND_URL}/api/blogs/update/${id}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      toast.success(data.message || "Cập nhật bài viết thành công!");
      navigateTo("/dashboard"); // Quay lại dashboard sau khi update
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Vui lòng kiểm tra lại các trường!"
      );
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h3 className="text-3xl font-bold mb-8 text-gray-800 border-l-4 border-blue-600 pl-4 uppercase">
          Cập nhật bài viết
        </h3>

        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 uppercase">
              Danh mục
            </label>
            <select
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Chọn danh mục</option>
              <option value="Devotion">Đời sống</option>
              <option value="Sports">Thể thao</option>
              <option value="Coding">Lập trình</option>
              <option value="Entertainment">Giải trí</option>
              <option value="Business">Kinh doanh</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 uppercase">
              Tiêu đề chính
            </label>
            <input
              type="text"
              placeholder="NHẬP TIÊU ĐỀ BÀI VIẾT"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 uppercase">
              Ảnh bài viết
            </label>
            <div className="relative group">
              <img
                src={blogImagePreview || blogImage || "/imgPL.webp"}
                alt="Blog Preview"
                className="w-full h-64 object-cover rounded-xl shadow-md mb-4 border border-gray-100"
              />
              <div className="flex flex-col space-y-2">
                <input
                  type="file"
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  onChange={changePhotoHandler}
                />
                <p className="text-xs text-gray-400 italic">
                  * Để trống nếu bạn không muốn thay đổi ảnh hiện tại
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 uppercase">
              Nội dung bài viết
            </label>
            <textarea
              rows="8"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Nội dung bài viết nên có ít nhất 200 ký tự..."
              value={about}
              onChange={(e) => setAbout(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200 transition-all duration-300 transform active:scale-[0.98]"
          >
            CẬP NHẬT BÀI VIẾT
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateBlog;
