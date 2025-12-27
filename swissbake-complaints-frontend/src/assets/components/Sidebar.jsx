import React, { useState, useEffect } from "react";
import { IoLogOut, IoBug, IoFileTrayStacked } from "react-icons/io5";
import { MdFactory } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaKey } from "react-icons/fa";
import { FaPhone } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { HiMiniChatBubbleBottomCenterText } from "react-icons/hi2";

// import logo from "../img/swissbakeLogo.png"
import onlyLogo from "../img/onlyLogo.png"

import { Switch } from "@heroui/switch";
import { IoSunnySharp, IoMoonSharp } from "react-icons/io5";

import { User } from "@heroui/user";
import { IoHome } from "react-icons/io5";
import { IoSettings } from "react-icons/io5";
import { FaTasks } from "react-icons/fa";
import { MdTaskAlt } from "react-icons/md";
import { FaUserTie } from "react-icons/fa";
import { GiArrowed } from "react-icons/gi";
import { HiArrowDownOnSquareStack,HiArrowUpOnSquareStack } from "react-icons/hi2";

import logo from "../img/swissbakeLogo.png"
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
  cn,
} from "@heroui/react";

// import ProductLogo from "./ProductLogo";
// import GenericModal from "./Modals/GenericFormModal";

// import { changePassword, updateFirmInfo, reportBug } from "../utils/APIs";
import { useMutation } from "@tanstack/react-query";

import { useDisclosure } from "@heroui/react";
import toast from "react-hot-toast";
import useLocalStorage from "../hooks/useLocalStorage";
import useTheme from "../hooks/useTheme";
import CollapseIcon from "./CollapseIcon";
import { AiTwotoneProfile } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
// import BugReportModal from "./Modals/ReportBugModal";

const iconClasses =
  "text-xl text-default-500 pointer-events-none flex-shrink-0";

