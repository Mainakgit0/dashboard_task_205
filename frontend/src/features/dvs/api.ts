import { api } from "../../lib/api";

export interface DVSDataPoint {
  date: string;
  value: number;
}

export const getDVSData = async (courseId: number): Promise<DVSDataPoint[]> => {
  const response = await api.get(`/api/dvs/${courseId}`);
  return response.data;
};
