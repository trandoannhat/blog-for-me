import React from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      access_key: "c660c9ce-c6f9-41f7-aa0f-8a24ea887b94", // Lưu ý: Nên để key này vào file .env
      name: data.username,
      email: data.email,
      message: data.message,
    };
    try {
      await axios.post("https://api.web3forms.com/submit", userInfo);
      toast.success("Gửi tin nhắn thành công!");
    } catch (error) {
      toast.error("Đã có lỗi xảy ra, vui lòng thử lại sau.");
    }
  };

  return (
    <div>
      <div className="bg-gray-50 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full space-y-8 bg-white p-10 rounded-lg shadow-lg border border-gray-100">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Liên Hệ Với Chúng Tôi
            </h2>
            <p className="mt-2 text-gray-600">
              Chúng tôi luôn sẵn sàng lắng nghe ý kiến từ bạn.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-8">
            {/* Cột trái: Form liên hệ */}
            <div className="w-full md:w-1/2">
              <h3 className="text-lg font-medium text-gray-700 mb-4">
                Gửi tin nhắn cho chúng tôi
              </h3>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Họ và tên của bạn"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    {...register("username", {
                      required: "Vui lòng nhập tên của bạn",
                    })}
                  />
                  {errors.username && (
                    <span className="text-sm text-red-500 font-medium">
                      {errors.username.message}
                    </span>
                  )}
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Địa chỉ Email"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    {...register("email", {
                      required: "Vui lòng nhập email",
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: "Email không đúng định dạng",
                      },
                    })}
                  />
                  {errors.email && (
                    <span className="text-sm text-red-500 font-medium">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                <div>
                  <textarea
                    placeholder="Nội dung tin nhắn..."
                    rows="4"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    {...register("message", {
                      required: "Vui lòng nhập nội dung tin nhắn",
                    })}
                  />
                  {errors.message && (
                    <span className="text-sm text-red-500 font-medium">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 font-bold duration-300 shadow-md transform active:scale-95"
                  >
                    Gửi Ngay
                  </button>
                </div>
              </form>
            </div>

            {/* Cột phải: Thông tin liên hệ */}
            <div className="w-full md:w-1/2 bg-gray-50 p-6 rounded-xl">
              <h3 className="text-lg font-medium text-gray-700 mb-6">
                Thông tin liên hệ
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <FaPhone className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Điện thoại</p>
                    <p className="text-gray-600">+84 123 456 789</p>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="bg-pink-100 p-3 rounded-full">
                    <FaEnvelope className="text-pink-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Email</p>
                    <p className="text-gray-600">hotro@blogcuaban.com</p>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <FaMapMarkerAlt className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Địa chỉ</p>
                    <p className="text-gray-600">
                      Quận 1, TP. Hồ Chí Minh, Việt Nam
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
