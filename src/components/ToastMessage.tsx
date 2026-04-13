import { Toast } from 'react-bootstrap';
import { FiCheck, FiAlertCircle } from 'react-icons/fi';

export type ToastType = 'success' | 'error' | 'info';

interface ToastMessageProps {
  type: ToastType;
  message: string;
  onClose: () => void;
}

export const ToastMessage: React.FC<ToastMessageProps> = ({ type, message, onClose }) => {
  const bgVariant = {
    success: 'success',
    error: 'danger',
    info: 'info',
  }[type];

  const icon = {
    success: <FiCheck size={20} />,
    error: <FiAlertCircle size={20} />,
    info: <FiAlertCircle size={20} />,
  }[type];

  return (
    <Toast onClose={onClose} show={true} delay={4000} autohide>
      <Toast.Header closeButton className={`bg-${bgVariant} text-white border-0`}>
        <span className="me-2">{icon}</span>
        <strong className="me-auto">
          {type === 'success' && 'Success'}
          {type === 'error' && 'Error'}
          {type === 'info' && 'Info'}
        </strong>
      </Toast.Header>
      <Toast.Body className={`bg-light`}>
        {message}
      </Toast.Body>
    </Toast>
  );
};
