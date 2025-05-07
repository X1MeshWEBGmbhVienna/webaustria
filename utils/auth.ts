// utils/useAuth.ts
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { verifyToken } from "./authMiddleware";

const useAuth = () => {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const token =
      sessionStorage.getItem("token") || localStorage.getItem("token");

    if (token) {
      verifyToken(token)
        .then(() => {
          setIsLoggedIn(true);
        })
        .catch(() => {
          setIsLoggedIn(false);
          router.push("/intern/"); // Redirect to login if token is invalid
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setIsLoggedIn(false);
      setLoading(false);
      router.push("/intern/"); // Redirect to login if no token
    }
  }, [router]);

  return { isLoggedIn, loading };
};

export default useAuth;
