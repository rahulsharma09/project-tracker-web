"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { USER } from "@/constants/types";
import { uid } from "@/lib/utils";
import { toast } from "sonner";
import { post } from "@/actions/common";
import { CREATE_TASKS } from "@/constants/API_Endpoints";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";
import MultiSelect from "./MultiSelect";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  priority: z.string(),
  start_date: z.string().nullable().optional(),
  end_date: z.string().nullable().optional(),
  comments: z.string().optional(),
  assignee: z.string(),
  project_id: z.number(),
});

type FormValues = z.infer<typeof formSchema>;

const CreateTask = ({ open, setOpen, users }: any) => {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [selected, setSelected] = useState<string[]>([]);
  const { projectId } = params;
  const projectIdNum = projectId
    ? parseInt(projectId as string, 10)
    : undefined;
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      priority: "",
      start_date: null,
      end_date: null,
      comments: "",
      assignee: "",
      project_id: projectIdNum,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    const taskData = {
      ...data,
      status: 0,
      assignee_id: selected,
      priority: parseInt(data.priority),
    };
    try {
      const taskCreation = await post(CREATE_TASKS, taskData);
      console.log(taskCreation);
      router.refresh();
      setLoading(false);
      setOpen(false);
      toast.success("Task created successfully");
    } catch (error: any) {
      toast.error("Something went wrong");
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="text-xl text-center font-semibold">
            Create Task
          </SheetTitle>
          <div>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6 max-w-lg"
              >
                {/* Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Task Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter task name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Priority */}
                <FormField
                  control={form.control}
                  name="priority"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Priority</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value={`${0}`}>Critical</SelectItem>
                          <SelectItem value={`${1}`}>High</SelectItem>
                          <SelectItem value={`${2}`}>Medium</SelectItem>
                          <SelectItem value={`${3}`}>Low</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Start Date */}
                <FormField
                  control={form.control}
                  name="start_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start Date</FormLabel>
                      <FormControl>
                        <Input
                          type="datetime-local"
                          {...field}
                          value={field.value ?? ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* End Date */}
                <FormField
                  control={form.control}
                  name="end_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>End Date</FormLabel>
                      <FormControl>
                        <Input
                          type="datetime-local"
                          {...field}
                          value={field.value ?? ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Comments */}
                <FormField
                  control={form.control}
                  name="comments"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Comments</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Enter comments" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Assignee */}
                <FormField
                  control={form.control}
                  name="assignee"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Owner</FormLabel>
                      <MultiSelect
                        data={users.data}
                        renderKey="name"
                        valueKey="id"
                        setSelected={setSelected}
                        selected={selected}
                      />
                      {/* <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select assignee" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {users &&
                            users.data.map((user: USER) => (
                              <SelectItem
                                value={user.id.toString()}
                                key={uid()}
                              >
                                {user.name}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select> */}
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit Button */}
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Creating.." : "Create"}
                </Button>
              </form>
            </Form>
          </div>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};

export default CreateTask;
