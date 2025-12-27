import React, { useEffect } from "react";
import { Tabs, Tab, Card, CardBody, Button , useDisclosure} from "@heroui/react";
import { Calendar, KanbanSquareDashed, KanbanSquareDashedIcon, PlusIcon, Table } from "lucide-react";

import Header from "../Header";
import Kanban from "../Kanban";
import AddTaskModal from "../Modals/AddTaskModal";
import useLocalStorage from "../../hooks/useLocalStorage";
import TaskTable from "../TaskTable";
import { getAllComplaints, getUserStats } from "../../utils/APIs";
import { useQuery } from "@tanstack/react-query";


const complaints = [
    {
        
      title: "Burnt Bread Loaf",
      description: "Several loaves from today's first batch came out overly charred.",
      priority: "High",
      status: "OPEN",
      toDepartment: "Production",
      assignedTo: "John Doe",
      file: "burnt_loaf_photo1.jpg"
    },
    {
      title: "Underbaked Croissants",
      description: "Croissants are doughy in the middle despite correct baking time.",
      priority: "Medium",
      status: "IN_PROGRESS",
      toDepartment: "Quality Control",
      assignedTo: "Jane Smith",
      file: "croissant_test_report.pdf"
    },
    {
      title: "Missing Ingredients in Cake Mix",
      description: "Vanilla cake mixes shipped to retailers lack vanilla extract sachets.",
      priority: "High",
      status: "OPEN",
      toDepartment: "Logistics",
      assignedTo: "Ahmed Khan",
      file: "shipment_manifest.xlsx"
    },
    {
      title: "Foreign Object Found",
      description: "Customer found a plastic shard in a cookie package.",
      priority: "Critical",
      status: "OPEN",
      toDepartment: "Quality Control",
      assignedTo: "Priya Patel",
      file: "foreign_object_photo.jpg"
    },
    {
      title: "Late Delivery",
      description: "Delivery truck arrived 3 hours past scheduled time, risking spoilage.",
      priority: "Medium",
      status: "CLOSED",
      toDepartment: "Logistics",
      assignedTo: "Ravi Verma",
      file: "delivery_log.txt"
    },
    {
      title: "Incorrect Labeling",
      description: "Gluten-free labels missing on almond flour packaging.",
      priority: "High",
      status: "OPEN",
      toDepartment: "Packaging",
      assignedTo: "Sunita Rao",
      file: "labeling_guidelines.docx"
    },
    {
      title: "Overproofed Dough",
      description: "Baguette dough left proofing too long, causing collapse.",
      priority: "Low",
      status: "RESOLVED",
      toDepartment: "Production",
      assignedTo: "Manish Sharma",
      file: null
    },
    {
      title: "Oven Temperature Fluctuation",
      description: "Middle rack temperature swings between 180°C and 220°C.",
      priority: "High",
      status: "IN_PROGRESS",
      toDepartment: "Maintenance",
      assignedTo: "Kavita Joshi",
      file: "temperature_log.csv"
    },
    {
      title: "Allergic Reaction Report",
      description: "Customer experienced allergy; ingredient list may be incorrect.",
      priority: "Critical",
      status: "OPEN",
      toDepartment: "Quality Control",
      assignedTo: "Amit Desai",
      file: "medical_report.pdf"
    },
    {
      title: "Stale Cookies",
      description: "Boxes of chocolate chip cookies arrived stale at retail store.",
      priority: "Medium",
      status: "IN_PROGRESS",
      toDepartment: "Logistics",
      assignedTo: "Leena Menon",
      file: "expiration_check.jpg"
    },
    {
      title: "Cracked Pie Crusts",
      description: "Frozen pie crusts are cracking when removed from trays.",
      priority: "Low",
      status: "OPEN",
      toDepartment: "Packaging",
      assignedTo: "Vikram Patil",
      file: null
    },
    {
      title: "Insufficient Frosting",
      description: "Birthday cakes delivered with uneven and sparse frosting.",
      priority: "Medium",
      status: "RESOLVED",
      toDepartment: "Production",
      assignedTo: "Neha Gupta",
      file: "cake_delivery_photo.jpg"
    },
    {
      title: "Faulty Mixer Machine",
      description: "Mixer #4 making grinding noise and halting intermittently.",
      priority: "High",
      status: "IN_PROGRESS",
      toDepartment: "Maintenance",
      assignedTo: "Rohit Singh",
      file: "mixer_error_log.txt"
    },
    {
      title: "Packaging Seal Failure",
      description: "Seal on muffin packs not airtight, causing spoilage risk.",
      priority: "Critical",
      status: "OPEN",
      toDepartment: "Packaging",
      assignedTo: "Pooja Nair",
      file: "seal_test_results.pdf"
    },
    {
      title: "Missing Delivery Slip",
      description: "Outbound pallet to Downtown Bakery arrived without proper slip.",
      priority: "Low",
      status: "CLOSED",
      toDepartment: "Logistics",
      assignedTo: "Sanjay Rao",
      file: null
    },
    {
      title: "Inconsistent Dough Thickness",
      description: "Pizza bases vary in thickness by up to 5 mm across batches.",
      priority: "Medium",
      status: "IN_PROGRESS",
      toDepartment: "Production",
      assignedTo: "Tina Fernandes",
      file: "thickness_measurements.xlsx"
    },
    {
      title: "Broken Mixer Blade",
      description: "One blade on the dough mixer is chipped and unsafe.",
      priority: "High",
      status: "OPEN",
      toDepartment: "Maintenance",
      assignedTo: "Deepak Lal",
      file: "blade_photo.jpg"
    },
    {
      title: "Incorrect Shipment Quantity",
      description: "30 units short of scones delivered to Western Outlet.",
      priority: "Medium",
      status: "RESOLVED",
      toDepartment: "Logistics",
      assignedTo: "Meera Iyer",
      file: "shipment_order.pdf"
    },
    {
      title: "Poor Quality Flour",
      description: "New flour batch has high moisture content, affecting texture.",
      priority: "High",
      status: "OPEN",
      toDepartment: "Procurement",
      assignedTo: "Arun Kumar",
      file: "flour_moisture_report.pdf"
    },
    {
      title: "Customer Complaint: Hard Crust",
      description: "Customers report that baguette crusts are too hard.",
      priority: "Low",
      status: "CLOSED",
      toDepartment: "Quality Control",
      assignedTo: "Richa Deshmukh",
      file: null
    }
  ];

  

  const complaintsWithId = complaints.map((complaint, index) => ({
    $id: `complaint-${index + 1}`,
    ...complaint
  }));

