import React from "react";
import { Outlet, Navigate, useNavigate } from "react-router-dom";
import Sidebar from "../Sidebar";

const DashboardLayout = () => {
  return (
    <div className="flex w-full h-full bg-base-100">
      <div className="drawer lg:drawer-open ">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content " >
          {/* <!-- =============================== Page Content ======================== --> */}
          {/* <div className="flex w-96 h-96 rounded-full bg-blue-400/10 blur-2xl absolute top-0 right-0 z-0"></div> */}
          {/* <div className="flex w-full"> */}
            <div className="flex w-full ">
              <Outlet />
            </div>
          {/* </div> */}
        </div>

        <Sidebar />
      </div>
    </div>
  );
};

export default DashboardLayout;
