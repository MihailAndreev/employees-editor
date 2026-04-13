import { useState, useEffect, useCallback } from 'react';
import type { Department, Employee } from '../types/models';
import {
  getDepartments,
  getEmployees,
  addDepartment,
  updateDepartment,
  deleteDepartment,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  getDepartmentById,
  getEmployeeById,
  initializeData,
} from '../utils/localStorage';
import { SAMPLE_DEPARTMENTS, SAMPLE_EMPLOYEES } from '../utils/sampleData';

export const useAppData = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data on mount
  useEffect(() => {
    initializeData(SAMPLE_DEPARTMENTS, SAMPLE_EMPLOYEES);
    loadData();
  }, []);

  const loadData = useCallback(() => {
    setDepartments(getDepartments());
    setEmployees(getEmployees());
    setIsLoading(false);
  }, []);

  // Department operations
  const handleAddDepartment = useCallback((department: Department) => {
    addDepartment(department);
    loadData();
  }, [loadData]);

  const handleUpdateDepartment = useCallback((id: string, updates: Partial<Department>) => {
    updateDepartment(id, updates);
    loadData();
  }, [loadData]);

  const handleDeleteDepartment = useCallback((id: string) => {
    deleteDepartment(id);
    loadData();
  }, [loadData]);

  // Employee operations
  const handleAddEmployee = useCallback((employee: Employee) => {
    addEmployee(employee);
    loadData();
  }, [loadData]);

  const handleUpdateEmployee = useCallback((id: string, updates: Partial<Employee>) => {
    updateEmployee(id, updates);
    loadData();
  }, [loadData]);

  const handleDeleteEmployee = useCallback((id: string) => {
    deleteEmployee(id);
    loadData();
  }, [loadData]);

  // Helper functions
  const getDeptById = useCallback((id?: string) => {
    return id ? getDepartmentById(id) : undefined;
  }, []);

  const getEmpById = useCallback((id?: string) => {
    return id ? getEmployeeById(id) : undefined;
  }, []);

  const getEmployeesByDept = useCallback((deptId: string) => {
    return employees.filter(e => e.departmentId === deptId);
  }, [employees]);

  const getManagerName = useCallback((managerId?: string) => {
    if (!managerId) return undefined;
    return getEmpById(managerId)?.name;
  }, [getEmpById]);

  const getDepartmentName = useCallback((deptId?: string) => {
    if (!deptId) return undefined;
    return getDeptById(deptId)?.name;
  }, [getDeptById]);

  return {
    departments,
    employees,
    isLoading,
    
    // Department operations
    addDepartment: handleAddDepartment,
    updateDepartment: handleUpdateDepartment,
    deleteDepartment: handleDeleteDepartment,
    
    // Employee operations
    addEmployee: handleAddEmployee,
    updateEmployee: handleUpdateEmployee,
    deleteEmployee: handleDeleteEmployee,
    
    // Helpers
    getDepartmentById: getDeptById,
    getEmployeeById: getEmpById,
    getEmployeesByDepartment: getEmployeesByDept,
    getManagerName,
    getDepartmentName,
  };
};
