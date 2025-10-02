import { get } from "@/actions/common";
import { Card } from "@/components/ui/card";
import { PROJECTS } from "@/constants/API_Endpoints";
import Link from "next/link";
import { useId } from "react";

const Home = async () => {
  const id = useId();
  const projects: any = await get(PROJECTS);
  return (
    <div className="grid grid-cols-12 gap-4">
      {projects ? (
        projects.data.length === 0 ? (
          <div className="text-2xl font-semibold col-span-12 text-center mt-[5rem]">No projects found</div>
        ) : (
          projects.data.map((project: any, index: number) => (
            <Link
              href={`/project/${project.id}?project_name=${project.project_name}`}
              key={`${id}-${index}`}
              className="col-span-3 p-6"
            >
              <Card>
                <h2 className="text-lg font-semibold text-center">
                  {project.project_name}
                </h2>
              </Card>
            </Link>
          ))
        )
      ) : (
        "Loading"
      )}
    </div>
  );
};

export default Home;
