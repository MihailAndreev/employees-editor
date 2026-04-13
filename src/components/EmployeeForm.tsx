import { useState, useEffect } from 'react';
import { Modal, Form, Button, InputGroup } from 'react-bootstrap';
import type { Employee, Department } from '../types/models';
import { FiSave, FiX, FiUser, FiBriefcase } from 'react-icons/fi';
import { ChooseEmployeeModal } from './ChooseEmployeeModal';
import { ChooseDepartmentModal } from './ChooseDepartmentModal';

interface EmployeeFormProps {
  employee?: Employee | null;
  departments: Department[];
  managers: Employee[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (employee: Employee) => void;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  employee,
  departments,
  managers,
  isOpen,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<Partial<Employee>>({
    id: Math.random().toString(36).substr(2, 9),
    name: '',
    jobTitle: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showChooseDepartment, setShowChooseDepartment] = useState(false);
  const [showChooseManager, setShowChooseManager] = useState(false);

  // Update form data when employee changes or modal opens
  useEffect(() => {
    if (isOpen) {
      if (employee) {
        setFormData(employee);
      } else {
        setFormData({
          id: Math.random().toString(36).substr(2, 9),
          name: '',
          jobTitle: '',
        });
      }
      setErrors({});
    }
  }, [isOpen, employee]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value || undefined,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSelectDepartment = (department: Department) => {
    setFormData(prev => ({
      ...prev,
      departmentId: department.id,
    }));
  };

  const handleRemoveDepartment = () => {
    setFormData(prev => ({
      ...prev,
      departmentId: undefined,
    }));
  };

  const handleSelectManager = (mgr: Employee) => {
    setFormData(prev => ({
      ...prev,
      managerId: mgr.id,
    }));
  };

  const handleRemoveManager = () => {
    setFormData(prev => ({
      ...prev,
      managerId: undefined,
    }));
  };

  const getDepartmentName = (): string => {
    if (!formData.departmentId) return 'None selected';
    const department = departments.find(d => d.id === formData.departmentId);
    return department ? department.name : 'Unknown';
  };

  const getManagerName = (): string => {
    if (!formData.managerId) return 'None selected';
    const manager = managers.find(e => e.id === formData.managerId);
    return manager ? `${manager.name} (${manager.jobTitle})` : 'Unknown';
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.name?.trim()) newErrors.name = 'Name is required';
    if (!formData.jobTitle?.trim()) newErrors.jobTitle = 'Job Title is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData as Employee);
      setFormData({
        id: Math.random().toString(36).substr(2, 9),
        name: '',
        jobTitle: '',
      });
      setErrors({});
      onClose();
    }
  };

  return (
    <Modal show={isOpen} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {employee ? 'Edit Employee' : 'Add New Employee'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name *</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name || ''}
              onChange={handleChange}
              isInvalid={!!errors.name}
              placeholder="Enter employee name"
            />
            {errors.name && <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Job Title *</Form.Label>
            <Form.Control
              type="text"
              name="jobTitle"
              value={formData.jobTitle || ''}
              onChange={handleChange}
              isInvalid={!!errors.jobTitle}
              placeholder="Enter job title"
            />
            {errors.jobTitle && <Form.Control.Feedback type="invalid">{errors.jobTitle}</Form.Control.Feedback>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Department</Form.Label>
            <InputGroup>
              <Form.Control
                type="text"
                disabled
                value={getDepartmentName()}
                placeholder="None selected"
                className="bg-light"
              />
              <Button
                variant="outline-primary"
                onClick={() => setShowChooseDepartment(true)}
                className="d-flex align-items-center gap-2"
              >
                <FiBriefcase size={18} /> Choose
              </Button>
              {formData.departmentId && (
                <Button
                  variant="outline-secondary"
                  onClick={handleRemoveDepartment}
                >
                  <FiX size={18} />
                </Button>
              )}
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email || ''}
              onChange={handleChange}
              placeholder="employee@company.com"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              type="tel"
              name="phone"
              value={formData.phone || ''}
              onChange={handleChange}
              placeholder="+1 (555) 000-0000"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Manager</Form.Label>
            <InputGroup>
              <Form.Control
                type="text"
                disabled
                value={getManagerName()}
                placeholder="None selected"
                className="bg-light"
              />
              <Button
                variant="outline-primary"
                onClick={() => setShowChooseManager(true)}
                className="d-flex align-items-center gap-2"
              >
                <FiUser size={18} /> Choose
              </Button>
              {formData.managerId && (
                <Button
                  variant="outline-secondary"
                  onClick={handleRemoveManager}
                >
                  <FiX size={18} />
                </Button>
              )}
            </InputGroup>
          </Form.Group>

          <div className="d-flex gap-2 justify-content-end">
            <Button variant="secondary" onClick={onClose} className="d-flex align-items-center gap-2">
              <FiX size={18} /> Cancel
            </Button>
            <Button variant="primary" type="submit" className="d-flex align-items-center gap-2">
              <FiSave size={18} /> Save
            </Button>
          </div>
        </Form>
      </Modal.Body>

      <ChooseDepartmentModal
        departments={departments}
        isOpen={showChooseDepartment}
        onClose={() => setShowChooseDepartment(false)}
        onSelect={handleSelectDepartment}
        title="Select Department"
      />

      <ChooseEmployeeModal
        employees={managers}
        isOpen={showChooseManager}
        onClose={() => setShowChooseManager(false)}
        onSelect={handleSelectManager}
        title="Select Manager"
      />
    </Modal>
  );
};
