import { useQuery } from "@tanstack/react-query";
import { getApplications } from "../api/applications.api";

export const useApplications = () => {
  return useQuery({ queryKey: ["applications"], queryFn: getApplications });
};
