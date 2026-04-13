import { Table, Button, Badge, Spinner } from 'react-bootstrap';
import type { Department, Employee } from '../types/models';
import { FiEdit, FiTrash2, FiPlus, FiMail, FiPhone } from 'react-icons/fi';
import 'bootstrap/dist/css/bootstrap.min.css';

interface EmployeeListProps {
  employees: Employee[];
  departments: Department[];
  isLoading: boolean;
  onAdd: () => void;
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

export const EmployeeList: React.FC<EmployeeListProps> = ({
  employees,
  departments,
  isLoading,
  onAdd,
  onEdit,
  onDelete,
}) => {
  if (isLoading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading employees...</span>
        </Spinner>
      </div>
    );
  }

  const getDepartmentName = (deptId?: string) => {
    if (!deptId) return 'Unassigned';
    return departments.find(d => d.id === deptId)?.name || 'Unknown';
  };

  const getManagerName = (managerId?: string) => {
    if (!managerId) return 'None';
    return employees.find(e => e.id === managerId)?.name || 'Unknown';
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Employees</h5>
        <Button
          variant="light"
          size="sm"
          onClick={onAdd}
          className="d-flex align-items-center gap-2"
        >
          <FiPlus size={18} /> Add Employee
        </Button>
      </div>
      <div className="card-body p-0">
        {employees.length === 0 ? (
          <div className="p-4 text-center text-muted">
            <p>No employees found. Add your first employee to get started!</p>
          </div>
        ) : (
          <div className="table-responsive">
            <Table className="mb-0 table-hover">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Job Title</th>
                  <th>Department</th>
                  <th>Manager</th>
                  <th>Contact</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map(emp => (
                  <tr key={emp.id}>
                    <td className="align-middle">
                      <strong>{emp.name}</strong>
                    </td>
                    <td className="align-middle">
                      <small>{emp.jobTitle}</small>
                    </td>
                    <td className="align-middle">
                      <Badge bg="secondary">{getDepartmentName(emp.departmentId)}</Badge>
                    </td>
                    <td className="align-middle">
                      <small className="text-muted">{getManagerName(emp.managerId)}</small>
                    </td>
                    <td className="align-middle">
                      <div className="d-flex flex-column gap-1">
                        {emp.email && (
                          <a href={`mailto:${emp.email}`} className="text-decoration-none d-flex align-items-center gap-1">
                            <FiMail size={14} />
                            <small>{emp.email}</small>
                          </a>
                        )}
                        {emp.phone && (
                          <a href={`tel:${emp.phone}`} className="text-decoration-none d-flex align-items-center gap-1">
                            <FiPhone size={14} />
                            <small>{emp.phone}</small>
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="align-middle text-center">
                      <div className="d-flex gap-2 justify-content-center">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => onEdit(emp)}
                          title="Edit employee"
                        >
                          <FiEdit size={16} />
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => onDelete(emp.id)}
                          title="Delete employee"
                        >
                          <FiTrash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
};
