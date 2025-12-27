import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import ErrorBoundary from "./assets/components/ErrorBoundary";
import DashboardLayout from "./assets/components/Layouts/DashboardLayout";
import AuthLayout from "./assets/components/Layouts/AuthLayout";
import Login from "./assets/components/Pages/Login";
import NotFound from "./assets/components/Pages/NotFound";
import Home from "./assets/components/Pages/Home";
import AssignedComplaints from "./assets/components/Pages/AssignedComplaints";
import RaisedComplaints from "./assets/components/Pages/RaisedComplaints";
import AllComplaints from "./assets/components/Pages/AllComplaints";
import Members from "./assets/components/Pages/Members";
import UserProfile from "./assets/components/Pages/UserProfile";
// import Signup from "./assets/components/Pages/Signup"

function App() {
  return (
    <>
      <ErrorBoundary>
        <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          <Route path="/" element={<AuthLayout />}>
            <Route path="*" element={<NotFound />} />
            <Route path="/" element={<Login />} />
            {/* <Route path="/signup" element={<Signup />} /> */}
            <Route element={<DashboardLayout />}>
              <Route path="/home" element={<Home />} />
              <Route path="/assigned" element={<AssignedComplaints />} />
              <Route path="/raised" element={<RaisedComplaints />} />
              <Route path="/allComplaints" element={<AllComplaints />} />
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/members" element={<Members />} />
            </Route>
          </Route>
        </Routes>
      </ErrorBoundary>
    </>
  );
}

export default App;
