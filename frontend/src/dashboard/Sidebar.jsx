import React, { useState } from "react";
import { useAuth } from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CiMenuBurger } from "react-icons/ci";
import { BiSolidLeftArrowAlt } from "react-icons/bi";
import {
  AiOutlineHome,
  AiOutlineLogout,
  AiOutlinePlusCircle,
  AiOutlineUser,
  AiOutlineFileText,
} from "react-icons/ai";
import toast from "react-hot-toast";

function Sidebar({ setComponent }) {
  const { profile, setIsAuthenticated, setProfile } = useAuth();
  const navigateTo = useNavigate();
  const [show, setShow] = useState(false);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const handleComponents = (value) => {
    setComponent(value);
    setShow(false); // Đóng sidebar sau khi chọn trên mobile
  };

  const gotoHome = () => {
    navigateTo("/");
  };

  const handleLogout = async () => {
    try {
      const { data } = await axios.get(`${BACKEND_URL}/api/users/logout`, {
        withCredentials: true,
      });
      toast.success(data.message || "Đã đăng xuất thành công!");
      localStorage.removeItem("jwt");
      setIsAuthenticated(false);
      setProfile(null);
      navigateTo("/"); // Điều hướng về trang chủ theo yêu cầu của bạn
    } catch (error) {
      // console.log(error);
      toast.error(error.response?.data?.message || "Lỗi khi đăng xuất");
    }
  };

  return (
    <>
      {/* Nút mở Menu trên Mobile */}
      <div
        className="sm:hidden fixed top-4 left-4 z-[60] bg-white p-2 rounded-md shadow-md cursor-pointer"
        onClick={() => setShow(!show)}
      >
        <CiMenuBurger className="text-2xl text-blue-600" />
      </div>

      {/* Sidebar Container */}
      <div
        className={`w-64 h-screen shadow-2xl fixed top-0 left-0 bg-white z-50 transition-transform duration-300 ease-in-out border-r border-gray-100 sm:translate-x-0 ${
          show ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Nút đóng Menu trên Mobile */}
        <div
          className="sm:hidden absolute top-4 right-4 cursor-pointer text-gray-500 hover:text-red-500"
          onClick={() => setShow(!show)}
        >
          <BiSolidLeftArrowAlt className="text-3xl" />
        </div>

        {/* Thông tin User */}
        <div className="py-10 text-center border-b border-gray-50 mb-6">
          <img
            className="w-20 h-20 rounded-full mx-auto mb-3 object-cover border-4 border-blue-50 shadow-sm"
            src={profile?.photo?.url || "https://via.placeholder.com/150"}
            alt="Avatar"
          />
          <p className="text-lg font-bold text-gray-800">
            {profile?.name || "Người dùng"}
          </p>
          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full uppercase font-semibold">
            {profile?.role}
          </span>
        </div>

        {/* Danh sách Menu */}
        <nav className="flex flex-col space-y-2 px-4">
          <button
            onClick={() => handleComponents("My Blogs")}
            className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition duration-200 font-medium"
          >
            <AiOutlineFileText className="text-xl" />
            <span>BÀI VIẾT CỦA TÔI</span>
          </button>

          <button
            onClick={() => handleComponents("Create Blog")}
            className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition duration-200 font-medium"
          >
            <AiOutlinePlusCircle className="text-xl" />
            <span>TẠO BÀI VIẾT</span>
          </button>

          <button
            onClick={() => handleComponents("My Profile")}
            className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition duration-200 font-medium"
          >
            <AiOutlineUser className="text-xl" />
            <span>HỒ SƠ CỦA TÔI</span>
          </button>

          <div className="pt-4 mt-4 border-t border-gray-50">
            <button
              onClick={gotoHome}
              className="flex items-center space-x-3 px-4 py-3 w-full text-gray-600 hover:bg-gray-100 rounded-xl transition duration-200 font-medium"
            >
              <AiOutlineHome className="text-xl" />
              <span>TRANG CHỦ</span>
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-4 py-3 w-full text-red-500 hover:bg-red-50 rounded-xl transition duration-200 font-medium mt-2"
            >
              <AiOutlineLogout className="text-xl" />
              <span>ĐĂNG XUẤT</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Overlay khi mở sidebar trên Mobile */}
      {show && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 sm:hidden"
          onClick={() => setShow(false)}
        />
      )}
    </>
  );
}

export default Sidebar;
