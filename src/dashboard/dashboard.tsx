import React from "react";
import styles from "./dashboard.module.scss";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import { Table } from "./table";
import { useTableData } from "./hooks/useTableData";
import { useTableOperations } from "./hooks/useTableOperations";

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const {
    data,
    setData,
    loading,
    error,
    setError,
    searchQuery,
    setSearchQuery,
    sortField,
    sortOrder,
    handleSort,
    filteredAndSortedData,
    loadData,
  } = useTableData();

  const {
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
  } = useTableOperations(data, setData, setError);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className={styles["dashboard-container"]}>
      <header className={styles["dashboard-header"]}>
        <div className={styles["header-left"]}>
          <h1>Dashboard</h1>
          {user && <div className={styles["user-badge"]}>{user.username}</div>}
        </div>
        <div className={styles["header-right"]}>
          {user && (
            <div
              className={`${styles["role-display"]} ${
                user.role.toLowerCase() === "editor"
                  ? styles.editor
                  : styles.viewer
              }`}
            >
              Role: {user.role}
            </div>
          )}
          <button className={styles["logout-button"]} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className={styles["dashboard-content"]}>
        <div className={styles["controls-section"]}>
          <div className={styles["search-box"]}>
            <input
              type="text"
              placeholder="Search by name, email, role, status, or date..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className={styles["controls-right"]}>
            <div className={styles["results-info"]}>
              Showing <strong>{filteredAndSortedData.length}</strong> of{" "}
              <strong>{data.length}</strong> results
            </div>
            {user?.role === "Editor" && !isAdding && (
              <button onClick={handleAddUser} className={styles["add-button"]}>
                + Add User
              </button>
            )}
          </div>
        </div>

        {isAdding && user?.role === "Editor" && (
          <div className={styles["add-user-form"]}>
            <h3>Add New User</h3>
            <div className={styles["form-grid"]}>
              <div className={styles["form-field"]}>
                <label>Name</label>
                <input
                  type="text"
                  value={newUserData.name}
                  onChange={(e) =>
                    handleNewUserFieldChange("name", e.target.value)
                  }
                  placeholder="Enter name"
                />
              </div>
              <div className={styles["form-field"]}>
                <label>Email</label>
                <input
                  type="email"
                  value={newUserData.email}
                  onChange={(e) =>
                    handleNewUserFieldChange("email", e.target.value)
                  }
                  placeholder="Enter email"
                />
              </div>
              <div className={styles["form-field"]}>
                <label>Role</label>
                <select
                  value={newUserData.role}
                  onChange={(e) =>
                    handleNewUserFieldChange("role", e.target.value)
                  }
                >
                  <option value="Viewer">Viewer</option>
                  <option value="Editor">Editor</option>
                </select>
              </div>
              <div className={styles["form-field"]}>
                <label>Status</label>
                <select
                  value={newUserData.status}
                  onChange={(e) =>
                    handleNewUserFieldChange("status", e.target.value)
                  }
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className={styles["form-field"]}>
                <label>Join Date</label>
                <input
                  type="date"
                  value={newUserData.joinDate}
                  onChange={(e) =>
                    handleNewUserFieldChange("joinDate", e.target.value)
                  }
                />
              </div>
            </div>
            <div className={styles["form-actions"]}>
              <button
                onClick={handleSaveNewUser}
                className={styles["save-button"]}
              >
                Save User
              </button>
              <button
                onClick={handleCancelAdd}
                className={styles["cancel-button"]}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className={styles["table-container"]}>
          {loading ? (
            <div className={styles["loading-state"]}>
              <div className={styles.spinner}></div>
              <p>Loading data...</p>
            </div>
          ) : error ? (
            <div className={styles["error-state"]}>
              <div className={styles["error-icon"]}>⚠️</div>
              <h3>Error Loading Data</h3>
              <p>{error}</p>
              <button onClick={loadData}>Retry</button>
            </div>
          ) : filteredAndSortedData.length === 0 ? (
            <div className={styles["empty-state"]}>
              <div className={styles["empty-icon"]}>🔍</div>
              <h3>No Results Found</h3>
              <p>Try adjusting your search query</p>
            </div>
          ) : (
            <Table
              data={filteredAndSortedData}
              sortState={{
                field: sortField,
                order: sortOrder,
                onSort: handleSort,
              }}
              editState={{
                editingRowId: editingRow,
                editFormData,
                onEdit: handleEdit,
                onSaveEdit: handleSaveEdit,
                onCancelEdit: handleCancelEdit,
                onEditFieldChange: handleEditFieldChange,
                onDelete: handleDelete,
              }}
              isEditorRole={user?.role === "Editor"}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
