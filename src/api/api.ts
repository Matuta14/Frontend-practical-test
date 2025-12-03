import { TableData } from "../types";

const API_URL = "http://localhost:3001/users";

export const fetchTableData = async (): Promise<TableData[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }
    const users = await response.json();
    return users;
  } catch (error) {
    console.error("Error fetching table data:", error);
    throw error;
  }
};
