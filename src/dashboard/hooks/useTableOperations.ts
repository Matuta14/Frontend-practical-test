import { useState } from "react";
import { TableData } from "../../types";

export const useTableOperations = (
  data: TableData[],
  setData: (data: TableData[]) => void,
  setError: (error: string | null) => void
) => {
  const [editingRow, setEditingRow] = useState<number | null>(null);
  const [editFormData, setEditFormData] = useState<TableData | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newUserData, setNewUserData] = useState<Partial<TableData>>({
    name: "",
    email: "",
    role: "Viewer",
    status: "Active",
    joinDate: new Date().toISOString().split("T")[0],
  });

  const handleEdit = (row: TableData) => {
    setEditingRow(row.id);
    setEditFormData({ ...row });
  };

  const handleCancelEdit = () => {
    setEditingRow(null);
    setEditFormData(null);
  };

  const handleSaveEdit = async () => {
    if (!editFormData) return;

    try {
      setData(
        data.map((item) => (item.id === editFormData.id ? editFormData : item))
      );
      setEditingRow(null);
      setEditFormData(null);
    } catch (err) {
      setError("Failed to save changes. Please try again.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this entry?")) {
      return;
    }

    try {
      setData(data.filter((item) => item.id !== id));
    } catch (err) {
      setError("Failed to delete entry. Please try again.");
    }
  };

  const handleEditFieldChange = (field: keyof TableData, value: string) => {
    if (editFormData) {
      setEditFormData({
        ...editFormData,
        [field]: field === "id" ? Number(value) : value,
      });
    }
  };

  const handleAddUser = () => {
    setIsAdding(true);
  };

  const handleCancelAdd = () => {
    setIsAdding(false);
    setNewUserData({
      name: "",
      email: "",
      role: "Viewer",
      status: "Active",
      joinDate: new Date().toISOString().split("T")[0],
    });
  };

  const handleSaveNewUser = () => {
    if (!newUserData.name || !newUserData.email) {
      setError("Name and email are required");
      return;
    }

    const newUser: TableData = {
      id: Math.max(...data.map((item) => item.id), 0) + 1,
      name: newUserData.name,
      email: newUserData.email,
      role: newUserData.role || "Viewer",
      status: newUserData.status || "Active",
      joinDate: newUserData.joinDate || new Date().toISOString().split("T")[0],
    };

    setData([...data, newUser]);
    handleCancelAdd();
  };

  const handleNewUserFieldChange = (field: keyof TableData, value: string) => {
    setNewUserData({
      ...newUserData,
      [field]: value,
    });
  };

  return {
    editingRow,
    editFormData,
    isAdding,
    newUserData,
    handleEdit,
    handleCancelEdit,
    handleSaveEdit,
    handleDelete,
    handleEditFieldChange,
    handleAddUser,
    handleCancelAdd,
    handleSaveNewUser,
    handleNewUserFieldChange,
  };
};
