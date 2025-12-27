import React, { useEffect } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Input,
  Button,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Chip,
  User,
  Pagination,
  AvatarGroup,
  Avatar,
  Snippet,
} from "@heroui/react";

import { TaskStatus, TaskPriority, TaskStatusList } from "../utils/enum";
import useLocalStorage from "../hooks/useLocalStorage";
import { snakeCaseToTitleCase } from "../utils/common";
import { useCountdown } from "../hooks/useCountdown";
import Countdown from "./Countdown";
import { getAllComplaints, getAllUsers } from "../utils/APIs";
import { useQuery } from "@tanstack/react-query";

export const columns = [
  { name: "ID", uid: "id", sortable: true },
  { name: "COMPLAINT ID", uid: "complaint_ref_id", sortable: true },

  { name: "TITLE", uid: "title", sortable: true },
  { name: "DESCRIPTION", uid: "description", sortable: true },
  { name: "PRIORITY", uid: "priority", sortable: true },
  { name: "DEPARTMENT", uid: "to_department" },
  { name: "ASSIGNED TO", uid: "assigned_to_user_id" },
  { name: "STATUS", uid: "status", sortable: true },
  // { name: "COUNTDOWN", uid: "countdown", sortable: true }, // custom
  { name: "ACTIONS", uid: "actions" }, // custom
];


export const statusOptions = [
  { name: TaskStatusList.OPEN, uid: TaskStatusList.OPEN },
  { name: TaskStatusList.IN_PROGRESS, uid: TaskStatusList.IN_PROGRESS },
  { name: TaskStatusList.RESOLVED, uid: TaskStatusList.RESOLVED },
  { name: TaskStatusList.CLOSE, uid: TaskStatusList.CLOSE },
];
export const priorityOptions = [
  { name: TaskPriority.LOW, uid: TaskPriority.LOW },
  { name: TaskPriority.MEDIUM, uid: TaskPriority.MEDIUM },
  { name: TaskPriority.HIGH, uid: TaskPriority.HIGH },
  { name: TaskPriority.CRITICAL, uid: TaskPriority.CRITICAL },
];

export function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";
}

export const PlusIcon = ({ size = 24, width, height, ...props }) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={size || height}
      role="presentation"
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
      >
        <path d="M6 12h12" />
        <path d="M12 18V6" />
      </g>
    </svg>
  );
};

export const VerticalDotsIcon = ({ size = 24, width, height, ...props }) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={size || height}
      role="presentation"
      viewBox="0 0 24 24"
      width={size || width}
      {...props}
    >
      <path
        d="M12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
        fill="currentColor"
      />
    </svg>
  );
};

export const SearchIcon = (props) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <path
        d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M22 22L20 20"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};

export const ChevronDownIcon = ({ strokeWidth = 1.5, ...otherProps }) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...otherProps}
    >
      <path
        d="m19.92 8.95-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};

const TaskPriorityColorMap = {
  [TaskPriority.LOW]: "neutral/50",
  [TaskPriority.MEDIUM]: "yellow-500",
  [TaskPriority.HIGH]: "orange-500",
  [TaskPriority.CRITICAL]: "pink-500",
};
const TaskStatusColorMap = {
  [TaskPriority.LOW]: "neutral/50",
  [TaskPriority.MEDIUM]: "yellow-500",
  [TaskPriority.HIGH]: "orange-500",
  [TaskPriority.CRITICAL]: "pink-500",
};

const statusChipMap = {
  [TaskStatusList.OPEN]: (
    <Chip className="size-[18px] text-violet-500 bg-violet-500/15">
      {snakeCaseToTitleCase(TaskStatusList.OPEN)}
    </Chip>
  ),
  [TaskStatusList.CLOSED]: (
    <Chip className="size-[18px] text-orange-500 bg-orange-500/15">
      {snakeCaseToTitleCase(TaskStatusList.CLOSE)}
    </Chip>
  ),
  [TaskStatusList.IN_PROGRESS]: (
    <Chip className="size-[18px] text-yellow-500 bg-yellow-500/15">
      {snakeCaseToTitleCase(TaskStatusList.IN_PROGRESS)}
    </Chip>
  ),
  [TaskStatusList.RESOLVED]: (
    <Chip className="size-[18px] text-emerald-500 bg-emerald-500/15">
      {snakeCaseToTitleCase(TaskStatusList.RESOLVED)}
    </Chip>
  ),
};

const INITIAL_VISIBLE_COLUMNS = [
  "title",
  "priority",
  "to_department",
  "assigned_to_user_id",
  "status",
  // "countdown",
  "actions",
];

