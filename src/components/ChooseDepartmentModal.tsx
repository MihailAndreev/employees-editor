import { useState, useMemo } from 'react';
import { Modal, Form, ListGroup, Button } from 'react-bootstrap';
import type { Department } from '../types/models';
import { FiSearch, FiX } from 'react-icons/fi';

interface ChooseDepartmentModalProps {
  departments: Department[];
  isOpen: boolean;
  onClose: () => void;
  onSelect: (department: Department) => void;
  excludeIds?: string[]; // IDs to exclude from selection
  title?: string;
}

export const ChooseDepartmentModal: React.FC<ChooseDepartmentModalProps> = ({
  departments,
  isOpen,
  onClose,
  onSelect,
  excludeIds = [],
  title = 'Select a Department',
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDepartments = useMemo(() => {
    return departments.filter(dept => {
      const matchesSearch = dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dept.description.toLowerCase().includes(searchTerm.toLowerCase());
      const notExcluded = !excludeIds.includes(dept.id);
      return matchesSearch && notExcluded;
    });
  }, [departments, searchTerm, excludeIds]);

  const handleSelect = (department: Department) => {
    onSelect(department);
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
          <Form.Label className="mb-2">Search Departments</Form.Label>
          <div className="input-group">
            <span className="input-group-text bg-light border-end-0">
              <FiSearch size={18} className="text-muted" />
            </span>
            <Form.Control
              type="text"
              placeholder="Search by name or description..."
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

        {filteredDepartments.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <p>{searchTerm ? 'No departments found matching your search.' : 'No departments available.'}</p>
          </div>
        ) : (
          <ListGroup className="department-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {filteredDepartments.map(dept => (
              <ListGroup.Item
                key={dept.id}
                action
                onClick={() => handleSelect(dept)}
                className="cursor-pointer border-0 py-3"
              >
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <div className="fw-bold text-dark">{dept.name}</div>
                    <small className="text-muted">{dept.description}</small>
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
