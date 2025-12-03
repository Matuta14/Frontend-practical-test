import { SortField, TableData } from "../types";
import styles from "./dashboard.module.scss";
import { TableRow } from "./components/TableRow";

interface SortState {
  field: SortField;
  order: "asc" | "desc";
  onSort: (field: SortField) => void;
}

interface EditState {
  editingRowId: number | null;
  editFormData: TableData | null;
  onEdit: (row: TableData) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
  onEditFieldChange: (field: keyof TableData, value: string) => void;
  onDelete: (id: number) => void;
}

interface TableProps {
  data: TableData[];
  sortState: SortState;
  editState: EditState;
  isEditorRole: boolean;
}

export const Table: React.FC<TableProps> = ({
  data,
  sortState,
  editState,
  isEditorRole,
}) => {
  const getSortClassName = (field: SortField): string => {
    const classes = [styles.sortable];
    if (sortState.field === field) {
      classes.push(
        sortState.order === "asc" ? styles["sorted-asc"] : styles["sorted-desc"]
      );
    }
    return classes.join(" ");
  };

  return (
    <table className={styles["data-table"]}>
      <thead>
        <tr>
          <th
            className={getSortClassName("id")}
            onClick={() => sortState.onSort("id")}
          >
            ID
          </th>
          <th
            className={getSortClassName("name")}
            onClick={() => sortState.onSort("name")}
          >
            Name
          </th>
          <th
            className={getSortClassName("email")}
            onClick={() => sortState.onSort("email")}
          >
            Email
          </th>
          <th
            className={getSortClassName("role")}
            onClick={() => sortState.onSort("role")}
          >
            Role
          </th>
          <th
            className={getSortClassName("status")}
            onClick={() => sortState.onSort("status")}
          >
            Status
          </th>
          <th
            className={getSortClassName("joinDate")}
            onClick={() => sortState.onSort("joinDate")}
          >
            Join Date
          </th>
          {isEditorRole && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <TableRow
            key={row.id}
            row={row}
            isEditing={editState.editingRowId === row.id}
            editFormData={editState.editFormData}
            isEditorRole={isEditorRole}
            onEditFieldChange={editState.onEditFieldChange}
            onSaveEdit={editState.onSaveEdit}
            onCancelEdit={editState.onCancelEdit}
            onEdit={editState.onEdit}
            onDelete={editState.onDelete}
          />
        ))}
      </tbody>
    </table>
  );
};
