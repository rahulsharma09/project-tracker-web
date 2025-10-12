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
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { get, post } from "@/actions/common";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";
import MultiSelect from "./MultiSelect";
import { TASKS } from "@/constants/API_Endpoints";

const formSchema = z.object({
  priority: z.string().nullable().optional(),
  start_date: z.string().nullable().optional(),
  end_date: z.string().nullable().optional(),
  assignee: z.string().nullable().optional(),
  project_id: z.number().nullable().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const Filters = ({ open, setOpen, users, setTaskData }: any) => {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [filterLoading, setFilterLoading] = useState<boolean>(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [isFiltered, setIsFiltered] = useState<any>(null);
  const { projectId } = params;
  const projectIdNum = projectId
    ? parseInt(projectId as string, 10)
    : undefined;
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      priority: "",
      start_date: null,
      end_date: null,
      assignee: "",
    },
  });

  const fetchFilteredTasks = async (filters: object) => {
    try {
      const response = await get(TASKS + `/${projectId}`, filters);
      return response;
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const resetFilters = async () => {
    try {
      setFilterLoading(true);
      const filteredTasks: any = await fetchFilteredTasks({});
      setTaskData(filteredTasks.data);
      router.refresh();
      setFilterLoading(false);
      setOpen(false);
      toast.success("Filters removed");
    } catch (error) {
      setFilterLoading(false);

      toast.error("Something went wrong");
    }
  };

  const onSubmit = async (data: FormValues) => {
    console.log("trigger", data);
    setLoading(true);
    const filters = {
      ...data,
      status: status,
      assignee_id: selected,
      priority: parseInt(data.priority ?? ""),
    };
    setIsFiltered(filters);
    try {
      const filteredTasks: any = await fetchFilteredTasks(filters);
      setTaskData(filteredTasks.data);
      router.refresh();
      setLoading(false);
      setOpen(false);
      toast.success("Filters applied");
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
            Apply Filters
          </SheetTitle>
          <div>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6 max-w-lg"
              >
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
                          <SelectTrigger className="w-full">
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

                {/* Submit Button */}
                <Button type="submit" className="w-full">
                  {loading ? "Applying.." : "Apply"}
                </Button>

                {}
              </form>
            </Form>
            {isFiltered && (
              <Button
                className="w-full mt-4 bg-red-700 text-white hover:bg-red-900"
                onClick={resetFilters}
              >
                {filterLoading ? "Removing.." : "Remove Filters"}
              </Button>
            )}
          </div>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};

export default Filters;
