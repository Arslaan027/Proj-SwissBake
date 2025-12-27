import React, { useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
// import cloudEnviroImg from "../../assets/img/cloudEnviro_glass.png"

// import logoElement from "../../assets/img/elementRed.svg";
import logo from "../../img/swissbakeLogo.png";
// import logoDark from "../../assets/img/LogoSVGDark.svg";
// import IndustryVideo from "../../assets/Videos/Sample2.mp4";
// import ProductLogo from "../ProductLogo";
import { loginUser, } from "../../utils/APIs";
import useTheme from "../../hooks/useTheme";

import { FcGoogle } from "react-icons/fc";
import useKeyPress from "../../hooks/useKeyPress";

const Login = () => {
  const navigate = useNavigate();
  const [isPassVisible, setIsPassVisible] = useState(false);
  const emailRef = useRef();
  const passwordRef = useRef();
  const [shakeButton, setShakeButton] = useState(false);
  const { theme } = useTheme();

 const loginHandler = async () => {
    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    try {
      console.log(email);
      if (email && password) {
        const response = await loginUser({ email, password });
        console.log("response", response);
        if (response?.message === "Login successful") {
          const userDetails = {
            empId: response?.user?.empId,
            name: response?.user?.name,
            role: response?.user?.role,
            department: response?.user?.department,
            email: response?.user?.email,
          };
          localStorage.setItem("token", response?.token);
          localStorage.setItem("user_details", JSON.stringify(userDetails));
          localStorage.setItem(
            "product_list",
            JSON.stringify(response?.productsList)
          );
          const expiration = new Date();
          expiration.setHours(expiration.getHours() + 1);
          localStorage.setItem("expiration", expiration.toISOString());
          navigate("/home");
        } else {
          toast.error("Invalid Credentials");
          setShakeButton(true);
          setTimeout(() => setShakeButton(false), 1000);
        }
      } else {
        toast.error("Please fill all the fields");
      }
    } catch (er) {
      console.log({ email, password });
      console.log(er);
      toast.error("Invalid Credentials");
   
 };

    // console.log({ email, password });
    // if (email === "cpcbAdmin@gmail.com" && password === "cpcb@dm!n_123") {
    //   navigate("/dashboard");
    // } else {
    //   console.log({ email, password });
    //   toast.error("Invalid Credentials");
    // }
  };

  useKeyPress(["enter"], loginHandler);

  return (
    <div className="flex h-screen w-full justify-center items-center relative">
      <img
        src={logo}
        alt="hawkeye-iot-logo"
        className="w-44 lg:w-56  md:flex absolute top-5 md:left-10"
      />
      {/* <img
        src={logoElement}
        alt="hawkeye-iot-logo"
        className="w-10  md:hidden flex absolute top-5 md:left-10"
      /> */}
      <div className="flex  justify-center items-center h-full">
        <div className="flex flex-col w-96 md:w-[28rem]   border-secondary p-10 rounded-2xl gap-7 z-10 backdrop-blur-sm bg-base-100 transition-all">
          <div className="flex flex-col gap-1 justify-center w-full items-center">
            {/* <ProductLogo EnviroClassName="text-primary" /> */}

            {/* <p className="text-xs  text-neutral">A real-time platform to manage, monitor, and optimize sensor data and operations.</p> */}
          </div>
          <div className="flex gap-2 flex-col">
            <span className=" my-5 text-neutral text-xl flex flex-col leading-tight">
              <h1 className="my-1">Hi! Welcome to </h1>
              <h1 className="md:text-[3.4rem] text-[2.8rem] tracking-widest justify-between p-0 m-0 font-extralight bg-gradient-to-r from-neutral via-neutral to-primary bg-clip-text text-transparent">
                {" "}
                COLLABORIX
              </h1>
              <p className="md:text-[11.7px] text-[9.4px] p-0 m-0">
                Cross-Functional Collaboration & Complaint Management System.
              </p>
            </span>
            <label className="input bg-gray-500/10 flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="w-4 h-4 opacity-70"
              >
                <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
                <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
              </svg>
              <input
                type="text"
                className="grow"
                placeholder="Enter Your Email"
                ref={emailRef}
              />
            </label>
            <div className="flex flex-col gap-0 items-start">
              <label className="input bg-gray-500/10 flex items-center gap-2 w-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="w-4 h-4 opacity-70"
                >
                  <path
                    fill-rule="evenodd"
                    d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                    clip-rule="evenodd"
                  />
                </svg>
                <input
                  type={isPassVisible ? "text" : "password"}
                  className="grow"
                  placeholder="Enter Your Password"
                  ref={passwordRef}
                />
                <button
                  className="btn btn-ghost btn-xs p-0 m-0"
                  onClick={() => setIsPassVisible((state) => !state)}
                >
                  {isPassVisible ? "HIDE" : "VIEW"}
                </button>
              </label>
              {/* <Link className="btn text-bold btn-link p-0" to="/forgetPassword">
                Forget Password?
              </Link> */}
            </div>

            <button
              className={`btn btn-primary shadow-2xl my-2 text-white ${
                shakeButton ? "animate-shake" : ""
              }`}
              onClick={() => loginHandler()}
            >
              LOGIN
            </button>
            {/* <span className="flex gap-0 items-center flex-wrap">
              <p className="p-0 m-0">
                Don't have an account?{" "}
                <Link to="/signup" className="  btn-link p-0 m-0">
                  Sign Up
                </Link>{" "}
                to create an account.
              </p>
            </span>
            <div className="divider m-2 p-0">Or</div> */}
            {/* <button className="btn " onClick={googleLoginHandler}>
              <FcGoogle className="text-2xl" />
              Sign in with Google
            </button> */}
            {/* <p className="text-xs my-3 font-bold text-slate-400">Powered By: Engineering and Environmental Solutions Pvt Ltd</p> */}
          </div>
        </div>
      </div>
      {/* <div className="md:flex w-2/5 relative hidden  m-5 rounded-2xl h-[96dvh] overflow-hidden">
        <video
          src={IndustryVideo}
          autoPlay
          loop
          muted
          className="object-cover hidden lg:flex  h-screen  top-0 right-0 w-full z-1 "
        />
        <div className="absolute inset-0 bg-black opacity-60  h-full ">
          <div className="flex flex-col  justify-center  h-full max-w-xl mx-auto gap-10 text-white">
            <span className="flex flex-col">
              <h1 className=" text-3xl">Welcome to the</h1>
              <span className="flex gap-5 items-baseline">
                <h1 className="text-6xl  font-extralight">
                  <strong className="font-extrabold"> Cloud</strong>Enviro
                </h1>
                
              </span>
            </span>
            <p className=" text-xl text-justify">
              Cloud Enviro- Dashboard provides comprehensive and real-time
              environmental data for all devices. Log in to gain insights,
              manage your devices, and ensure a better environment with Cloud
              Enviro's advanced monitoring solutions.
            </p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default Login;
