import React, { useRef, useState, useEffect } from "react";
import logo from "../../assets/img/LogoSVG.svg";
import logoDark from "../../assets/img/LogoSVGDark.svg";
import { useNavigate, Link } from "react-router-dom";
// import IndustryVideo from "../../assets/Videos/Sample1.mp4";
import toast from "react-hot-toast";
import ProductLogo from "../ProductLogo";
import { BsDeviceSsd } from "react-icons/bs";
import { FaHashtag, FaIndustry } from "react-icons/fa6";
import { validateEmail } from "../../utils/common";

import useLocalStorage from "../../hooks/useLocalStorage";

import { validateDevice, sendOtp, checkUserExists, registerUser } from "../../utils/APIs";
import VerifyOtp from "../VerifyOtp";
import useTheme from "../../hooks/useTheme";

const Signup = () => {
  const navigate = useNavigate();
  const [signUpStep, setSignUpStep] = useState(1);
  const [signUpState, setSignUpState] = useState("Register");
  const registerNextBtnRef = useRef();
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [address, setAddress] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [dialCode, setDialCode] = useState("");
  const [countryFlag, setCountryFlag] = useState("");
  const [deviceId, setDeviceId] = useState("");
  const [serialNo, setSerialNo] = useState("");
  const [deviceIdValid, setDeviceIdValid] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [shakeButton, setShakeButton] = useState(false);
  const [firmName, setFirmName] = useState("");
  const {theme}=useTheme();

  const [userDetails, setUserDetails] = useLocalStorage("user_details", []);
  const [token, setToken] = useLocalStorage("token", "");
  const [productsList, setProductsList] = useLocalStorage("product_list", []);


  const CountryApiBaseUrl = "https://countriesnow.space/api/v0.1/countries";

  // Timer for Resend Otp

  useEffect(() => {
    fetch(CountryApiBaseUrl)
      .then((response) => response.json())
      .then((response) => {
        console.log(response);
        console.log(response?.data);
        setCountries(response?.data?.map((countries) => countries?.country));
      })
      .catch((error) => console.log(error));
  }, []);

  useEffect(() => {
    if (validateEmail(email) && firmName && password === confirmPassword && password !== "") {
      registerNextBtnRef.current.disabled = false;
    } else {
      registerNextBtnRef.current.disabled = true;
    }
  }, [email, password, confirmPassword, firmName]);

  useEffect(() => {
    if (selectedCountry) {
      fetch(`${CountryApiBaseUrl}/states`, {
        method: "POST",
        body: JSON.stringify({ country: selectedCountry }),
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((response) => response.json())
        .then((response) => {
          let states = response?.data?.states?.map((states) => states?.name);
          setStates(states);
        })
        .catch((error) => console.log(error));

      //  Get Dial Code of selected country
      fetch(`${CountryApiBaseUrl}/codes`, {
        method: "POST",
        body: JSON.stringify({ country: selectedCountry }),
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((response) => response.json())
        .then((response) => {
          setDialCode(response?.data?.dial_code);
        })
        .catch((error) => console.log(error));

      //  Get Flag Image of selected country
      fetch(`${CountryApiBaseUrl}/flag/images`, {
        method: "POST",
        body: JSON.stringify({ country: selectedCountry }),
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((response) => response.json())
        .then((response) => {
          console.log(response);
          console.log(response?.data?.flag);
          setCountryFlag(response?.data?.flag);
        })
        .catch((error) => console.log(error));
    }
  }, [selectedCountry]);

  // Fetch cities when a state is selected
  useEffect(() => {
    if (selectedState && selectedCountry) {
      fetch(`${CountryApiBaseUrl}/state/cities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ country: selectedCountry, state: selectedState }),
      })
        .then((response) => response.json())
        .then((response) => {
          setCities(response?.data);
        })
        .catch((error) => console.log(error));
    }
  }, [selectedState, selectedCountry]);

  useEffect(() => {
    setDeviceIdValid(false);
    if (deviceId.length >= 8 && serialNo.length >= 13) {
      validateDevice({ deviceId, serialNo }).then((res) => {
        if (res?.success) {
          setDeviceIdValid(true);
        } else {
          setDeviceIdValid(false);
        }
      });
    }
  }, [deviceId, serialNo]);

  const goBackHandler = (state) => {
    setSignUpStep((prev) => prev - 1);
    setSignUpState(state);
  };

  const stepNavigationHandler = async () => {
    switch (signUpStep) {
      case 1: {
        const response = await checkUserExists(email);
        const { success, message } = response;
        if (success === false) {
          toast.error(message);
          setShakeButton(true);
          setTimeout(() => setShakeButton(false), 1000);
          return;
        }
        setSignUpStep((prev) => prev + 1);
        setSignUpState("Contact Details");
        break;
      }
      case 2: {
        setSignUpStep((prev) => prev + 1);
        setSignUpState("Add Device");
        break;
      }
      case 3: {
        // startTimer();
        const resp = await sendOtp(email);
        console.log(resp);
        if (resp?.success) {
          toast.success(resp?.message);
        }
        setSignUpStep((prev) => prev + 1);
        setSignUpState("Verify OTP");
        // inputRefs[0].current.focus();

        break;
      }
      case 4: {
        setSignUpStep(1);
        setSignUpState("Register");
        break;
      }
    }
  };

  const getOtpValue = () => {
    return otp.join(""); // Concatenate all digits into a single string
  };

  const signUpHandler = async () => {
    const OTP = getOtpValue();
    if (OTP.length === 4) {
      try {
        // toast.success(message);

        const data = {
          firmName,
          email,
          password,
          productsList: [deviceId],
          contactNo: `${dialCode} ${contactNo}`,
          address: `${address}, ${selectedCity}, ${selectedState}, ${selectedCountry}`,
          otp: OTP,
        };

        const response = await registerUser(data);

        if (response?.success) {
          const userDetails = {
            address: response?.address,
            contactNo: response?.contactNo,
            firmName: response?.firmName,
            picture:response?.picture,
            email:response?.email
          };

          setUserDetails(userDetails);
          setToken(response?.token);
          setProductsList(response?.productsList)

          // localStorage.setItem("token", response?.token);
          // localStorage.setItem("user_details", JSON.stringify(userDetails));
          // localStorage.setItem(
          //   "product_list",
          //   JSON.stringify(response?.productsList)
          // );
          const expiration = new Date();
          expiration.setHours(expiration.getHours() + 1);
          localStorage.setItem("expiration", expiration.toISOString());
          navigate("/dashboard");
        } else {
          toast.error(response?.message);
          setShakeButton(true);
          setTimeout(() => setShakeButton(false), 1000);
        }
      } catch (er) {
        console.log({ er });
        toast.error(er);
      }
    }
  };

  return (
    <div className="flex h-screen w-full justify-center items-center relative">
      <img src={theme==="dark"?logoDark:logo} alt="hawkeye-iot-logo" className="w-32 lg:w-56 absolute top-1 left-10" />
      <div className="flex lg:w-3/5 justify-center items-center h-full">
        <div className="flex flex-col w-[28rem]  border-secondary p-10 rounded-2xl gap-10 z-10 backdrop-blur-sm bg-base-100 transition-all">
          <div className="flex flex-col gap-1 justify-center ">
            <ProductLogo EnviroClassName="text-primary"/>
            {/* <p className="text-xs  text-neutral">A real-time platform to manage, monitor, and optimize sensor data and operations.</p> */}
          </div>
          <div className="flex gap-3 flex-col">
            <ul className="steps my-1">
              <li className={`step text-xs ${signUpStep >= 1 ? "step-primary  font-bold" : ""}`}></li>
              <li className={`step text-xs ${signUpStep >= 2 ? "step-primary  font-bold" : ""}`}></li>
              <li className={`step text-xs ${signUpStep >= 3 ? "step-primary  font-bold" : ""}`}></li>
              <li className={`step text-xs ${signUpStep >= 4 ? "step-primary  font-bold" : ""}`}></li>
              {/* <li className="step text-xs">Receive Product</li> */}
            </ul>
            <h1 className=" text-neutral text-2xl my-3">{signUpState}</h1>
            {/* =========================================== REGISTER ================================================= */}
            {signUpStep === 1 && (
              <>
                <label className="input bg-gray-500/10 flex items-center gap-2">
                  <FaIndustry className="text-gray-600" />
                  <input
                    type="text"
                    className="grow"
                    placeholder="Enter Your Firm Name"
                    value={firmName}
                    onChange={(e) => setFirmName(e.target.value)}
                  />
                </label>
                <label className="input bg-gray-500/10 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 opacity-70">
                    <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
                    <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
                  </svg>
                  <input type="text" className="grow" placeholder="Enter Your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>
                <label className="input bg-gray-500/10 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 opacity-70">
                    <path
                      fillRule="evenodd"
                      d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <input
                    type="password"
                    className="grow"
                    placeholder="Enter Your Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {/* <button className="btn btn-ghost btn-xs" onClick={() => setIsPassVisible((state) => !state)}>
                    {isPassVisible ? "HIDE" : "VIEW"}
                  </button> */}
                </label>
                <label className="input bg-gray-500/10 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 opacity-70">
                    <path
                      fillRule="evenodd"
                      d="M14 6a4 4 0 0 1-4.899 3.899l-1.955 1.955a.5.5 0 0 1-.353.146H5v1.5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2.293a.5.5 0 0 1 .146-.353l3.955-3.955A4 4 0 1 1 14 6Zm-4-2a.75.75 0 0 0 0 1.5.5.5 0 0 1 .5.5.75.75 0 0 0 1.5 0 2 2 0 0 0-2-2Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <input
                    type="password"
                    className="grow"
                    placeholder="Confirm Your Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  {/* <button className="btn btn-ghost btn-xs" onClick={() => setIsPassVisible((state) => !state)}>
                    {isPassVisible ? "HIDE" : "VIEW"}
                  </button> */}
                </label>

                <div className="flex w-full justify-center gap-2">
                  <button
                    className={` btn btn-primary shadow-2xl text-white flex-grow ${shakeButton ? "animate-shake" : ""}`}
                    ref={registerNextBtnRef}
                    onClick={stepNavigationHandler}
                  >
                    NEXT
                  </button>
                </div>
              </>
            )}

            {/* ================================================ Contact Details ======================================== */}
            {signUpStep === 2 && (
              <>
                <label className="form-control w-full max-w-xs">
                  <select className="select select-bordered" value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}>
                    <option disabled selected>
                      Select Country
                    </option>
                    {countries.map((country, index) => (
                      <option>{country}</option>
                    ))}
                  </select>
                </label>
                <label className="form-control w-full max-w-xs">
                  <select className="select select-bordered" value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
                    <option disabled selected>
                      Select State
                    </option>
                    {states?.map((state, index) => (
                      <option>{state}</option>
                    ))}
                  </select>
                </label>
                <label className="form-control w-full max-w-xs">
                  <select className="select select-bordered" value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                    <option disabled selected>
                      Select City
                    </option>
                    {cities?.map((city, index) => (
                      <option>{city}</option>
                    ))}
                  </select>
                </label>

                {/* <label className="input bg-gray-500/10 flex items-center gap-2">
                  <MdHome className="text-neutral" /> */}
                <textarea
                  className="textarea textarea-bordered w-full"
                  placeholder="Enter Your Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                ></textarea>
                {/* </label> */}
                <label className="input bg-gray-500/10 flex items-center gap-2">
                  <label>{dialCode}</label>
                  <input
                    type="text"
                    className="grow"
                    maxLength="10"
                    placeholder="Enter Your Contact No."
                    inputMode="numeric" // Suggest numeric keyboard on mobile
                    pattern="[0-9]*" // Restrict to numbers only
                    value={contactNo}
                    onChange={(e) => setContactNo(e.target.value)}
                  />
                  <img src={countryFlag} className="h-4" alt="" />
                </label>
                <div className="flex w-full justify-center gap-2">
                  <button className="btn btn-secondary btn-outline shadow-2xl text-white flex-grow" onClick={() => goBackHandler("Register")}>
                    BACK
                  </button>
                  <button className="btn btn-primary shadow-2xl text-white flex-grow" onClick={() => stepNavigationHandler()}>
                    {signUpStep < 3 ? "NEXT" : "SIGN UP"}
                  </button>
                </div>
              </>
            )}
            {/* ================================================ Add Device ======================================== */}
            {signUpStep === 3 && (
              <>
                <label className="input bg-gray-500/10 flex items-center gap-2">
                  <BsDeviceSsd className="text-neutral" />
                  <input type="text" className="grow" placeholder="Enter Device Id" value={deviceId} onChange={(e) => setDeviceId(e.target.value)} />
                </label>
                <label className="input bg-gray-500/10 flex items-center gap-2">
                  <FaHashtag className="text-neutral" />
                  <input
                    type="number"
                    className="grow"
                    placeholder="Enter Serial No."
                    value={serialNo}
                    onChange={(e) => setSerialNo(e.target.value)}
                  />
                </label>
                {deviceId.length >= 8 && serialNo.length >= 13 && !deviceIdValid && (
                  <label className="text-error"> Sorry! DeviceId not found. </label>
                )}
                <div className="flex w-full justify-center gap-2">
                  <button className="btn btn-secondary btn-outline shadow-2xl text-white flex-grow" onClick={() => goBackHandler("Contact Details")}>
                    BACK
                  </button>

                  <button
                    className="btn btn-primary shadow-2xl text-white flex-grow"
                    disabled={!deviceIdValid}
                    onClick={() => stepNavigationHandler()}
                  >
                    {signUpStep < 4 ? "NEXT" : "SIGN UP"}
                  </button>
                </div>
              </>
            )}
            {signUpStep === 4 && (
              <div className="flex flex-col gap-5">
                <VerifyOtp otp={otp} setOtp={setOtp} email={email} />

                <div className="flex w-full justify-center gap-2">
                  <button className="btn btn-secondary btn-outline shadow-2xl text-white flex-grow" onClick={() => goBackHandler("Add Device")}>
                    BACK
                  </button>
                  <button
                    className={`btn btn-primary shadow-2xl text-white flex-grow ${shakeButton ? "animate-shake" : ""}`}
                    onClick={() => signUpHandler()}
                  >
                    SIGN UP
                  </button>
                </div>
              </div>
            )}

            {/* =========================================================================================== */}
            {/* <span className="flex ">
              <Link className="btn text-bold btn-ghost btn-xs" href="">
                Forget Password?
              </Link>
            </span> */}

            <span className="flex gap-2 items-center mt-4">
              <p>Already have an account? </p>
              <Link to="/" className=" btn-link p-0">
                Sign In
              </Link>
            </span>
            {/* <p className="text-xs my-3 font-bold text-slate-400">Powered By: Engineering and Environmental Solutions Pvt Ltd</p> */}
          </div>
        </div>
      </div>
      <div className="md:flex w-2/5 relative hidden  m-5 rounded-2xl h-[96dvh] overflow-hidden">
        {/* <video src={IndustryVideo} autoPlay loop muted className="object-cover  hidden lg:flex h-screen  top-0 right-0 w-full z-1 " /> */}
        <div className="absolute inset-0 bg-black opacity-60  h-full ">
          <div className="flex flex-col pt-20  h-full max-w-xl mx-auto gap-10 text-white">
            <span className="flex flex-col">
              <h1 className=" text-3xl ">Welcome to the</h1>
              <span className="flex gap-5 items-baseline">
                <h1 className="text-6xl  font-light ">
                  <strong className="font-extrabold "> Cloud</strong>
                  <span className="">Enviro</span>
                </h1>
                {/* <p className="text-3xl font-extralight">Dashboard</p> */}
              </span>
            </span>
            <p className=" text-xl text-justify">
              Cloud Enviro- Dashboard provides comprehensive and real-time environmental data for all devices. Log in to gain insights, manage your
              devices, and ensure a <strong className="text-primary">better environment</strong> with Cloud Enviro's advanced monitoring solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
