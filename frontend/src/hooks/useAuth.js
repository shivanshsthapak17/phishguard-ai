import { useContext } from "react";
import AuthContext from "../context/authStore";

export default function useAuth() {
  return useContext(AuthContext);
}

