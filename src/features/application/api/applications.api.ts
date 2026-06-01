import { supabase } from "../../../lib/supabase";
import type {
  Application,
  CreateApplicationData,
} from "../types/application.types";

export const getApplications = async (): Promise<Application[]> => {
  const { data, error } = await supabase.from("applications").select("*");
  if (error) {
    throw new Error(error.message);
  }
  return data;
};

export const createApplication = async (
  createApplicationData: CreateApplicationData,
): Promise<Application> => {
  const { data, error } = await supabase
    .from("applications")
    .insert(createApplicationData)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return data;
};
