import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineMenu } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";
import { useAuth } from "../context/AuthProvider";
import axios from "axios";
import toast from "react-hot-toast";

function Navbar() {
  const [show, setShow] = useState(false);
  const { profile, isAuthenticated, setIsAuthenticated } = useAuth();
  const navigateTo = useNavigate();

  const handleLogout = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:4001/api/users/logout",
        { withCredentials: true }
      );
      localStorage.removeItem("jwt");
      toast.success(data.message || "Đăng xuất thành công");
      setIsAuthenticated(false);
      setShow(false);
      navigateTo("/login");
    } catch (error) {
      toast.error("Lỗi đăng xuất");
    }
  };

  return (
    <nav className="shadow-md sticky top-0 z-50 bg-white">
      <div className="flex items-center justify-between container mx-auto px-4 py-3">
        {/* Logo */}
        <Link to="/" className="font-bold text-2xl tracking-tighter">
          Tdn<span className="text-blue-600">Blog</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          <Link to="/" className="hover:text-blue-600 transition duration-300">
            TRANG CHỦ
          </Link>
          <Link
            to="/blogs"
            className="hover:text-blue-600 transition duration-300"
          >
            BÀI VIẾT
          </Link>
          <Link
            to="/creators"
            className="hover:text-blue-600 transition duration-300"
          >
            TÁC GIẢ
          </Link>
          <Link
            to="/about"
            className="hover:text-blue-600 transition duration-300"
          >
            GIỚI THIỆU
          </Link>
          <Link
            to="/contact"
            className="hover:text-blue-600 transition duration-300"
          >
            LIÊN HỆ
          </Link>
        </ul>

        {/* Buttons / Profile */}
        <div className="hidden md:flex items-center space-x-4">
          {isAuthenticated && profile?.user?.role === "admin" && (
            <Link
              to="/dashboard"
              className="border-2 border-blue-600 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white duration-300 px-4 py-1.5 rounded-md"
            >
              QUẢN TRỊ
            </Link>
          )}

          {!isAuthenticated ? (
            <Link
              to="/login"
              className="bg-blue-600 text-white font-semibold hover:bg-blue-700 duration-300 px-5 py-2 rounded-md shadow-md"
            >
              ĐĂNG NHẬP
            </Link>
          ) : (
            <div className="flex items-center space-x-3">
              <img
                src={profile?.user?.photo?.url}
                alt="avatar"
                className="w-10 h-10 rounded-full border border-gray-200 object-cover"
              />
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white font-semibold hover:bg-red-600 duration-300 px-4 py-2 rounded-md text-sm"
              >
                ĐĂNG XUẤT
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden cursor-pointer"
          onClick={() => setShow(!show)}
        >
          {show ? <IoCloseSharp size={28} /> : <AiOutlineMenu size={28} />}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-white transform ${
          show ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out md:hidden z-40`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 text-2xl font-semibold">
          <Link to="/" onClick={() => setShow(false)}>
            TRANG CHỦ
          </Link>
          <Link to="/blogs" onClick={() => setShow(false)}>
            BÀI VIẾT
          </Link>
          <Link to="/creators" onClick={() => setShow(false)}>
            TÁC GIẢ
          </Link>
          <Link to="/about" onClick={() => setShow(false)}>
            GIỚI THIỆU
          </Link>
          <Link to="/contact" onClick={() => setShow(false)}>
            LIÊN HỆ
          </Link>

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-8 py-2 rounded-full"
            >
              ĐĂNG XUẤT
            </button>
          ) : (
            <Link
              to="/login"
              onClick={() => setShow(false)}
              className="bg-blue-600 text-white px-8 py-2 rounded-full"
            >
              ĐĂNG NHẬP
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
