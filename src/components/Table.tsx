"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Task } from "@/constants/types";
import moment from "moment";
import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import CreateTask from "./CreateTask";
import TaskDetails from "./TaskDetails";
import { toast } from "sonner";
import { TASK_DETAILS, TASKS } from "@/constants/API_Endpoints";
import { get } from "@/actions/common";
import { uid } from "@/lib/utils";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Filters from "./Filters";

const DataTable = dynamic(() => import("react-data-table-component"), {
  ssr: false,
});

const Table = ({ tasks, users }: any) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const projectName = searchParams.get("project_name");
  const [status, setStatus] = useState<number>();
  const [createTask, setCreateTask] = useState(false);
  const [openFilters, setOpenFilters] = useState(false);
  const [taskData, setTaskData] = useState(null);

  const handleTicketDetails = async (id: number) => {
    try {
      router.push(
        `${pathname}/task-details?project_name=${projectName}&taskId=${id}`
      );
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const getStatus = (status: number) => {
    switch (status) {
      case 0:
        return "Open";
      case 1:
        return "In Progress";
      case 2:
        return "Resolved";
      case 3:
        return "Closed";
      case 4:
        return "Re-Opened";
    }
  };

  const columns = [
    {
      name: "Task ID",
      selector: (row: Task) => row.id,
      sortable: true,
    },
    {
      name: "Name",
      selector: (row: Task) => row.name,
      sortable: true,
    },
    {
      name: "Owner",
      selector: (row: Task) => row.assignee_name,
      sortable: true,
      cell: (row: Task) => (
        <div className="flex items-center gap-2">
          {row.assignees.map((asignee: any) => (
            <div className="bg-gray-200 py-1 px-3 rounded-lg" key={uid()}>
              <p>{asignee.name}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      name: "Start Date",
      selector: (row: Task) => row.start_date,
      sortable: true,
      cell: (row: Task) => (
        <span>{moment(row.start_date).format("DD MMM YYYY")}</span>
      ),
    },
    {
      name: "End Date",
      selector: (row: Task) => row.end_date,
      sortable: true,
      cell: (row: Task) => (
        <span>{moment(row.start_date).format("DD MMM YYYY")}</span>
      ),
    },
    {
      name: "Priority",
      selector: (row: Task) => row.priority,
      sortable: true,
      cell: (row: Task) => (
        <div>
          {row.priority == 0 ? (
            <div className="critical">Critical</div>
          ) : row.priority == 1 ? (
            <div className="high">High</div>
          ) : row.priority == 2 ? (
            <div className="medium">Medium</div>
          ) : row.priority == 3 ? (
            <div className="low">Low</div>
          ) : (
            <div className="bg-blue-500 py-1 px-3 text-white rounded-sm">
              Suggestion
            </div>
          )}
        </div>
      ),
    },
    {
      name: "Status",
      selector: (row: Task) => row.status,
      sortable: true,
      cell: (row: Task) => (
        <div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">{getStatus(row.status)}</Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <h2 className="text-center font-semibold text-lg ">
                Change Status
              </h2>
              <hr className="mb-3" />
              <div className="grid grid-cols-12 text-center">
                <div
                  className={`col-span-6 rounded-full mb-4 hover:cursor-pointer ${
                    status === row.status
                      ? "border border-green-600"
                      : "border border-transparent"
                  }`}
                  onClick={() => setStatus(0)}
                >
                  Open
                </div>
                <div
                  className={`col-span-6 rounded-full mb-4 hover:cursor-pointer ${
                    status === 1
                      ? "border border-green-600"
                      : "border border-transparent"
                  }`}
                  onClick={() => setStatus(1)}
                >
                  In Progress
                </div>
                <div
                  className={`col-span-6 rounded-full mb-4 hover:cursor-pointer ${
                    status === 2
                      ? "border border-green-600"
                      : "border border-transparent"
                  }`}
                  onClick={() => setStatus(2)}
                >
                  Resolved
                </div>
                <div
                  className={`col-span-6 rounded-full mb-4 hover:cursor-pointer ${
                    status === 3
                      ? "border border-green-600"
                      : "border border-transparent"
                  }`}
                  onClick={() => setStatus(3)}
                >
                  Closed
                </div>
              </div>
              <Button className="w-full">Update Status</Button>
            </PopoverContent>
          </Popover>
        </div>
      ),
    },
    {
      name: "Action",
      selector: (row: Task) => row.status,
      sortable: true,
      cell: (row: Task) => (
        <Button
          variant="link"
          className="hover:cursor-pointer"
          onClick={() => handleTicketDetails(row.id)}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <>
      <div className="flex justify-end gap-4 mb-4">
        <Button
          className="bg-white hover:bg-gray-300 hover:cursor-pointer"
          onClick={() => setOpenFilters(true)}
        >
          Filters
        </Button>
        <Button
          className="bg-white hover:bg-gray-300 hover:cursor-pointer"
          onClick={() => setCreateTask(true)}
        >
          Create Task
        </Button>
      </div>
      <DataTable
        columns={columns}
        data={taskData ? taskData : tasks}
        pagination
      />
      <CreateTask open={createTask} setOpen={setCreateTask} users={users} />
      <Filters
        open={openFilters}
        setOpen={setOpenFilters}
        users={users}
        setTaskData={setTaskData}
      />
    </>
  );
};

export default Table;
