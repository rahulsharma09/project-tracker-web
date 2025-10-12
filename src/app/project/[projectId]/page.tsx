import { get } from "@/actions/common";
import Table from "@/components/Table";
import { TASKS, USERS } from "@/constants/API_Endpoints";
import { Task, USER } from "@/constants/types";

type ProjectDetailsProps = {
  params: Promise<{ projectId: string }>;
  searchParams: Promise<{ project_name: string }>;
};

type TaskResponse = {
  data: Task[];
};

const ProjectDetails = async ({
  params,
  searchParams,
}: ProjectDetailsProps) => {
  const { projectId } = await params;
  const { project_name } = await searchParams;

  // Fetch tasks
  const taskLists: TaskResponse = await get<TaskResponse>(
    TASKS + `/${projectId}`
  );
  // Fetch Users
  const users: USER = await get<USER>(USERS);

  return (
    <>
      <h1 className="text-xl font-semibold text-gray-900 text-center dark:text-white">
        {project_name} Tasks
      </h1>
      <div className="flex">
        {/* Sidebar stats */}
        <div></div>
        {/* Tasks List */}
        <div className="flex-1">
          {taskLists ? (
            taskLists.data.length === 0 ? (
              <p>No tasks found</p>
            ) : (
              <>
                <Table tasks={taskLists.data} users={users} />
              </>
            )
          ) : (
            "Loading"
          )}
        </div>
      </div>
    </>
  );
};

export default ProjectDetails;
