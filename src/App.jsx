import { Toaster } from "@/components/ui/sonner";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import PageNotFound from "./lib/PageNotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

import AppLayout from "./components/layout/AppLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import RequireAuth from "./components/admin/RequireAuth";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminJobsList from "./pages/admin/AdminJobsList";
import AdminJobForm from "./pages/admin/AdminJobForm";
import AdminApplicationsList from "./pages/admin/AdminApplicationsList";

function App() {
  return (
    <QueryClientProvider client={queryClientInstance}>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<RequireAuth />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="jobs" replace />} />
              <Route path="jobs" element={<AdminJobsList />} />
              <Route path="jobs/new" element={<AdminJobForm />} />
              <Route path="jobs/:id/edit" element={<AdminJobForm />} />
              <Route path="applications" element={<AdminApplicationsList />} />
            </Route>
          </Route>
        </Routes>
      </Router>
      <Toaster richColors />
    </QueryClientProvider>
  );
}

export default App;
