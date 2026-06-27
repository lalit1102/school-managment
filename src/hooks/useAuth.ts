import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { setCredentials, clearCredentials } from "@/store/slices/authSlice";
import { User } from "@/types/auth.types";

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((s: RootState) => s.auth);

  const login = (user: User) => dispatch(setCredentials(user));
  const logout = () => dispatch(clearCredentials());

  return { ...auth, login, logout };
}
