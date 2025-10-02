export type Task = {
  id: number;
  name: string;
  priority: number;
  start_date: string;
  end_date: string;
  comments: string;
  project_id: number;
  status: number;
  assignee_id: number;
  assignees: [];
  user_id: number;
  assignee_name: string;
  assignee_email: string;
};

export type USER = {
  id: number;
  name: string;
  email: string;
  role_id: number;
};
