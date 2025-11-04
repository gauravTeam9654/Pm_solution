"use client";
import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        loading: false,
        error: null,
      };
    case "LOGIN_FAIL":
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: action.payload?.error || "Authentication failed",
      };
    case "LOGOUT":
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("token_expiry");
      }
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      };
    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };
    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const router = useRouter();
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: true,
    error: null,
  });

  const checkTokenExpiry = useCallback(() => {
    const expiry = localStorage.getItem("token_expiry");
    if (expiry && Date.now() > parseInt(expiry)) {
      dispatch({ type: "LOGOUT" });
      return true;
    }
    return false;
  }, []);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("token");
      if (token && !checkTokenExpiry()) {
        dispatch({ type: "SET_LOADING", payload: true });
        await verifyToken(token);
      } else {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    initializeAuth();

    // Set up periodic token expiry check (every 5 minutes)
    const interval = setInterval(checkTokenExpiry, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [checkTokenExpiry]);

  const verifyToken = async (token) => {
    try {
      const response = await fetch(
        "https://katchintech.com/api/api/auth/verify",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        const user = await response.json();
        // Set token expiry to 30 days from now
        const expiryTime = Date.now() + 30 * 24 * 60 * 60 * 1000;
        localStorage.setItem("token_expiry", expiryTime.toString());
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: { user, token },
        });
      } else {
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          localStorage.removeItem("token_expiry");
          dispatch({ type: "LOGOUT" });
        }
        dispatch({
          type: "LOGIN_FAIL",
          payload: { error: "Invalid or expired token" },
        });
      }
    } catch (error) {
      console.error("Token verification error:", error);
      localStorage.removeItem("token");
      localStorage.removeItem("token_expiry");
      dispatch({
        type: "LOGIN_FAIL",
        payload: { error: "Failed to verify token" },
      });
    }
  };

  const login = async (email, password) => {
    try {
      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });

      const response = await fetch(
        "https://katchintech.com/api/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        // Set token expiry to 30 days from now
        const expiryTime = Date.now() + 30 * 24 * 60 * 60 * 1000;
        localStorage.setItem("token_expiry", expiryTime.toString());
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: { user: data.user, token: data.token },
        });
        return { success: true };
      } else {
        dispatch({
          type: "LOGIN_FAIL",
          payload: { error: data.message || "Login failed" },
        });
        return { success: false, message: data.message || "Login failed" };
      }
    } catch (error) {
      console.error("Login error:", error);
      dispatch({
        type: "LOGIN_FAIL",
        payload: { error: "Network error during login" },
      });
      return { success: false, message: "Network error during login" };
    }
  };

  const logout = useCallback(() => {
    dispatch({ type: "LOGOUT" });
    router.push("/login");
  }, [router]);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        checkTokenExpiry,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
