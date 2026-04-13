import { useState, useMemo } from 'react';
import { Modal, Form, ListGroup, Button } from 'react-bootstrap';
import type { Employee } from '../types/models';
import { FiSearch, FiX } from 'react-icons/fi';

interface ChooseEmployeeModalProps {
  employees: Employee[];
  isOpen: boolean;
  onClose: () => void;
  onSelect: (employee: Employee) => void;
  excludeIds?: string[]; // IDs to exclude from selection
  title?: string;
}

export const ChooseEmployeeModal: React.FC<ChooseEmployeeModalProps> = ({
  employees,
  isOpen,
  onClose,
  onSelect,
  excludeIds = [],
  title = 'Select an Employee',
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
      const notExcluded = !excludeIds.includes(emp.id);
      return matchesSearch && notExcluded;
    });
  }, [employees, searchTerm, excludeIds]);

  const handleSelect = (employee: Employee) => {
    onSelect(employee);
    setSearchTerm('');
    onClose();
  };

  return (
    <Modal show={isOpen} onHide={onClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form.Group className="mb-4">
          <Form.Label className="mb-2">Search Employees</Form.Label>
          <div className="input-group">
            <span className="input-group-text bg-light border-end-0">
              <FiSearch size={18} className="text-muted" />
            </span>
            <Form.Control
              type="text"
              placeholder="Search by name or job title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
              className="border-start-0"
            />
            {searchTerm && (
              <Button
                variant="light"
                onClick={() => setSearchTerm('')}
                className="border-start-0"
              >
                <FiX size={18} />
              </Button>
            )}
          </div>
        </Form.Group>

        {filteredEmployees.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <p>{searchTerm ? 'No employees found matching your search.' : 'No employees available.'}</p>
          </div>
        ) : (
          <ListGroup className="employee-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {filteredEmployees.map(emp => (
              <ListGroup.Item
                key={emp.id}
                action
                onClick={() => handleSelect(emp)}
                className="cursor-pointer border-0 py-3"
              >
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <div className="fw-bold text-dark">{emp.name}</div>
                    <small className="text-muted">{emp.jobTitle}</small>
                  </div>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose} className="d-flex align-items-center gap-2">
          <FiX size={18} /> Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