const ChangePasswordField = [
  {
    name: "oldPassword",
    label: "OLD PASSWORD",
    icon: FaKey,
    autoFocus: true,
  },
  {
    name: "newPassword",
    label: "NEW PASSWORD",
    icon: FaKey,
  },
];
const UpdateFirmInfoField = [
  {
    name: "firmName",
    label: "FIRM NAME",
    icon: MdFactory,
    autoFocus: true,
  },
  {
    name: "firmAddress",
    label: "FIRM ADDRESS",
    icon: FaLocationDot,
  },
  {
    name: "contactNo",
    label: "CONTACT NUMBER",
    icon: FaPhone,
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const [firmInfo, setFirmInfo] = useLocalStorage("user_details", []);
  const [hasSeenTour, setHasSeenTour] = useLocalStorage("hasSeenTour");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // const handleBugSubmit = (formData) => {
  //   console.log("Sending bug report...", [...formData.entries()]);
  //   console.log(formData);
  //   reportBugMutation.mutate(formData);
  //   // Replace with React Query or fetch logic here
  // };

  const logoutHandler = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const {
    isOpen: isOpenChangePassword,
    onOpen: onOpenChangePassword,
    onOpenChange: onOpenChangeChangePassword,
  } = useDisclosure();

  const {
    isOpen: isOpenUpdateFirmInfo,
    onOpen: onOpenUpdateFirmInfo,
    onOpenChange: onOpenChangeUpdateFirmInfo,
  } = useDisclosure();

  // const reportBugMutation = useMutation({
  //   mutationFn: reportBug,
  //   onSuccess: (data) => {
  //     console.log(data);
  //     if (data.success) toast.success(data?.message);
  //   },
  //   onError: (error) => {
  //     console.log(error);
  //     toast.error(error?.message);
  //   },
  // });

  // const changePasswordMutation = useMutation({
  //   mutationFn: changePassword,
  //   onSuccess: (data) => {
  //     console.log(data);
  //     if (data.success) toast.success(data?.message);
  //   },
  //   onError: (error) => {
  //     console.log(error);
  //     toast.error(error?.message);
  //   },
  // });
  // const updateFirmInfoMutation = useMutation({
  //   mutationFn: updateFirmInfo,
  //   onSuccess: (data) => {
  //     console.log(data);
  //     if (data.success) {
  //       toast.success(data?.message);
  //       setFirmInfo(data?.data);
  //       window.location.reload();
  //     }
  //   },
  //   onError: (error) => {
  //     console.log(error);
  //     toast.error(error?.message);
  //   },
  // });

  // const handleChangePassword = (formValues) => {};

  useEffect(() => {
    console.log({ firmInfo, picture: firmInfo.picture });
  }, [firmInfo]);



  const sidebarItems=[
    {
      to:"home",
      icon:<IoHome className="text-xl" />,
      text:"Home"
    },
    {
      to:"assigned",
      icon:<HiArrowDownOnSquareStack className="text-xl" />,
      text:"Assigned Complaints"
    },
    {
      to:"raised",
      icon:<HiArrowUpOnSquareStack className="text-xl" />,
      text:"Raised Complaints"
    },
    {
      to:"allComplaints",
      icon:<FaTasks className="text-xl" />,
      text:"All Complaints"
    },

    {
      to:"profile",
      icon:<CgProfile className="text-xl" />,
      text:"Profile"
    },
    {
      to:"settings",
      icon:<IoSettings className="text-xl" />,
      text:"Settings"
    },
    {
      to:"reports",
      icon:<IoFileTrayStacked className="text-xl" />,
      text:"Reports"
    },
    {
      to:"members",
      icon:<FaUserTie className="text-xl" />,
      text:"Members"
    },

  ]

  return (
    <div className="drawer-side z-50 transition-all">
      <label
        htmlFor="my-drawer-2"
        aria-label="close sidebar"
        className="drawer-overlay"
      ></label>
      <div
        className={`flex flex-col relative justify-between gap-5 menu p-1 transition-all ease-soft-spring ${
          isCollapsed ? "w-20" : "w-80"
        } transition-all ease-soft-spring min-h-full  ${
          theme === "dark" ? "bg-base-300" : "bg-base-100"
        }  backdrop-blur-3xl text-neutral   text-base border-r border-dashed border-neutral/50 transition h-screen z-[100] relative`}
      >
        <button
          className="absolute -right-2 bottom-1/2 z-20 "
          onClick={() => setIsCollapsed((prev) => !prev)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {" "}
          <CollapseIcon isCollapsed={isCollapsed} isHovered={isHovered}/>
         
        </button>
        {/* ============================================ Blur Gradients ================================================= */}
        {/* <div className="md:flex w-96 h-96 rounded-full bg-blue-400/30 blur-3xl absolute top-0 -left-36 -z-20 "></div>
        <div className="md:flex w-96 h-96 rounded-full bg-red-400/10 blur-3xl absolute top-0 -left-52 -z-20 "></div>
        <div className="md:flex w-96 h-96 rounded-full bg-purple-400/10 blur-3xl absolute bottom-80 -right-10 -z-20 "></div>
        <div className="md:flex w-96 h-96 rounded-full bg-pink-700/10 blur-3xl absolute bottom-0 -left-36 "></div> */}
        {/* ============================================================================================================= */}
       <img src={isCollapsed ? onlyLogo : logo} alt="" className={`  p-5 scale-75`}/>
        
        <div className="flex flex-col">
          <p className={`px-5 p-2 text-neutral/30 ${isCollapsed ? "text-[0.5rem]":"text-sm"}` }>WORKSPACE</p>
        <ul
          className={`px-5 flex flex-col gap-2 overflow-y-auto h-[calc(100vh-350px)] custom-scrollbar transition-all duration-400 ease-in-out ${
            isCollapsed && "w-14"
          }`}
        >
         { sidebarItems?.map(item=> 
          <SidebarItem
          key={item.text}
            to={item?.to}
            icon={item?.icon}
            text={item?.text}
            isCollapsed={isCollapsed}
          />)}
         
        </ul>
        </div>

        <div
          className={`flex gap-2 ${isCollapsed ? "w-14 p-2" : "p-5 w-full"}`}
        >
          <Dropdown size="lg" className=" w-full backdrop-blur-3xl">
            <DropdownTrigger>
              <Button
                variant="solid"
                size="lg"
                // startContent={<IoSettings />}
                className={`${
                  !isCollapsed ? "bg-base-300" : "bg-transparent"
                } text-white p-2 ${isCollapsed ? "w-14 p-2" : "p-5 w-full"}`}
              >
                <User
                  className="w-full flex justify-start text-neutral"
                  avatarProps={{
                    src: firmInfo?.picture,
                    size: "sm",
                  }}
                  description={
                    !isCollapsed ? (
                      <p className="text-neutral/70">{firmInfo?.email}</p>
                    ) : null
                  }
                  name={`${isCollapsed ? "" : "Account Settings"}`}
                />
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              variant="flat"
              className=" rounded-xl backdrop-blur-3xl"
              aria-label="Dropdown menu with icons"
            >
              {/* <DropdownItem
                key="password"
                startContent={<FaKey />}
                onPress={onOpenChangePassword}
              >
                Change Password
              </DropdownItem>
              <DropdownItem
                key="firmName"
                startContent={<MdFactory />}
                showDivider
                onPress={onOpenUpdateFirmInfo}
              >
                Update Firm Info
              </DropdownItem> */}
              {/* <DropdownItem
                key="darkMode"
                startContent={
                  theme !== "dark" ? <IoMoonSharp /> : <IoSunnySharp />
                }
                endContent={
                  <Switch
                    defaultSelected
                    size="sm"
                    color="secondary"
                    className="mr-0"
                    isSelected={theme === "dark"}
                    onChange={toggleTheme}
                    thumbIcon={({ isSelected, className }) =>
                      isSelected ? (
                        <IoSunnySharp className={className} />
                      ) : (
                        <IoMoonSharp className={className} />
                      )
                    }
                  ></Switch>
                }
              >
                Dark Mode{" "}
              </DropdownItem> */}
              {/* <DropdownItem
                key="guidedTour"
                // shortcut="⌘⇧D"
                startContent={<HiMiniChatBubbleBottomCenterText />}
                onPress={() => {
                  setHasSeenTour("false");
                  window.location.reload();
                }}
              >
                Restart Guided Tour
              </DropdownItem> */}
              <DropdownItem
                key="reportBug"
                // shortcut="⌘⇧D"
                startContent={<IoBug />}
                onPress={() => setShowModal(true)}
              >
                Report an issue
              </DropdownItem>
              <DropdownItem
                key="logout"
                // shortcut="⌘⇧D"
                startContent={<IoLogOut />}
                onPress={logoutHandler}
              >
                Logout
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>

     

     
    </div>
  );
};

const SidebarItem = ({ to, icon, text, isCollapsed }) => (
  <li>
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 p-2 rounded-xl transition-all duration-200 w-auto ${
          isActive ? "bg-primary text-white" : ""
        }`
      }
    >
      {icon}
      {!isCollapsed && <span>{text}</span>}
    </NavLink>
  </li>
);

export default Sidebar;
