import { useState, useRef, useEffect, use } from "react";
import { v4 as uuidv4 } from 'uuid';
import toast from "react-hot-toast";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Checkbox,
  Input,
  Link,
  Textarea,
  RadioGroup,
  Radio,
  Select,
  SelectItem,
  Tooltip,
  Avatar,
  Chip,
  user,
} from "@heroui/react";
import { ChevronsUpDown } from "lucide-react";
import { HiInformationCircle } from "react-icons/hi2";
import { PriorityTime, TaskPriority } from "../../utils/enum";
import { addHours } from "../../utils/common";
import useLocalStorage from "../../hooks/useLocalStorage";
import {useUsers} from "../../utils/data";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getAllUsers, postComplaint } from "../../utils/APIs";


export const SlaPriorityStructure = () => {
  return (
    <table className="table-auto w-full border-collapse border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          <th className="border border-gray-300 px-4 py-2 text-left">Priority</th>
          <th className="border border-gray-300 px-4 py-2 text-left">
            SLA (Resolution Deadline)
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border border-gray-300 px-4 py-2">Low</td>
          <td className="border border-gray-300 px-4 py-2">24 working hours</td>
        </tr>
        <tr className="bg-gray-50">
          <td className="border border-gray-300 px-4 py-2">Medium</td>
          <td className="border border-gray-300 px-4 py-2">12 working hours</td>
        </tr>
        <tr>
          <td className="border border-gray-300 px-4 py-2">High</td>
          <td className="border border-gray-300 px-4 py-2">5 working hours</td>
        </tr>
        <tr className="bg-gray-50">
          <td className="border border-gray-300 px-4 py-2">Critical</td>
          <td className="border border-gray-300 px-4 py-2">2 working hours</td>
        </tr>
      </tbody>
    </table>
  );
};

