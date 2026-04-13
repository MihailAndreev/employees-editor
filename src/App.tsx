import { useState, useCallback } from 'react';
import { Container, Row, Col, Nav, Navbar } from 'react-bootstrap';
import { toast, Toaster } from 'react-hot-toast';
import { FiUsers, FiBriefcase } from 'react-icons/fi';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { useAppData } from './hooks/useAppData';
import type { Employee, Department } from './types/models';
import { EmployeeList } from './components/EmployeeList';
import { EmployeeForm } from './components/EmployeeForm';
import { DepartmentList } from './components/DepartmentList';
import { DepartmentForm } from './components/DepartmentForm';
import { Footer } from './components/Footer';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { v4 as uuidv4 } from 'uuid';

type ActiveTab = 'departments' | 'employees';

function App() {
  const {
    departments,
    employees,
    isLoading,
    addDepartment,
    updateDepartment,
    deleteDepartment,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  } = useAppData();

  const [activeTab, setActiveTab] = useState<ActiveTab>('departments');
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showDepartmentForm, setShowDepartmentForm] = useState(false);
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);
  
  // Delete confirmation modals
  const [deleteConfirmDept, setDeleteConfirmDept] = useState<{id: string, name: string} | null>(null);
  const [deleteConfirmEmp, setDeleteConfirmEmp] = useState<{id: string, name: string} | null>(null);

  // Department handlers
  const handleAddDepartment = useCallback(() => {
    setSelectedDepartment(null);
    setShowDepartmentForm(true);
  }, []);

  const handleEditDepartment = useCallback((dept: Department) => {
    setSelectedDepartment(dept);
    setShowDepartmentForm(true);
  }, []);

  const handleSaveDepartment = useCallback((dept: Department) => {
    try {
      if (selectedDepartment) {
        updateDepartment(dept.id, dept);
        toast.success('Department updated successfully!');
      } else {
        const newDept: Department = {
          ...dept,
          id: uuidv4(),
        };
        addDepartment(newDept);
        toast.success('Department created successfully!');
      }
    } catch (error) {
      toast.error('Failed to save department');
      console.error(error);
    }
  }, [selectedDepartment, addDepartment, updateDepartment]);

  const handleDeleteDepartment = useCallback((id: string) => {
    const dept = departments.find(d => d.id === id);
    if (dept) {
      setDeleteConfirmDept({ id, name: dept.name });
    }
  }, [departments]);

  const handleConfirmDeleteDepartment = useCallback(() => {
    if (deleteConfirmDept) {
      try {
        deleteDepartment(deleteConfirmDept.id);
        toast.success('Department deleted successfully!');
      } catch (error) {
        toast.error('Failed to delete department');
        console.error(error);
      }
      setDeleteConfirmDept(null);
    }
  }, [deleteConfirmDept, deleteDepartment]);

  // Employee handlers
  const handleAddEmployee = useCallback(() => {
    setSelectedEmployee(null);
    setShowEmployeeForm(true);
  }, []);

  const handleEditEmployee = useCallback((emp: Employee) => {
    setSelectedEmployee(emp);
    setShowEmployeeForm(true);
  }, []);

  const handleSaveEmployee = useCallback((emp: Employee) => {
    try {
      if (selectedEmployee) {
        updateEmployee(emp.id, emp);
        toast.success('Employee updated successfully!');
      } else {
        const newEmp: Employee = {
          ...emp,
          id: uuidv4(),
        };
        addEmployee(newEmp);
        toast.success('Employee created successfully!');
      }
    } catch (error) {
      toast.error('Failed to save employee');
      console.error(error);
    }
  }, [selectedEmployee, addEmployee, updateEmployee]);

  const handleDeleteEmployee = useCallback((id: string) => {
    const emp = employees.find(e => e.id === id);
    if (emp) {
      setDeleteConfirmEmp({ id, name: emp.name });
    }
  }, [employees]);

  const handleConfirmDeleteEmployee = useCallback(() => {
    if (deleteConfirmEmp) {
      try {
        deleteEmployee(deleteConfirmEmp.id);
        toast.success('Employee deleted successfully!');
      } catch (error) {
        toast.error('Failed to delete employee');
        console.error(error);
      }
      setDeleteConfirmEmp(null);
    }
  }, [deleteConfirmEmp, deleteEmployee]);

  return (
    <div className="app-container">
      <Navbar bg="dark" expand="lg" sticky="top" className="navbar-dark shadow-sm">
        <Container>
          <Navbar.Brand className="fw-bold d-flex align-items-center gap-2">
            <div className="brand-icon">
              <FiBriefcase size={28} />
            </div>
            Employees Editor
          </Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link
              active={activeTab === 'departments'}
              onClick={() => setActiveTab('departments')}
              className="d-flex align-items-center gap-2"
            >
              <FiBriefcase size={20} /> Departments
            </Nav.Link>
            <Nav.Link
              active={activeTab === 'employees'}
              onClick={() => setActiveTab('employees')}
              className="d-flex align-items-center gap-2"
            >
              <FiUsers size={20} /> Employees
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="py-4 flex-grow-1">
        {activeTab === 'departments' && (
          <Row>
            <Col>
              <DepartmentList
                departments={departments}
                employees={employees}
                isLoading={isLoading}
                onAdd={handleAddDepartment}
                onEdit={handleEditDepartment}
                onDelete={handleDeleteDepartment}
              />
            </Col>
          </Row>
        )}

        {activeTab === 'employees' && (
          <Row>
            <Col>
              <EmployeeList
                employees={employees}
                departments={departments}
                isLoading={isLoading}
                onAdd={handleAddEmployee}
                onEdit={handleEditEmployee}
                onDelete={handleDeleteEmployee}
              />
            </Col>
          </Row>
        )}
      </Container>

      <DepartmentForm
        department={selectedDepartment}
        employees={employees}
        isOpen={showDepartmentForm}
        onClose={() => {
          setShowDepartmentForm(false);
          setSelectedDepartment(null);
        }}
        onSave={handleSaveDepartment}
      />

      <EmployeeForm
        employee={selectedEmployee}
        departments={departments}
        managers={employees}
        isOpen={showEmployeeForm}
        onClose={() => {
          setShowEmployeeForm(false);
          setSelectedEmployee(null);
        }}
        onSave={handleSaveEmployee}
      />

      <DeleteConfirmModal
        isOpen={!!deleteConfirmDept}
        entityType="Department"
        entityName={deleteConfirmDept?.name || ''}
        onConfirm={handleConfirmDeleteDepartment}
        onCancel={() => setDeleteConfirmDept(null)}
        dependents="All employees in this department will keep their other information but lose the department assignment."
      />

      <DeleteConfirmModal
        isOpen={!!deleteConfirmEmp}
        entityType="Employee"
        entityName={deleteConfirmEmp?.name || ''}
        onConfirm={handleConfirmDeleteEmployee}
        onCancel={() => setDeleteConfirmEmp(null)}
        dependents="If this employee was a manager or department manager, those references will be removed from other entities."
      />

      <Toaster position="top-right" />

      <Footer />
    </div>
  );
}

export default App;
