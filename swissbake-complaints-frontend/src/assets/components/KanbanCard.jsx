import { Avatar, AvatarGroup, Button, Chip, Divider, User } from "@heroui/react";
import { MoreHorizontalIcon } from "lucide-react";
import React, { use, useEffect, useState } from "react";
import { useCountdown } from "../hooks/useCountdown";
import { TaskPriority } from "../utils/enum";
import {
  useDisclosure,
} from "@heroui/react";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";
import ViewTaskDrawer from "./Modals/ViewTaskDrawer";
import Countdown from "./Countdown";
import { useUsers } from "../utils/data";

const KanbanCard = ({ task }) => {
   const [formattedTime, setFormattedTime] = useState(null);
  const { hours, minutes, seconds, isComplete } = useCountdown(
    task?.completionTime
  );
const { data } = useUsers();

  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const priorityChip = {
    [TaskPriority.LOW]: "neutral/50",
    [TaskPriority.MEDIUM]: "yellow-500",
    [TaskPriority.HIGH]: "orange-500",
    [TaskPriority.CRITICAL]: "pink-500",
  };
  function extractTimeFromISO(isoString) {
  const date = new Date(isoString);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

useEffect(() => {
  if (task?.sla_deadline) {
    const time = extractTimeFromISO(task.sla_deadline);
    setFormattedTime(time);
  }
}, [task]);
function formatTime(isoString) {
  const date = new Date(isoString);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}


  return (
    <div className="bg-base-100 p-2.5 mb-1.5 shadow-sm space-y-3 " onClick={onOpen}>
      <div className="flex items-start justify-between gap-x-2">
        <p className="">{task.title}</p>

        <Dropdown>
          <DropdownTrigger>
            <Button isIconOnly variant="light" size="sm">
              <MoreHorizontalIcon className="size-5 stroke-1 shrink-0 text-neutral hover:opacity-75 transition" />
            </Button>
          </DropdownTrigger>
          <DropdownMenu aria-label="Static Actions">
            
            <DropdownItem key="edit" onPress={onOpen}>View</DropdownItem>
            <DropdownItem key="delete" className="text-danger" color="danger">
              Delete Task
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>
      {/* <Divider /> */}
      <div className="flex flex-wrap justify-between items-center">

        {/* <AvatarGroup>
  {task?.created_by_user_name?.split(",").map((userName, index) => {
    const trimmedName = userName.trim();
    const selectedUser = data?.users?.find((user) => user.name === trimmedName);

    if (!selectedUser) return null;

    return (
      <Avatar
        key={selectedUser.id || index}
        size="sm"
        src={selectedUser.avatar}
        name={selectedUser.name}
      />
    );
  })}
</AvatarGroup> */}
 <User
      avatarProps={{
        src: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
      }}
      // description={task?.assigned_to_user_id}
      name={task?.assigned_to_user_name }
    />

        <p className={`text-xs text-${priorityChip[task?.priority]}`}>
          {task?.priority}
        </p>
        <Countdown time={formatTime(task?.sla_deadline)}/>
      </div>

      <ViewTaskDrawer isOpen={isOpen} onOpenChange={onOpenChange} task={task} priorityChip={priorityChip}/>
    </div>
  );
};

export default KanbanCard;
