import React, { useEffect } from "react";
import Header from "../Header";
import { Card, CardBody, CardHeader, Select, SelectItem } from "@heroui/react";
import {
  Calendar,
  CheckCheckIcon,
  CircleDashedIcon,
  PencilIcon,
} from "lucide-react";
import Piechart from "../Piechart";
import Bargraph from "../Bargraph";
import HeatMap from "../Heatmap";
import HalfDoughnut from "../HalfDoughnut";
import { Departments } from "../../utils/enum";

const Home = () => {


  const allDepartments=[
    {label:Departments.ACCOUNTS,value:Departments.ACCOUNTS},
    {label:Departments.IT,value:Departments.IT},
    {label:Departments.SALES,value:Departments.SALES},
    {label:Departments.HR,value:Departments.HR},
    {label:Departments.LOGISTICS,value:Departments.LOGISTICS},
    {label:Departments.MARKETING,value:Departments.MARKETING},
    {label:Departments.WAREHOUSE,value:Departments.WAREHOUSE},
    {label:Departments.RND,value:Departments.RND},
  ]

  const [selectedDepartment, setSelectedDepartment] = React.useState(allDepartments[0].value);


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
      title: "created",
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
      title: "due soon",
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
  useEffect(() => {
    console.log("hello world")
  }, []);

  return (
    <div className="flex flex-col gap-2 w-screen h-screen ">
      <Header
        title="Home"
        desc="In this section, you can find insights into all of your complaints."
      />

      {/* <div className="flex justify-end sticky top-1 bg-base-100/5 backdrop-blur-3xl z-10 px-5 py-2">
        <select className="select select-bordered">
          <option>Week</option>
          <option>Month</option>
          <option>Year</option>
        </select>
      </div> */}
      <div className="flex flex-col px-5 py-2 overflow-auto gap-5 ">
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

        <div className="flex gap-5 w-full">
          <Card className="flex w-2/6  items-center justify-center">
            <CardHeader>
              <h1 className="text-xl font-bold text-neutral/50">
                Overall Status Summary
              </h1>
            </CardHeader>
            <CardBody>
              <Piechart />
            </CardBody>
          </Card>
          <Card className="flex w-4/6  items-center justify-center">
            <CardHeader>
              <h1 className="text-xl font-bold text-neutral/50">
                Weekly Status Summary
              </h1>
            </CardHeader>
            <CardBody>
              <Bargraph />
            </CardBody>
          </Card>
        </div>
        <div className="flex w-full gap-5">
          <Card className="w-4/6 h-80 flex items-center justify-center">
            <CardHeader>
              <div className="flex justify-between w-full">
                <h1 className="text-xl font-bold text-neutral/50">
                  Department wise Heatmap
                </h1>
                <Select className="max-w-xs" label="Select a department" isRequired defaultSelectedKeys={[selectedDepartment]} size="sm" onChange={setSelectedDepartment}>
                  {allDepartments.map((department) => (
                    <SelectItem key={department.value}>{department.label}</SelectItem>
                  ))}
                </Select>
                
              </div>
            </CardHeader>
            <CardBody>
              <HeatMap department={selectedDepartment} />
            </CardBody>
          </Card>
          <Card className="w-2/6 h-80 flex items-center justify-center">
            <CardHeader>
              <h1 className="text-xl font-bold text-neutral/50">
                Weekly Priority Summary
              </h1>
            </CardHeader>
            <CardBody>
              <HalfDoughnut />
            </CardBody>
          </Card>
        </div>
        {/* <div className="flex">
          <Card className="min-w-96 min-h-40">
            <CardBody>
              <Piechart />
            </CardBody>
          </Card>
        </div> */}
      </div>
    </div>
  );
};

export default Home;
