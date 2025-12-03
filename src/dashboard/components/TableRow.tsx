import { TableData } from "../../types";
import styles from "../dashboard.module.scss";

interface TableRowProps {
  row: TableData;
  isEditing: boolean;
  editFormData: TableData | null;
  isEditorRole: boolean;
  onEditFieldChange: (field: keyof TableData, value: string) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onEdit: (row: TableData) => void;
  onDelete: (id: number) => void;
}

export const TableRow: React.FC<TableRowProps> = ({
  row,
  isEditing,
  editFormData,
  isEditorRole,
  onEditFieldChange,
  onSaveEdit,
  onCancelEdit,
  onEdit,
  onDelete,
}) => {
  if (isEditing) {
    return (
      <tr>
        <td>{row.id}</td>
        <td>
          <input
            type="text"
            value={editFormData?.name || ""}
            onChange={(e) => onEditFieldChange("name", e.target.value)}
            className={styles["edit-input"]}
          />
        </td>
        <td>
          <input
            type="email"
            value={editFormData?.email || ""}
            onChange={(e) => onEditFieldChange("email", e.target.value)}
            className={styles["edit-input"]}
          />
        </td>
        <td>
          <select
            value={editFormData?.role || ""}
            onChange={(e) => onEditFieldChange("role", e.target.value)}
            className={styles["edit-input"]}
          >
            <option value="Viewer">Viewer</option>
            <option value="Editor">Editor</option>
          </select>
        </td>
        <td>
          <select
            value={editFormData?.status || ""}
            onChange={(e) => onEditFieldChange("status", e.target.value)}
            className={styles["edit-input"]}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </td>
        <td>
          <input
            type="date"
            value={editFormData?.joinDate || ""}
            onChange={(e) => onEditFieldChange("joinDate", e.target.value)}
            className={styles["edit-input"]}
          />
        </td>
        {isEditorRole && (
          <td>
            <button onClick={onSaveEdit} className={styles["save-button"]}>
              Save
            </button>
            <button onClick={onCancelEdit} className={styles["cancel-button"]}>
              Cancel
            </button>
          </td>
        )}
      </tr>
    );
  }

  return (
    <tr>
      <td>{row.id}</td>
      <td>{row.name}</td>
      <td>{row.email}</td>
      <td
        className={`${styles["role-cell"]} ${styles[row.role.toLowerCase()]}`}
      >
        {row.role}
      </td>
      <td className={styles["status-cell"]}>
        <span
          className={`${styles["status-badge"]} ${
            styles[row.status.toLowerCase()]
          }`}
        >
          {row.status}
        </span>
      </td>
      <td>{row.joinDate}</td>
      {isEditorRole && (
        <td>
          <button onClick={() => onEdit(row)} className={styles["edit-button"]}>
            Edit
          </button>
          <button
            onClick={() => onDelete(row.id)}
            className={styles["delete-button"]}
          >
            Delete
          </button>
        </td>
      )}
    </tr>
  );
};
