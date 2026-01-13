import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [about, setAbout] = useState("");

  const [blogImage, setBlogImage] = useState("");
  const [blogImagePreview, setBlogImagePreview] = useState("");

  // Lấy URL từ biến môi trường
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

  const handleCreateBlog = async (e) => {
    e.preventDefault();

    // Kiểm tra dữ liệu đầu vào cơ bản
    if (!title || !category || !about || !blogImage) {
      toast.error("Vui lòng điền đầy đủ thông tin và chọn ảnh bài viết!");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("about", about);
    formData.append("blogImage", blogImage);

    try {
      const { data } = await axios.post(
        `${BACKEND_URL}/api/blogs/create`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // console.log(data); // Đã comment log
      toast.success(data.message || "Đăng bài viết thành công!");

      // Reset form sau khi đăng thành công
      setTitle("");
      setCategory("");
      setAbout("");
      setBlogImage("");
      setBlogImagePreview("");
    } catch (error) {
      // console.log(error);
      toast.error(
        error.response?.data?.message || "Đã có lỗi xảy ra khi đăng bài!"
      );
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h3 className="text-3xl font-bold mb-8 text-gray-800 border-l-4 border-blue-600 pl-4">
          Tạo Bài Viết Mới
        </h3>

        <form onSubmit={handleCreateBlog} className="space-y-6">
          {/* Danh mục */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Danh mục
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer"
            >
              <option value="">Chọn danh mục bài viết</option>
              <option value="Devotion">Đời sống & Tâm hồn</option>
              <option value="Sports">Thể thao</option>
              <option value="Coding">Lập trình</option>
              <option value="Entertainment">Giải trí</option>
              <option value="Business">Kinh doanh</option>
            </select>
          </div>

          {/* Tiêu đề */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Tiêu đề bài viết
            </label>
            <input
              type="text"
              placeholder="Ví dụ: Lộ trình học React cho người mới bắt đầu..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          {/* Hình ảnh bài viết */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Ảnh bìa bài viết
            </label>
            <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer relative overflow-hidden">
              <img
                src={
                  blogImagePreview
                    ? `${blogImagePreview}`
                    : "https://via.placeholder.com/800x400?text=Chọn+ảnh+bài+viết"
                }
                alt="Preview"
                className="w-full max-h-64 object-cover rounded-lg shadow-sm mb-4"
              />
              <input
                type="file"
                onChange={changePhotoHandler}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <p className="text-sm text-gray-500">
                Nhấn để tải lên hoặc kéo thả ảnh vào đây
              </p>
            </div>
          </div>

          {/* Nội dung */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Nội dung bài viết
            </label>
            <textarea
              rows="8"
              placeholder="Chia sẻ những suy nghĩ hoặc kiến thức của bạn tại đây..."
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          {/* Nút đăng bài */}
          <button
            type="submit"
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200 transition-all duration-300 transform active:scale-[0.98]"
          >
            XUẤT BẢN BÀI VIẾT
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateBlog;
