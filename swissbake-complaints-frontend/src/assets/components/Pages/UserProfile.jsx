import React from "react";
import Header from "../Header";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  Chip,
  Divider,
} from "@heroui/react";
import { Calendar, CheckCheckIcon, CheckIcon, CircleDashedIcon, Edit2Icon, PencilIcon, PhoneCallIcon } from "lucide-react";
import { MdEmail } from "react-icons/md";

const UserProfile = () => {


    const cardData = [
        {
          title: "resolved",
          value: "21",
          icon: (
            <span className="p-4 bg-emerald-500/10 rounded-xl">
              {" "}
              <CheckCheckIcon className="text-emerald-500" size="30" />
            </span>
          ),
          duration: "in last 7 days",
        },
        {
          title: "updated",
          value: "10",
          icon: (
            <span className="p-4 bg-purple-500/10 rounded-xl">
              {" "}
              <PencilIcon className="text-purple-500" size="30" />
            </span>
          ),
          duration: "in last 7 days",
        },
        {
          title: "raised",
          value: "15",
          icon: (
            <span className="p-4 bg-neutral-500/10 rounded-xl">
              {" "}
              <CircleDashedIcon className="text-neutral-500" size="30" />
            </span>
          ),
          duration: "in last 7 days",
        },
        {
          title: "assigned",
          value: "5",
          icon: (
            <span className="p-4 bg-orange-500/10 rounded-xl">
              {" "}
              <Calendar className="text-orange-500" size="30" />
            </span>
          ),
          duration: "in last 7 days",
        },
      ];
  return (
    <div className="flex flex-col gap-5 w-screen h-screen">
      <Header
        title="User Profile"
        desc="In this section, you can view all of your information."
      />

      <div className="flex flex-col p-5 gap-10">
        <Card className="flex gap-5 p-5">
          <CardBody className="flex gap-5">
            <div className="flex gap-10">
              <Avatar
                isBordered
                color="default"
                radius="full"
                className="w-40 h-40 text-6xl"

                // src="https://i.pravatar.cc/150?u=a04258114e29026708c"
                name="SA"
                showFallback
              />

              <div className="flex flex-col text-neutral/70">
                <div className="flex gap-2 items-center">
                  <h1 className="text-4xl font-extralight ">
                    Sheharyar SM Adil{" "}
                  </h1>

                  <Chip
                    className="capitalize border-none gap-1 text-default-600"
                    color="success"
                    size="lg"
                    variant="dot"
                  >
                    Online
                  </Chip>
                </div>
                <p className="text-2xl font-bold text-neutral/70">
                  General Manager
                </p>
                <Divider className="my-2" />

                <p className="text-lg  ">Information Technology</p>
                <div className="flex gap-2 items-center">
                  <MdEmail /> <p>Sheharyarsmadil@gmail.com</p>
                </div>
                <div className="flex gap-2 items-center">
                  <PhoneCallIcon size={15} /> <p>+91 8923542348</p>
                </div>
              </div>
            </div>

            <Button className="absolute top-2 right-2" variant="light" isIconOnly startContent={<Edit2Icon size={15}/>}></Button>
          </CardBody>
         
        </Card>

        <div className="flex gap-5 flex-col md:flex-row ">
          {cardData?.map((data) => (
            <Card className="flex-1" shadow="sm">
              <CardBody>
                <div className="flex gap-3 items-center">
                  {data.icon}

                  <div className="flex flex-col">
                    <div className="flex gap-1 items-baseline">
                      <h1 className="text-3xl">{data.value}</h1>
                      <p className="text-base">{data.title}</p>
                    </div>
                    <p className="text-sm text-neutral/40">{data.duration}</p>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
