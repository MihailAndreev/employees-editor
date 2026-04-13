import { Container, Row, Col } from 'react-bootstrap';
import { FiBriefcase, FiHeart } from 'react-icons/fi';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer bg-dark text-light border-top border-secondary mt-auto">
      <Container className="py-3">
        <Row className="mb-2">
          <Col md={4} className="mb-2 mb-md-0">
            <div className="d-flex align-items-center gap-2 mb-1">
              <div className="brand-icon-small">
                <FiBriefcase size={20} />
              </div>
              <h6 className="mb-0" style={{ fontSize: '0.95rem' }}>Employees Editor</h6>
            </div>
            <p className="text-muted small mb-0" style={{ fontSize: '0.8rem' }}>
              Manage your organization's employees and departments efficiently.
            </p>
          </Col>

          <Col md={4} className="mb-2 mb-md-0">
            <h6 className="text-light mb-2" style={{ fontSize: '0.9rem' }}>Features</h6>
            <ul className="list-unstyled small" style={{ fontSize: '0.8rem', lineHeight: '1.3' }}>
              <li className="mb-1">
                <a href="#" className="text-decoration-none text-muted hover-light">
                  Employee Management
                </a>
              </li>
              <li className="mb-1">
                <a href="#" className="text-decoration-none text-muted hover-light">
                  Department Organization
                </a>
              </li>
              <li className="mb-1">
                <a href="#" className="text-decoration-none text-muted hover-light">
                  Manager Relationships
                </a>
              </li>
              <li className="mb-0">
                <a href="#" className="text-decoration-none text-muted hover-light">
                  Data Persistence
                </a>
              </li>
            </ul>
          </Col>

          <Col md={4}>
            <h6 className="text-light mb-2" style={{ fontSize: '0.9rem' }}>Technology</h6>
            <ul className="list-unstyled small" style={{ fontSize: '0.8rem', lineHeight: '1.3' }}>
              <li className="mb-1">React 18 + TypeScript</li>
              <li className="mb-1">Vite Build Tool</li>
              <li className="mb-1">Bootstrap 5</li>
              <li className="mb-0">React Hot Toast</li>
            </ul>
          </Col>
        </Row>

        <hr className="border-secondary my-2" />

        <Row className="align-items-center">
          <Col md={6} className="text-muted" style={{ fontSize: '0.8rem' }}>
            <p className="mb-0">
              © {currentYear} Employees Editor. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end text-muted" style={{ fontSize: '0.8rem' }}>
            <p className="mb-0">
              Made with <FiHeart size={12} className="text-danger" style={{ display: 'inline' }} /> by Development Team
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
