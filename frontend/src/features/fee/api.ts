import { api } from "../../lib/api";

export interface FeeDataPoint {
  date: string;
  value: number;
}

export const getFeeData = async (entityId: number): Promise<FeeDataPoint[]> => {
  const response = await api.get(`/api/fee/${entityId}`);
  return response.data;
};
