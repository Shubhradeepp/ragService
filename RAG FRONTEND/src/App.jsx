import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Suspense, lazy } from "react";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ProtectedRoute from "./Config/ProtectedRoute";
import PublicRoute from "./Config/PublicRoute";
import PublicLayout from "./Config/Layout/PublicLayout";
import AppLayout from "./Config/Layout/AppLayout";

const Login = lazy(() => import("./Pages/Login/LoginPage"));
const Home = lazy(() => import("./Pages/Home/Home"));
const Chat = lazy(() => import("./Pages/Chat/Chat"));
const History = lazy(() => import("./Pages/History/History"));
const Document = lazy(() => import("./Pages/Document/Document"));


export default function App() {
  const isAuthenticated = useSelector((state) => state.login.isAuthenticated);
  const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);

    return null;
  };
  return (
    <Router>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<ScrollToTop />} />

          {/* ROOT REDIRECT */}
          <Route
            path="/"
            element={
              <Navigate to={isAuthenticated ? "/home" : "/login"} replace />
            }
          />

          {/* PUBLIC ROUTES — authenticated users bounced to /home */}
          <Route element={<PublicRoute />}>
            <Route element={<PublicLayout />}>
              <Route path="/login" element={<Login />} />
            </Route>
          </Route>

          {/* PROTECTED ROUTES — unauthenticated users bounced to /login */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/home" element={<Home />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/history" element={<History />} />
              <Route path="/document" element={<Document />} />

              {/* Admin-only */}
              <Route element={<ProtectedRoute roles={["admin"]} />}>
                {/* <Route path="/showcase" element={<ShowcasePage />} /> */}
              </Route>
            </Route>
          </Route>

          {/* CATCH-ALL */}
          <Route
            path="*"
            element={
              <Navigate to={isAuthenticated ? "/home" : "/login"} replace />
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}
