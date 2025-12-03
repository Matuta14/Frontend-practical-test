export interface User {
  username: string;
  role: "Viewer" | "Editor";
}

export interface TableData {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  joinDate: string;
}

export type SortField = keyof TableData;
export type SortOrder = "asc" | "desc";

export type passStrength = "weak" | "medium" | "strong";
