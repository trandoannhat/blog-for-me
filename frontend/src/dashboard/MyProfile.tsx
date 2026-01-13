import React from "react";
import { useAuth } from "../context/auth/useAuth";

/* ===== Types ===== */
interface UserPhoto {
  url: string;
}

interface UserProfile {
  name: string;
  email: string;
  role: "admin" | "user";
  phone?: string;
  education?: string;
  photo?: UserPhoto;
}

/* ===== Component ===== */
const MyProfile: React.FC = () => {
  const { profile } = useAuth() as { profile: UserProfile | null };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden max-w-md w-full border border-gray-100">
        {/* Header / Cover */}
        <div className="relative h-40 bg-gradient-to-r from-blue-500 to-indigo-600">
          <div className="absolute inset-0 opacity-20">
            {profile?.photo?.url && (
              <img
                src={profile.photo.url}
                className="w-full h-full object-cover blur-sm"
                alt="cover-blur"
              />
            )}
          </div>

          {/* Avatar */}
          <div className="absolute inset-x-0 bottom-0 transform translate-y-1/2 flex justify-center">
            <div className="p-1 bg-white rounded-full shadow-xl">
              <img
                src={profile?.photo?.url ?? "https://via.placeholder.com/150"}
                alt="avatar"
                className="w-28 h-28 rounded-full object-cover border-4 border-white"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-16 pb-10 px-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            {profile?.name}
          </h2>

          <span className="inline-block mt-2 px-4 py-1 bg-blue-100 text-blue-600 text-xs font-bold rounded-full uppercase tracking-widest">
            {profile?.role === "admin" ? "Quản trị viên" : "Thành viên"}
          </span>

          <div className="mt-8 space-y-4 text-left border-t border-gray-50 pt-6">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm font-medium">Email:</span>
              <span className="text-gray-700 font-semibold">
                {profile?.email}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm font-medium">
                Số điện thoại:
              </span>
              <span className="text-gray-700 font-semibold">
                {profile?.phone || "Chưa cập nhật"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm font-medium">
                Học vấn:
              </span>
              <span className="text-gray-700 font-semibold">
                {profile?.education || "N/A"}
              </span>
            </div>
          </div>

          <div className="mt-8">
            <button className="w-full py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-900 transition-all duration-300 shadow-lg shadow-gray-200">
              CHỈNH SỬA HỒ SƠ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
