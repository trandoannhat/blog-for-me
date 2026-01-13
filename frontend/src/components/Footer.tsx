import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { BsYoutube } from "react-icons/bs";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <>
      <footer className="border-t py-12 bg-gray-50 mt-20">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-6">
          {/* Cột 1: Giới thiệu ngắn */}
          <div className="text-center md:text-start">
            <h2 className="text-lg font-bold mb-4 text-gray-800 uppercase tracking-wider">
              Khám phá
            </h2>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/blogs"
                  className="text-gray-500 hover:text-blue-600 transition duration-300"
                >
                  Bài viết mới nhất
                </Link>
              </li>
              <li>
                <Link
                  to="/creators"
                  className="text-gray-500 hover:text-blue-600 transition duration-300"
                >
                  Đội ngũ tác giả
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-blue-600 transition duration-300"
                >
                  Tài liệu lập trình
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 2: Hỗ trợ */}
          <div className="text-center md:text-start">
            <h2 className="text-lg font-bold mb-4 text-gray-800 uppercase tracking-wider">
              Hỗ trợ
            </h2>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/contact"
                  className="text-gray-500 hover:text-blue-600 transition duration-300"
                >
                  Liên hệ quảng cáo
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-blue-600 transition duration-300"
                >
                  Chính sách bảo mật
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-blue-600 transition duration-300"
                >
                  Điều khoản dịch vụ
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 3: Liên kết nhanh */}
          <div className="text-center md:text-start">
            <h2 className="text-lg font-bold mb-4 text-gray-800 uppercase tracking-wider">
              Về tôi
            </h2>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-gray-500 hover:text-blue-600 transition duration-300"
                >
                  Tiểu sử tác giả
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-500 hover:text-blue-600 transition duration-300"
                >
                  Dự án cá nhân
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 4: Newsletter */}
          <div className="text-center md:text-start">
            <h2 className="text-lg font-bold mb-4 text-gray-800 uppercase tracking-wider">
              Bản tin
            </h2>
            <p className="text-gray-500 text-sm mb-4">
              Nhận thông báo về bài viết mới nhất sớm nhất.
            </p>
            <div className="flex items-center">
              <input
                type="email"
                placeholder="Email của bạn..."
                className="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
              />
              <button
                type="button"
                className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 transition duration-300 text-sm font-semibold"
              >
                Gửi
              </button>
            </div>
          </div>
        </div>
      </footer>

      <div className="container mx-auto py-8 flex flex-col md:flex-row justify-between items-center px-6 border-t border-gray-100">
        <div className="text-2xl font-bold flex items-center tracking-tighter cursor-default">
          Tdn<span className="text-blue-600 ml-0.5">Blog</span>
        </div>

        <div className="text-gray-400 text-sm mt-4 md:mt-0 font-light italic">
          <p>
            &copy; {new Date().getFullYear()} TdnBlog. Được thiết kế bởi{" "}
            <span className="text-gray-700 font-semibold not-italic">
              nhatdev
            </span>
          </p>
        </div>

        <div className="mt-6 md:mt-0 flex space-x-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-black transition duration-300 transform hover:-translate-y-1"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-red-600 transition duration-300 transform hover:-translate-y-1"
          >
            <BsYoutube size={22} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-700 transition duration-300 transform hover:-translate-y-1"
          >
            <FaLinkedin size={22} />
          </a>
        </div>
      </div>
    </>
  );
};

export default Footer;
