import { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

const slideIn = keyframes`
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const ToastContainer = styled.div`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  max-width: 400px;
  padding: 1rem 1.5rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  animation: ${slideIn} 0.3s ease-out;
  z-index: 1000;
  border-left: 4px solid
    ${props => {
      if (props.$status === 'success') return '#10b981';
      if (props.$status === 'error') return '#ef4444';
      return '#3b82f6';
    }};
`;

const ToastHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
  font-size: 1rem;
  color: #1f2937;
`;

const ToastBody = styled.div`
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: ${props => (props.$hasLink ? '0.75rem' : '0')};
`;

const ToastLink = styled.a`
  display: inline-block;
  font-size: 0.875rem;
  color: #3b82f6;
  text-decoration: none;
  font-weight: 500;

  &:hover {
    text-decoration: underline;
  }
`;

const Spinner = styled.div`
  width: 20px;
  height: 20px;
  border: 3px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

function TxToast({ status, hash, message, explorerUrl, onClose }) {
  useEffect(() => {
    if (status === 'success' || status === 'error') {
      const timer = setTimeout(() => {
        onClose?.();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [status, onClose]);

  const getIcon = () => {
    if (status === 'pending') return <Spinner />;
    if (status === 'success') return <span style={{ fontSize: '1.5rem' }}>✅</span>;
    if (status === 'error') return <span style={{ fontSize: '1.5rem' }}>❌</span>;
    return null;
  };

  const getTitle = () => {
    if (status === 'pending') return 'Transaction Pending';
    if (status === 'success') return 'Transaction Successful';
    if (status === 'error') return 'Transaction Failed';
    return 'Transaction';
  };

  const getExplorerLink = () => {
    if (!hash || !explorerUrl) return null;
    return `${explorerUrl}/tx/${hash}`;
  };

  return (
    <ToastContainer $status={status}>
      <ToastHeader>
        {getIcon()}
        {getTitle()}
      </ToastHeader>
      <ToastBody $hasLink={!!getExplorerLink()}>
        {message || (status === 'pending' ? 'Please wait...' : '')}
      </ToastBody>
      {getExplorerLink() && (
        <ToastLink href={getExplorerLink()} target="_blank" rel="noopener noreferrer">
          View on Explorer →
        </ToastLink>
      )}
    </ToastContainer>
  );
}

export default TxToast;
