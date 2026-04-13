import { useState, useEffect } from 'react';
import { Modal, Form, Button, InputGroup } from 'react-bootstrap';
import type { Department, Employee } from '../types/models';
import { FiSave, FiX, FiUser } from 'react-icons/fi';
import { ChooseEmployeeModal } from './ChooseEmployeeModal';

interface DepartmentFormProps {
  department?: Department | null;
  employees: Employee[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (department: Department) => void;
}

export const DepartmentForm: React.FC<DepartmentFormProps> = ({
  department,
  employees,
  isOpen,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState<Partial<Department>>({
    id: Math.random().toString(36).substr(2, 9),
    name: '',
    description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showChooseManager, setShowChooseManager] = useState(false);

  // Update form data when department changes or modal opens
  useEffect(() => {
    if (isOpen) {
      if (department) {
        setFormData(department);
      } else {
        setFormData({
          id: Math.random().toString(36).substr(2, 9),
          name: '',
          description: '',
        });
      }
      setErrors({});
    }
  }, [isOpen, department]);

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

  const handleSelectManager = (employee: Employee) => {
    setFormData(prev => ({
      ...prev,
      managerId: employee.id,
    }));
  };

  const handleRemoveManager = () => {
    setFormData(prev => ({
      ...prev,
      managerId: undefined,
    }));
  };

  const getManagerName = (): string => {
    if (!formData.managerId) return 'None selected';
    const manager = employees.find(e => e.id === formData.managerId);
    return manager ? `${manager.name} (${manager.jobTitle})` : 'Unknown';
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.name?.trim()) newErrors.name = 'Name is required';
    if (!formData.description?.trim()) newErrors.description = 'Description is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData as Department);
      setFormData({
        id: Math.random().toString(36).substr(2, 9),
        name: '',
        description: '',
      });
      setErrors({});
      onClose();
    }
  };

  return (
    <Modal show={isOpen} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {department ? 'Edit Department' : 'Add New Department'}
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
              placeholder="Enter department name"
            />
            {errors.name && <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description *</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              value={formData.description || ''}
              onChange={handleChange}
              isInvalid={!!errors.description}
              placeholder="Enter department description"
              rows={3}
            />
            {errors.description && <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Manager (Optional)</Form.Label>
            <InputGroup>
              <Form.Control
                type="text"
                disabled
                value={getManagerName()}
                placeholder="No manager assigned"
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

      <ChooseEmployeeModal
        employees={employees}
        isOpen={showChooseManager}
        onClose={() => setShowChooseManager(false)}
        onSelect={handleSelectManager}
        title="Select Department Manager"
      />
    </Modal>
  );
};
