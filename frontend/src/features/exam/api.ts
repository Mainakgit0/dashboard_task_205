import { api } from "../../lib/api";

export interface ExamStockResponse {
  value: number;
  min: number;
  max: number;
}

export const getExamStock = async (id: number): Promise<ExamStockResponse> => {
  const response = await api.get(`/api/exam/${id}`);
  return response.data;
};
