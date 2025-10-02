"use client";

import { Card } from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import moment from "moment";
import MultiSelect from "./MultiSelect";
import { toast } from "sonner";
import { patch } from "@/actions/common";
import { UPDATE_TASK } from "@/constants/API_Endpoints";
import Loading from "./Loading";
import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import { Button } from "./ui/button";

const TaskDetails = ({
  open,
  setOpen,
  taskDetails,
  users,
  fetchTaskDetails,
}: any) => {
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<string[] | null>(
    taskDetails && taskDetails.assignee_id
  );

  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      status: taskDetails.status ?? 0,
      priority: taskDetails.priority ?? 0,
      assignees: taskDetails.assignees ?? [],
    },
  });

  console.log("task details  - ", taskDetails);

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
      default:
        return "Open";
    }
  };

  const getPriority = (priority: number) => {
    switch (priority) {
      case 0:
        return "Critical";
      case 1:
        return "High";
      case 2:
        return "Medium";
      case 3:
        return "Low";
      default:
        return "Low";
    }
  };

  const handleTaskUpdate = async (data: any) => {
    try {
      console.log("DATA - ", data);
      setLoading(true);
      await patch(UPDATE_TASK + `/${taskDetails.id}`, { ...data });
      fetchTaskDetails();
      reset(data);
      toast.success("Task updated successfully");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while updating task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <p className="text-2xl mb-3">{taskDetails?.name}</p>
      <span className="text-sm">
        Created at{" "}
        {moment(taskDetails.created_at).format("DD MMM YYYY - hh:mm a")}
      </span>

      <div className="flex items-center justify-between">
        <h2 className="mt-4">
          Priority - {getPriority(taskDetails?.priority)}
        </h2>
        <div className="flex items-center gap-6">
          <strong className="text-lg">Status:</strong>
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <Select
                value={String(field.value)}
                onValueChange={(val) => {
                  field.onChange(Number(val));
                  handleSubmit(handleTaskUpdate)();
                }}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={getStatus(field.value)} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Open</SelectItem>
                  <SelectItem value="1">In Progress</SelectItem>
                  <SelectItem value="2">Resolved</SelectItem>
                  <SelectItem value="3">Closed</SelectItem>
                  <SelectItem value="4">Re-Opened</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-8">
        {/* Owner / Assignees */}
        <div className="col-span-3">
          <Card className="px-8 flex flex-col items-center">
            <h3 className="uppercase font-semibold text-xl">Owner</h3>
            <hr className="w-full" />
            <Controller
              control={control}
              name="assignees"
              render={({ field }) => (
                <MultiSelect
                  data={users.data}
                  renderKey="name"
                  valueKey="id"
                  setSelected={setSelected}
                  selected={selected}
                  isUpate={true}
                  handleUpdate={() => {
                    handleTaskUpdate({assignee_id : selected});
                  }}
                />
              )}
            />
          </Card>
        </div>

        {/* Priority */}
        <div className="col-span-3">
          <Card className="px-8 flex flex-col items-center">
            <h3 className="uppercase font-semibold text-xl">Priority</h3>
            <hr className="w-full" />
            <Controller
              control={control}
              name="priority"
              render={({ field }) => (
                <Select
                  value={String(field.value)}
                  onValueChange={(val) => {
                    field.onChange(Number(val));
                    handleSubmit(handleTaskUpdate)();
                  }}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder={getPriority(field.value)} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Critical</SelectItem>
                    <SelectItem value="1">High</SelectItem>
                    <SelectItem value="2">Medium</SelectItem>
                    <SelectItem value="3">Low</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </Card>
        </div>

        {/* Start Date */}
        <div className="col-span-3">
          <Card className="px-8 flex flex-col items-center pb-8">
            <h3 className="text-xl uppercase font-semibold">Start Date</h3>
            <hr className="w-full" />
            <p className="text-xl">
              {moment(taskDetails.start_date).format("DD MMM YYYY")}
            </p>
          </Card>
        </div>

        {/* End Date */}
        <div className="col-span-3">
          <Card className="px-8 flex flex-col items-center pb-8">
            <h3 className="text-xl uppercase font-semibold">End Date</h3>
            <hr className="w-full" />
            <p className="text-xl">
              {moment(taskDetails.end_date).format("DD MMM YYYY")}
            </p>
          </Card>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-3 mt-8">Task Description</h2>
        <hr className="w-full mb-4" />
        <p>{taskDetails.comments}</p>
      </div>

      <Loading isVisible={loading} message={`Updating task`} />
    </>
  );
};

export default TaskDetails;
