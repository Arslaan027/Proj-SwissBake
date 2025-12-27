import React from "react";
import MembersTable from "../MembersTable";
import Header from "../Header";
import { useDisclosure } from "@heroui/react";
import AddMemberModal from "../Modals/AddMemberModal";

const Members = () => {
  

    const {isOpen, onOpen, onOpenChange} = useDisclosure();
  return (
    <div className="flex flex-col gap-5 w-screen h-screen">
      <Header
        title="Members"
        desc="In this section, you can manage all of your members or users."
      />

      <div className="flex-1 w-full p-5">
        <MembersTable  onOpen={onOpen}/>
      </div>

      <AddMemberModal isOpen={isOpen} onOpenChange={onOpenChange}  />
    </div>
  );
};

export default Members;