export default function TaskTable({myTaskList}) {
  const [filterValue, setFilterValue] = React.useState("");
  const [selectedKeys, setSelectedKeys] = React.useState(new Set([]));
  const [visibleColumns, setVisibleColumns] = React.useState(
    new Set(INITIAL_VISIBLE_COLUMNS)
  );
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [priorityFilter, setPriorityFilter] = React.useState("all");
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [sortDescriptor, setSortDescriptor] = React.useState({
    column: "age",
    direction: "ascending",
  });
  
  const[users, setUsers] = React.useState([]);

  // const [myTaskList, _] = useLocalStorage("myTasks", []);
  const firstTask = myTaskList?.[0]; // get the first task (or any task you want to base countdown on)
const { hours, minutes, seconds, isComplete } = useCountdown(
  firstTask?.completionTime
);


  const [page, setPage] = React.useState(1);
   
const { data: allUsersData } = useQuery({
    queryKey: ["usersData"],
    queryFn: getAllUsers,
    enabled: true,
    cacheTime: 10000,
    staleTime: 10000,
   
    onError: (error) => {
      console.error("Error fetching users:", error);
    },
  });

  useEffect(() => {
    if (allUsersData) { 
      setUsers(allUsersData.users || []);
      console.log("Fetched users:", allUsersData.users);
    }
  }, [allUsersData]);

useEffect(() => {
  console.log("Updated myTaskList:", myTaskList);
}, [myTaskList]);



  const hasSearchFilter = Boolean(filterValue);

  const headerColumns = React.useMemo(() => {
    if (visibleColumns === "all") return columns;

    return columns.filter((column) =>
      Array.from(visibleColumns).includes(column.uid)
    );
  }, [visibleColumns]);

  const filteredItems = React.useMemo(() => {
    let filteredTasks = [...myTaskList];

    if (hasSearchFilter) {
      filteredTasks = filteredTasks.filter((_task) => {
        console.log({ _task });
        return (
          _task?.to_department
            .toLowerCase()
            .includes(filterValue?.toLowerCase()) ||
          _task?.title
            .toLowerCase()
            .includes(filterValue?.toLowerCase())||
            _task?.assigned_to_user_id
              .toLowerCase()
              .includes(filterValue?.toLowerCase())||
              _task?.description
                .toLowerCase()
                .includes(filterValue?.toLowerCase())||
                _task?.id
                  .toLowerCase()
                  .includes(filterValue?.toLowerCase())
             
        );
      });
    } 
    if (
      statusFilter !== "all" &&
      Array.from(statusFilter).length !== statusOptions.length
    ) {
      filteredTasks = filteredTasks.filter((task) =>
        Array.from(statusFilter).includes(task.status)
      );
    }
    if (
      priorityFilter !== "all" &&
      Array.from(priorityFilter).length !== priorityOptions.length
    ) {
      filteredTasks = filteredTasks.filter((task) =>
        Array.from(priorityFilter).includes(task.priority)
      );
    }

    return filteredTasks;
  }, [users, filterValue, statusFilter, priorityFilter]);

  const pages = Math.ceil(filteredItems.length / rowsPerPage) || 1;

  const items = React.useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    return filteredItems.slice(start, end);
  }, [page, filteredItems, rowsPerPage]);

  const sortedItems = React.useMemo(() => {
    return [...items].sort((a, b) => {
      const first = a[sortDescriptor.column];
      const second = b[sortDescriptor.column];
      const cmp = first < second ? -1 : first > second ? 1 : 0;

      return sortDescriptor.direction === "descending" ? -cmp : cmp;
    });
  }, [sortDescriptor, items]);

  const renderCell = React.useCallback((task, columnKey) => {
    const cellValue = task[columnKey];

    switch (columnKey) {
      case "assigned_to_user_id":
        return (
          // <AvatarGroup>
          //   {task?.assigned_to_user_id.split(",").map((userEmail) => {
          //     let selectedUser = users?.find((user) => user?.email === userEmail); 
          //     console.log("selectedUser", selectedUser); 
          //     return <Avatar size="sm" src={selectedUser.avatar} />;
          //   })}
          // </AvatarGroup>
          <p>{cellValue}</p>
        );
      case "priority":
        return (
          <p className={`text-xs text-${TaskPriorityColorMap[task?.priority]}`}>
            {task?.priority}
          </p>
        );
      case "complaint_ref_id":
        return (
          <Snippet size="sm" symbol="">{cellValue}</Snippet>
        );
      case "status":
        return statusChipMap[task?.status];
      // case "countdown":
      //   return <Countdown time={task?.completionTime} />;
      case "actions":
        return (
          <div className="relative flex justify-end items-center gap-2">
            <Dropdown>
              <DropdownTrigger>
                <Button isIconOnly size="sm" variant="light">
                  <VerticalDotsIcon className="text-default-300" />
                </Button>
              </DropdownTrigger>
              <DropdownMenu>
                <DropdownItem key="view">View</DropdownItem>
                <DropdownItem key="edit">Edit</DropdownItem>
                <DropdownItem key="delete">Delete</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        );
      default:
        return cellValue;
    }
  }, []);

  const onNextPage = React.useCallback(() => {
    if (page < pages) {
      setPage(page + 1);
    }
  }, [page, pages]);

  const onPreviousPage = React.useCallback(() => {
    if (page > 1) {
      setPage(page - 1);
    }
  }, [page]);

  const onRowsPerPageChange = React.useCallback((e) => {
    setRowsPerPage(Number(e.target.value));
    setPage(1);
  }, []);

  const onSearchChange = React.useCallback((value) => {
    if (value) {
      setFilterValue(value);
      setPage(1);
    } else {
      setFilterValue("");
    }
  }, []);

  const onClear = React.useCallback(() => {
    setFilterValue("");
    setPage(1);
  }, []);

  const topContent = React.useMemo(() => {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between gap-3 items-end">
          <Input
            isClearable
            className="w-full sm:max-w-[44%]"
            placeholder="Search by title, description, department and assigned user"
            startContent={<SearchIcon />}
            value={filterValue}
            onClear={() => onClear()}
            onValueChange={onSearchChange}
             size="sm"
          />
          <div className="flex gap-3">
          <Dropdown>
              <DropdownTrigger className="hidden sm:flex">
                <Button
                  endContent={<ChevronDownIcon className="text-small" />}
                  size="sm"
                  variant="flat"
                >
                  Priority
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                disallowEmptySelection
                aria-label="Table Columns"
                closeOnSelect={false}
                selectedKeys={priorityFilter}
                selectionMode="multiple"
                onSelectionChange={setPriorityFilter}
              >
                {priorityOptions.map((priority) => (
                  <DropdownItem key={priority.uid} className="capitalize">
                    {capitalize(priority.name)}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
            <Dropdown>
              <DropdownTrigger className="hidden sm:flex">
                <Button
                  endContent={<ChevronDownIcon className="text-small" />}
                  variant="flat"
                   size="sm"
                >
                  Status
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                disallowEmptySelection
                aria-label="Table Columns"
                closeOnSelect={false}
                selectedKeys={statusFilter}
                selectionMode="multiple"
                onSelectionChange={setStatusFilter}
              >
                {statusOptions.map((status) => (
                  <DropdownItem key={status.uid} className="capitalize">
                    {capitalize(status.name)}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
            <Dropdown>
              <DropdownTrigger className="hidden sm:flex">
                <Button
                  endContent={<ChevronDownIcon className="text-small" />}
                  variant="flat"
                   size="sm"
                >
                  Columns
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                disallowEmptySelection
                aria-label="Table Columns"
                closeOnSelect={false}
                selectedKeys={visibleColumns}
                selectionMode="multiple"
                onSelectionChange={setVisibleColumns}
              >
                {columns.map((column) => (
                  <DropdownItem key={column.uid} className="capitalize">
                    {capitalize(column.name)}
                  </DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
            <Button color="primary" endContent={<PlusIcon />}  size="sm">
              Add New
            </Button>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-default-400 text-small">
            Total {users.length} users
          </span>
          <label className="flex items-center text-default-400 text-small">
            Rows per page:
            <select
              className="bg-transparent outline-none text-default-400 text-small"
              onChange={onRowsPerPageChange}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
            </select>
          </label>
        </div>
      </div>
    );
  }, [
    filterValue,
    statusFilter,
    priorityFilter,
    visibleColumns,
    onRowsPerPageChange,
    users.length,
    onSearchChange,
    hasSearchFilter,
  ]);

  const bottomContent = React.useMemo(() => {
    return (
      <div className="py-2 px-2 flex justify-between items-center">
        <span className="w-[30%] text-small text-default-400">
          {selectedKeys === "all"
            ? "All items selected"
            : `${selectedKeys.size} of ${filteredItems.length} selected`}
        </span>
        <Pagination
          isCompact
          showControls
          showShadow
          color="primary"
          page={page}
          total={pages}
          onChange={setPage}
        />
        <div className="hidden sm:flex w-[30%] justify-end gap-2">
          <Button
            isDisabled={pages === 1}
            size="sm"
            variant="flat"
            onPress={onPreviousPage}
          >
            Previous
          </Button>
          <Button
            isDisabled={pages === 1}
            size="sm"
            variant="flat"
            onPress={onNextPage}
          >
            Next
          </Button>
        </div>
      </div>
    );
  }, [selectedKeys, items.length, page, pages, hasSearchFilter]);

  return (
    <Table
      isHeaderSticky
      removeWrapper
      aria-label="Example table with custom cells, pagination and sorting"
      bottomContent={bottomContent}
      bottomContentPlacement="outside"
      classNames={{
        wrapper: "max-h-[682px]",
      }}
      selectedKeys={selectedKeys}
      selectionMode="multiple"
      sortDescriptor={sortDescriptor}
      topContent={topContent}
      topContentPlacement="outside"
      onSelectionChange={setSelectedKeys}
      onSortChange={setSortDescriptor}
    >
      <TableHeader columns={headerColumns}>
        {(column) => (
          <TableColumn
            key={column.uid}
            align={column.uid === "actions" ? "center" : "start"}
            allowsSorting={column.sortable}
          >
            {column.name}
          </TableColumn>
        )}
      </TableHeader>
      <TableBody emptyContent={"No users found"} items={sortedItems}>
        {(item) => (
          <TableRow key={item.id}>
            {(columnKey) => (
              <TableCell>{renderCell(item, columnKey)}</TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
