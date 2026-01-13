import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const BlogContext = createContext<any>(null);

export const BlogProvider = ({ children }: { children: React.ReactNode }) => {
  const [blogs, setBlogs] = useState([]);
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL as string;

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/api/blogs/all-blogs`)
      .then((res) => setBlogs(res.data));
  }, [BACKEND_URL]);

  return (
    <BlogContext.Provider value={{ blogs, setBlogs }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlogs = () => useContext(BlogContext);
