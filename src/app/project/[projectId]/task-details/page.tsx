"use client";
import { get } from "@/actions/common";
import Loading from "@/components/Loading";
import TaskDetails from "@/components/TaskDetails";
import { TASK_DETAILS, USERS } from "@/constants/API_Endpoints";
import { USER } from "@/constants/types";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const TaskDetailsPage = () => {
  const params = useSearchParams();
  const taskId = params.get("taskId");
  const [taskDetails, setTaskDetails] = useState(null);
  const [users, setUser] = useState<USER | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchTaskDetails = async () => {
    try {
      setLoading(true);
      const response: any = await get(TASK_DETAILS + `/${taskId}`);
      const users: USER = await get<USER>(USERS);
      setTaskDetails(response.data);
      setUser(users);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast.error("Something went wrong");
    }
  };
  useEffect(() => {
    fetchTaskDetails();
    const users = localStorage.getItem("users");
    console.log("users - ", users);
  }, []);
  return (
    <div className="grid grid-cols-12 gap-3">
      <div className="col-span-12 m-auto">
        {users && taskDetails ? (
          <TaskDetails
            taskDetails={taskDetails}
            users={users}
            fetchTaskDetails={fetchTaskDetails}
          />
        ) : (
          <Loading isVisible={true} />
        )}
      </div>
    </div>
  );
};

export default TaskDetailsPage;
