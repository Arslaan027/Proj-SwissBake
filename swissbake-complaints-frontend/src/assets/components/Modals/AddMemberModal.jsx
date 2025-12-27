import React from 'react'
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
  } from "@heroui/react";


const AddMemberModal = ({isOpen, onOpenChange}) => {


    const addMemberHandler=()=>{

    }


  return (
    <> <Modal
    isOpen={isOpen}
    placement="auto"
    onOpenChange={onOpenChange}
    size="xl"
  >
    <ModalContent>
      {(onClose) => (
        <>
          <ModalHeader className="flex flex-col gap-1">
            Add Member
          </ModalHeader>
          <ModalBody>
          </ModalBody>
              <ModalFooter className="py-5">
                {/* <Button color="danger" variant="flat" onPress={onClose} >
                  Close
                </Button> */}
                <Button color="primary" fullWidth onPress={addMemberHandler}>
                  Submit
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal></>
  )
}

export default AddMemberModal