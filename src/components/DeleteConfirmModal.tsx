import { Modal, Button, Alert } from 'react-bootstrap';
import { FiAlertTriangle, FiTrash2, FiX } from 'react-icons/fi';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  entityType: 'Employee' | 'Department';
  entityName: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
  dependents?: string; // Description of what will happen to dependent entities
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  entityType,
  entityName,
  onConfirm,
  onCancel,
  isLoading = false,
  dependents,
}) => {
  return (
    <Modal show={isOpen} onHide={onCancel} centered>
      <Modal.Header closeButton className="border-0">
        <Modal.Title className="d-flex align-items-center gap-2 text-danger">
          <FiAlertTriangle size={24} />
          Delete {entityType}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Alert variant="danger" className="mb-3 d-flex gap-3">
          <div>
            <strong>Warning!</strong>
            <p className="mb-0 mt-2">
              You are about to permanently delete <strong>{entityName}</strong>. This action cannot be undone.
            </p>
          </div>
        </Alert>

        {dependents && (
          <Alert variant="info" className="mb-3">
            <strong>Note:</strong> {dependents}
          </Alert>
        )}
      </Modal.Body>
      <Modal.Footer className="border-0">
        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
          className="d-flex align-items-center gap-2"
        >
          <FiX size={18} /> Cancel
        </Button>
        <Button
          variant="danger"
          onClick={onConfirm}
          disabled={isLoading}
          className="d-flex align-items-center gap-2"
        >
          <FiTrash2 size={18} />
          {isLoading ? 'Deleting...' : 'Delete'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
