import api from "../../Config/axiosInstance";

// const AUTH_URL = "/auth";

export const authService = {
  getPublicKey: () => api.get("/auth/public-key").then((r) => r.data),

  login: (payload) =>
    Promise.resolve({
      employee: {
        empCode: "USER/FS/001",
        samAccountName: payload.samAccountName,
        employeeName: payload.samAccountName,
        email: payload.samAccountName + "@company.com",
        role: "USER",
        designation: "Software Developer",
        status: true
      },
      menus: [
        { moduleName: "Home", url: "/home" },
        { moduleName: "Chat", url: "/chat" },
        { moduleName: "History", url: "/history" },
        { moduleName: "Document", url: "/document" }
      ],
      token: "mock-token-" + Date.now()
    }),

  logout: () =>
    Promise.resolve({ message: "Logged out successfully" })
};
