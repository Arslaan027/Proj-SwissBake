import React, { useEffect, useRef, useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  Button,
  AvatarGroup,
  Avatar,
  Divider,
  Tabs,
  Tab,
  User,
} from "@heroui/react";
import toast from "react-hot-toast";
import { useUsers } from "../../utils/data";
import { useCountdown } from "../../hooks/useCountdown";
import Countdown from "../Countdown";
import { BiCommentAdd } from "react-icons/bi";
import { History } from "lucide-react";
import { TaskStatus } from "../../utils/enum";
import CommentSection from "../CommentSection";
import { addComments, getAllLogs, getAllUsers } from "../../utils/APIs";
import { useQuery, useMutation } from "@tanstack/react-query";

const ViewTaskDrawer = ({ isOpen, onOpenChange, task, priorityChip }) => {
  const { hours, minutes, seconds } = useCountdown(task?.completionTime);
 const [formattedTime, setFormattedTime] = useState(null);
const [commentText, setCommentText] = useState("");
const [mentionSuggestions, setMentionSuggestions] = useState([]);
const [mentionDropdownOpen, setMentionDropdownOpen] = useState(false);
const [selectedMention, setSelectedMention] = useState(null);
const textareaRef = useRef(null);
const { data } = useUsers();

  const userDetails = JSON.parse(localStorage.getItem("user_details"));
  const userId = userDetails?.userId;

  const { data: allLogData } = useQuery({
    queryKey: ["allLog"],
    queryFn: getAllLogs,
    enabled: true,
    cacheTime: 10000,
    staleTime: 10000,
    onError: (error) => {
      console.error("Error fetching logs:", error);
    },
  });

  const { mutate: mutateAddComment } = useMutation({
    mutationFn: addComments,
    onSuccess: () => {
      toast.success(`Added Comment Successfully`);
    },
    onError: (error) => {
      console.error("Error:", error.message);
    },
  });

 const { data: allUsers = [] } = useQuery({
  queryKey: ["allUsers"],
  queryFn: getAllUsers,
});

const mentionCandidates = allUsers?.users?.map(user => ({
  name: user.fullName,
  empId: user.empId,
}));

const handleCommentChange = (e) => {
  const val = e.target.value;
  setCommentText(val);

  const lastAt = val.lastIndexOf("@");
  if (lastAt !== -1) {
    const mentionTerm = val.slice(lastAt + 1).trim().toLowerCase();
    if (mentionTerm.length > 0) {
      const filtered = allUsers?.users?.filter((user) =>
        user.name?.toLowerCase().includes(mentionTerm)
      );
      setMentionSuggestions(filtered);
      setMentionDropdownOpen(filtered.length > 0);
    } else {
      setMentionDropdownOpen(false);
    }
  } else {
    setMentionDropdownOpen(false);
  }
};

const insertMention = (user) => {
  const lastAt = commentText.lastIndexOf("@");
  const before = commentText.slice(0, lastAt);
  const after = commentText.slice(lastAt).split(" ")[1] || "";
  const newText = `${before}@${user.name} ${after}`.trim();
  setCommentText(newText);
  setMentionDropdownOpen(false);
  setSelectedMention(user); // save full user (empId, name, etc.)
  textareaRef.current?.focus();
};

const handlePostComment = () => {
  if (!commentText.trim()) {
    toast.error("Comment cannot be empty");
    return;
  }

  const userDetails = JSON.parse(localStorage.getItem("user_details"));

  // Remove @username from commentText before sending
  const cleanedCommentText = commentText.replace(/@\w+\s?/, "").trim();

  mutateAddComment({
    complaint_id: task?.complaint_ref_id,
    comment_text: cleanedCommentText,
    mention: selectedMention?.empId ?? null,
  });

  setCommentText("");
  setSelectedMention(null);
};
useEffect(() => {
  console.log("logData",allLogData?.logs)
  console.log("task", task)

console.log("data", data?.users)
},[allLogData,task,data])
function extractTimeFromISO(isoString) {
  const date = new Date(isoString);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}
useEffect(() => {
  if (task) {
    const time = extractTimeFromISO(task.sla_deadline);
    setFormattedTime(time);
  }
},[task])
useEffect(() => {
 
    console.log("Formatted Time:", formattedTime);
  
},[formattedTime])
function formatTime(isoString) {
  const date = new Date(isoString);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

  return (
    <Drawer isOpen={isOpen} onOpenChange={onOpenChange} size="3xl">
      <DrawerContent>
        {(onClose) => (
          <>
            <DrawerHeader className="flex flex-col gap-1">
              <div className="flex flex-col leading-tight">
                <h1>{task?.title}</h1>
                <p className={`text-xs text-${priorityChip[task?.priority]}`}>
                  {task?.priority}
                </p>
              </div>
            </DrawerHeader>
            <DrawerBody>
              <div className="flex flex-col gap-2">
                <h1 className="text-neutral/40">Description</h1>
                <p className="p-2 border min-h-40 max-h-60 rounded-xl">
                  {task?.description}
                </p>
              </div>
              <Divider />
              <div className="flex justify-between">
                <div className="flex flex-col gap-2">
                  <h1 className="text-neutral/40">SLA (Resolution Deadline)</h1>
                  <Countdown time={formatTime(task?.sla_deadline)} size="md" />
                </div>
                <div className="flex flex-col gap-2">
                  <h1 className="text-neutral/40">Department</h1>
                  <p>Logistics</p>
                </div>
                <div className="flex flex-col gap-2">
                  <h1 className="text-neutral/40">Status</h1>
                  <p>{TaskStatus.IN_PROGRESS}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <h1 className="text-neutral/40">Complaint Assigned To</h1>
                 {/* <AvatarGroup>
                  {(task?.created_by_user_name || "")
                    .split(",")
                    .map((userNameRaw, index) => {
                      const userName = userNameRaw.trim(); // Match safely
                      const selectedUser = data?.users?.find(
                        (user) => user.name === userName
                      );

                      return selectedUser ? (
                        <Avatar
                          key={selectedUser.id || index}
                          size="sm"
                          src="https://i.pravatar.cc/150?u=a042581f4e29026024d" 
                          name={userNameRaw} // show full untrimmed name as fallback
                          title={userNameRaw} // optional: tooltip on hover
                        />
                      ) : null;
                    })}
                </AvatarGroup> */}
                <User
      avatarProps={{
        src: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
      }}
      description={task?.assigned_to_user_id}
      name={task?.assigned_to_user_name }
    />

                {/* <div className="space-y-1">
  {(task?.created_by_user_name || "")
    .split(",")
    .map((name, index) => {
      const fullName = name.trim();
      const user = data?.users?.find((u) => u.name === fullName);

      return user ? (
        <div key={index} className="flex items-center space-x-2">
          <img
            src={user.avatar}
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="text-sm font-medium text-neutral-800">
            {user.name}
          </span>
        </div>
      ) : null;
    })}
</div> */}


                </div>
              </div>
              <Divider />
              <div className="flex flex-col gap-5 mt-4">
                <h1 className="text-lg text-neutral/40 font-extrabold">Activity</h1>
                <Tabs aria-label="Options" color="default" variant="bordered">
                  <Tab
                    key="comments"
                    title={
                      <div className="flex items-center space-x-2">
                        <BiCommentAdd />
                        <span>Comments</span>
                      </div>
                    }
                  >
                    <div className="flex gap-4 items-start">
                      <Avatar showFallback name="SA" />
                      <div className="flex flex-col gap-3 w-full relative">
                      <CommentSection/>

                        <textarea
                          ref={textareaRef}
                          value={commentText}
                          onChange={handleCommentChange}
                          placeholder="Type @ to mention someone and add comment..."
                          className="border p-2 rounded-md w-full resize-none"
                          rows={3}
                        />

                        {mentionDropdownOpen && mentionSuggestions.length > 0 && (
                          <div className="absolute z-10 top-full left-0 mt-1 bg-white border rounded shadow max-h-48 overflow-y-auto w-full">
                            {mentionSuggestions.map((user) => (
                              <div
                                key={user.empId}
                                onClick={() => insertMention(user)}
                                className="px-4 py-2 hover:bg-blue-100 text-sm text-black cursor-pointer"
                              >
                                {user.name} <span className="text-gray-500">({user.empId})</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <Button color="primary" onPress={handlePostComment}>
                          Post Comment
                        </Button>


                                              </div>
                                            </div>
                                          </Tab>
                                          <Tab
                                            key="history"
                                            title={
                                              <div className="flex items-center space-x-2">
                                                <History size="18" />
                                                <span>History</span>
                                              </div>
                                            }
                                          >
                                            <div className="flex flex-col gap-3 mt-4 max-h-72 overflow-y-auto">
                                              {allLogData?.logs && allLogData?.logs?.length > 0 ? (
                          allLogData?.logs?.map((log, idx) => (
                            <div
                              key={idx}
                              className="border p-2 rounded-lg bg-gray-50 shadow-sm"
                            >
                              <p className="text-sm text-gray-600">
                                <strong>Time:</strong> {new Date(log.createdAt).toLocaleString()}
                              </p>
                              <p className="text-sm text-gray-700">
                                <strong>Action:</strong> {log.actionType}
                              </p>
                              <p className="text-sm text-gray-700">
                                <strong>Performed By:</strong> {log.CreateByUserName} ({log.generatedBy})
                              </p>
                              <p className="text-sm text-gray-700">
                                <strong>Department:</strong> {log.department}
                              </p>
                              <p className="text-sm text-gray-700">
                                <strong>Log Message:</strong> {log.logMsg}
                              </p>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-gray-400">No history logs available.</p>
                        )}

                         
                    </div>
                  </Tab>
                </Tabs>
              </div>
            </DrawerBody>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
};

export default ViewTaskDrawer;
