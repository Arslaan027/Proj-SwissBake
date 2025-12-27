import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import { getAuthToken, getTokenDuration, getUserRole } from "../../utils/auth";

function AuthLayout() {
  const token = getAuthToken();
  // const role = getUserRole();

  // alert(role);
  // const isAdmin = role === "admin" || "superAdmin";
  // const submit = useSubmit();
  const navigation = useNavigate();
  useEffect(() => {
    if (!token || token === "EXPIRED") {
      localStorage.removeItem("token");
      navigation("/");
      // return;
    } else {
      navigation("/home");

      // return;
    }

    const tokenDuration = getTokenDuration();
    console.log(tokenDuration);

    setTimeout(() => {
      navigation("/");
    }, tokenDuration);
  }, [token]);

  return (
    <div className="layout-center">
      <Outlet />
    </div>
  );
}

export default AuthLayout;