export default function AddTaskModal({ onOpenChange, isOpen }) {
  const [myTaskList, setMyTaskList] = useLocalStorage("myTasks",[]);
  const [toDepartment, setToDepartment] = useState("");
  const [assignedTo, setAssignedTo] = useState(new Set([]));
  const [newStatus, setNewStatus] = useState("OPEN");
  const [priority, setPriority] = useState(TaskPriority.MEDIUM);
  const [users, setUsers] = useState([]);
 const userDetails = JSON.parse(localStorage.getItem("user_details"));

  const titleRef = useRef();
  const descRef = useRef();
  const fileRef = useRef();

const { data: allUsersData } = useQuery({
    queryKey: ["allUsers"],
    queryFn: getAllUsers,
    enabled: true,
    cacheTime: 10000,
    staleTime: 10000,
   
    onError: (error) => {
      console.error("Error fetching users:", error);
    },
  });
   const { mutate: mutateComplaint } = useMutation({
    mutationFn: postComplaint,
    onSuccess: () => {
      toast.success(`Complaint Created Successfully`);
    },
    onError: (error) => {
      console.error("Error:", error.message);
    },
  });

  useEffect(() => {
    if (allUsersData) { 
      setUsers(allUsersData.users || []);
      console.log("Fetched users:", allUsersData.users);
    }
  }, [allUsersData]);
  useEffect(() => {
    console.log("department changed", toDepartment);
  }, [toDepartment]);

//   useEffect(() => {
//   if (users && toDepartment) {
//     const filteredUsers = users.filter((user) => user.department === toDepartment);
//     setAssignedTo(new Set(filteredUsers.map(user => user.name)));
//   }
// }, [toDepartment, users]);


  const priorities = [
    TaskPriority.LOW,
    TaskPriority.MEDIUM,
    TaskPriority.HIGH,
    TaskPriority.CRITICAL,
  ];

  // Adds hours to a Date object
function addHours(date, hours) {
  const result = new Date(date);
  result.setHours(result.getHours() + hours);
  return result;
}

// Formats Date object to "YYYY-MM-DD HH:mm:ss"
function formatDateToSQL(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

  const addComplaintHandler = () => {
    
    const title = titleRef.current.value;
    const description = descRef.current.value;
    const file = fileRef.current.files[0];
    console.log(PriorityTime[priority])
    const completionTime = addHours(new Date(), PriorityTime[priority]);
    console.log("completion time", formatDateToSQL(completionTime));

    
   let data={
      // $id:  uuidv4(),
      empId: userDetails?.empId,
      title: title,
      description: description,
      priority: priority,
      status:newStatus,
      to_department: toDepartment,
      from_department: userDetails?.department,
      assigned_to_user_id: assignedTo,
      created_by_user_id: userDetails?.email,
      sla_deadline:formatDateToSQL(completionTime),
      // file: file,
    };


    console.log({data});
    setMyTaskList([...myTaskList,data])
    mutateComplaint(data);
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        placement="auto"
        onOpenChange={onOpenChange}
        size="lg"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Register Complaint
              </ModalHeader>
              <ModalBody>
                <div className="flex flex-col gap-5">
                  <Input
                    label="Title"
                    labelPlacement="outside"
                    // placeholder="Enter complaint title"
                    variant="flat"
                    ref={titleRef}
                  />
                  <Textarea
                    label="Detailed Desription"
                    labelPlacement="outside"
                    // placeholder="Enter short description"
                    variant="flat"
                    ref={descRef}
                  />

                  <RadioGroup
                    label={
                      <div className="flex items-center">
                        <p className="text-sm">Select Complaint Priority</p>{" "}
                        <Tooltip content={<SlaPriorityStructure />}>
                          <Button variant="" size="sm" isIconOnly>
                            <HiInformationCircle size={18} />
                          </Button>
                        </Tooltip>
                      </div>
                    }
                    orientation="horizontal"
                    // value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    defaultValue={TaskPriority.MEDIUM}
                  >
                    {priorities.map((priority) => (
                      <Radio value={priority} key={priority}>{priority}</Radio>
                    ))}
                   
                  </RadioGroup>

                  <Select
                    disableSelectorIconRotation
                    className=""
                    label="Status"
                    labelPlacement="outside"
                    placeholder="Select a complaint status"
                    selectorIcon={<ChevronsUpDown />}
                    value={newStatus}
                    onChange={(e)=>setNewStatus(e.target.value)}
                  >
                    <SelectItem key="Closed">CLOSED</SelectItem>
                    <SelectItem key="Open">OPEN</SelectItem>
                    <SelectItem key="In Progress">IN PROGRESS</SelectItem>
                    <SelectItem key="Resolved">RESOLVED</SelectItem>
                  </Select>

                  <Select
                    disableSelectorIconRotation
                    className=""
                    label="Department"
                    labelPlacement="outside"
                    placeholder="Select a Department"
                    selectorIcon={<ChevronsUpDown />}
                    value={toDepartment}
                    onChange={(e)=>setToDepartment(e.target.value)}
                  >
                    <SelectItem key="Sales">Sales</SelectItem>
                    <SelectItem key="Marketing">Marketing</SelectItem>
                    <SelectItem key="IT">IT</SelectItem>
                    <SelectItem key="Logistic">Logistic</SelectItem>
                    <SelectItem key="Warehouse">Warehouse</SelectItem>
                    <SelectItem key="Accounts">Accounts</SelectItem>
                    <SelectItem key="R&D">R&D</SelectItem>
                    <SelectItem key="HR">HR</SelectItem>
                  </Select>
                <Select
                    classNames={{
                      base: "w-full",
                      trigger: "min-h-12 py-2",
                    }}
                    isMultiline={true}
                    items={users.filter((user) => user.department === toDepartment)}
                    label="Assigned to"
                    labelPlacement="outside"
                    placeholder="Select a user"
                    renderValue={(items) => {
                      return (
                        <div className="flex flex-wrap gap-2">
                          {items.map((item) => (
                            <Chip key={item.id}>{item.data.name}</Chip>
                          ))}
                        </div>
                      );
                    }}
                    selectionMode="multiple"
                    variant="flat"
                    value={Array.from(assignedTo)}
                    onChange={(e) => setAssignedTo(e.target.value)}
                  >
                    {(user) => (
                      <SelectItem key={user.email} textValue={user.name}>
                        <div className="flex gap-2 items-center">
                          <Avatar
                            alt={user.name}
                            className="flex-shrink-0"
                            size="sm"
                            src={user.avatar}
                          />
                          <div className="flex flex-col">
                            <span className="text-small">{user.name}</span>
                            <span className="text-tiny text-default-400">
                              {user.email}
                            </span>
                          </div>
                        </div>
                      </SelectItem>
                    )}
                  </Select>

                  <Input
                    labelPlacement="outside"
                    label="Upload File"
                    type="file"
                    ref={fileRef}
                  />
                </div>
              </ModalBody>
              <ModalFooter className="py-5">
                {/* <Button color="danger" variant="flat" onPress={onClose} >
                  Close
                </Button> */}
                <Button color="primary" fullWidth onPress={addComplaintHandler}>
                  Submit
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
