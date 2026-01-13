import axios from "axios";
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { UserProfile } from "../../types/auth";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL as string;

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("jwt");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await axios.get(
          `${BACKEND_URL}/api/users/my-profile`,
          {
            withCredentials: true,
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setProfile(data.user);
        setIsAuthenticated(true);
      } catch {
        localStorage.removeItem("jwt");
        setProfile(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [BACKEND_URL]);

  return (
    <AuthContext.Provider
      value={{
        profile,
        setProfile,
        isAuthenticated,
        setIsAuthenticated,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