const AssignedComplaints = () => {
  // const [complaints, setComplaints] = React.useState([]);
   const userDetails = JSON.parse(localStorage.getItem("user_details"));
  const userId = userDetails?.email
 const[myTaskList, setMyTaskList] = React.useState([]);
   const { data: allComplaintsData } = useQuery({
    queryKey: ["userStats",userId],
    queryFn: ()=> getUserStats(userId),
    enabled: true,
    cacheTime: 10000,
    staleTime: 10000,
   
    onError: (error) => {
      console.error("Error fetching all complaints:", error);
    },
  });
  
 useEffect(() => {
  if (allComplaintsData) {
    const complaints = allComplaintsData.assigned_by_me_complaints;
    console.log("Fetched complaints:", complaints);
    setMyTaskList(complaints);
  }
}, [allComplaintsData]); 


    const {isOpen, onOpen, onOpenChange} = useDisclosure();

const [myTaskLists, _]=useLocalStorage("myTasks",[]);

    console.log({myTaskList})
  //   const complaintsWithId = myTaskList?.map((complaint, index) => ({
  //   $id: `complaint-${index + 1}`,
  //   ...complaint
  // }));

  return (
    <div className="flex flex-col gap-5 w-screen h-screen">
      <Header
        title="Assigned Complaints"
        desc="In this section, you can manage all of your complaints."
      />

      <div className="flex px-5 h-full flex-col">
        <Tabs aria-label="Options" color="primary"  classNames={{
          tabList: "gap-6 w-full relative rounded-none p-0 border-b border-divider",
          cursor: "w-full bg-primary",
          tab: "max-w-fit px-0 h-12",
          tabContent: "group-data-[selected=true]:text-primary",
        }}
       
        variant="underlined">
          <Tab key="table" title={
            <div className="flex items-center space-x-2">
              <Table size={15}/>
              <span>Table</span>
            </div>
          }>
            <div className="flex-1 w-full py-5">
                <TaskTable myTaskList={myTaskList}/>
            </div>
          </Tab>
          <Tab key="kanban" title={
            <div className="flex items-center space-x-2">
              <KanbanSquareDashed size={18}/>
              <span>Boards</span>
            </div>
          }>
            <div className="flex-1 w-full py-5">
              <Kanban data={myTaskList} />
            </div>
          </Tab>
          <Tab key="calender" title={
            <div className="flex items-center space-x-2">
              <Calendar size={15}/>
              <span>Calender</span>
            </div>
          }>
            <div className="flex-1 w-full py-5"></div>
          </Tab>
        </Tabs>
        <Button className="absolute bottom-5 right-5" radius="full" size="lg" isIconOnly color="primary" onPress={onOpen}><PlusIcon/></Button>
      </div>


      <AddTaskModal isOpen={isOpen} onOpenChange={onOpenChange}/>
    </div>
  );
};

export default AssignedComplaints;
