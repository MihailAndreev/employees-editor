import { Table, Button, Badge, Spinner } from 'react-bootstrap';
import type { Department, Employee } from '../types/models';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import 'bootstrap/dist/css/bootstrap.min.css';

interface DepartmentListProps {
  departments: Department[];
  employees: Employee[];
  isLoading: boolean;
  onAdd: () => void;
  onEdit: (department: Department) => void;
  onDelete: (id: string) => void;
}

export const DepartmentList: React.FC<DepartmentListProps> = ({
  departments,
  employees,
  isLoading,
  onAdd,
  onEdit,
  onDelete,
}) => {
  if (isLoading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading departments...</span>
        </Spinner>
      </div>
    );
  }

  const getEmployeeCount = (deptId: string) => {
    return employees.filter(e => e.departmentId === deptId).length;
  };

  const getDepartmentManager = (managerId?: string) => {
    return managerId ? employees.find(e => e.id === managerId)?.name : 'Unassigned';
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Departments</h5>
        <Button
          variant="light"
          size="sm"
          onClick={onAdd}
          className="d-flex align-items-center gap-2"
        >
          <FiPlus size={18} /> Add Department
        </Button>
      </div>
      <div className="card-body p-0">
        {departments.length === 0 ? (
          <div className="p-4 text-center text-muted">
            <p>No departments found. Create your first department to get started!</p>
          </div>
        ) : (
          <Table className="mb-0 table-hover">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Manager</th>
                <th className="text-center">Employees</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map(dept => (
                <tr key={dept.id}>
                  <td className="align-middle">
                    <strong>{dept.name}</strong>
                  </td>
                  <td className="align-middle">{dept.description}</td>
                  <td className="align-middle">
                    <small className="text-muted">{getDepartmentManager(dept.managerId)}</small>
                  </td>
                  <td className="align-middle text-center">
                    <Badge bg="info">{getEmployeeCount(dept.id)}</Badge>
                  </td>
                  <td className="align-middle text-center">
                    <div className="d-flex gap-2 justify-content-center">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => onEdit(dept)}
                        title="Edit department"
                      >
                        <FiEdit size={16} />
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => onDelete(dept.id)}
                        title="Delete department"
                      >
                        <FiTrash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>
    </div>
  );
};
