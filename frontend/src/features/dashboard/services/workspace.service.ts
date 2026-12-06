import { api } from "@/features/auth/services/api";
export type RecordData = Record<string, any>;
export const listRecords = async (path: string): Promise<RecordData[]> => {
  const data = await api(path);
  if (!Array.isArray(data)) throw new Error("Unexpected list response");
  return data;
};
export const getRecord = (path: string): Promise<RecordData> => api(path);
export const mutateRecord = (path: string, method: string, data?: RecordData) => api(path, { method, ...(data === undefined ? {} : { body: JSON.stringify(data) }) });
