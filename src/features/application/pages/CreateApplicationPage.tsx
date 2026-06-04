import { useForm } from "react-hook-form";
import type {
  ApplicationFormData,
  CreateApplicationData,
} from "../types/application.types";
import { createApplication } from "../api/applications.api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { applicationKeys } from "../api/queryKeys";

export default function CreateApplicationPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationFormData>();

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: applicationKeys.all });
    },
  });

  const { isPending } = mutation;

  const onSubmit = (data: ApplicationFormData) => {
    const applicationDate = new Date().toISOString();

    const applicationData: CreateApplicationData = {
      ...data,
      applicationDate,
    };

    mutation.mutate(applicationData);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="companyName">company name</label>
          <input
            className="border border-red-100 w-100"
            type="text"
            id="companyName"
            {...register("companyName")}
          />
        </div>
        <div>
          <label htmlFor="position">position</label>
          <input
            className="border border-red-100 w-100"
            type="text"
            id="position"
            {...register("position")}
          />
        </div>
        <div>
          <label htmlFor="location">location</label>
          <input
            className="border border-red-100 w-100"
            type="text"
            id="location"
            {...register("location")}
          />
        </div>
        <div>
          <label htmlFor="jobUrl">job URL</label>
          <input
            className="border border-red-100 w-100"
            type="text"
            id="jobUrl"
            {...register("jobUrl")}
          />
        </div>
        <button type="submit" disabled={isPending}>
          {isPending ? "creating..." : "create"}
        </button>
      </form>
    </div>
  );
}
