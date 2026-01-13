export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "user";

  photo?: {
    url: string;
  };

  phone?: string;
  education?: string;
}
