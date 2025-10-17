import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useChainId } from 'wagmi';
import { sepolia, baseSepolia } from 'wagmi/chains';
import styled from 'styled-components';

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  /* 태블릿 */
  @media (max-width: 1024px) {
    padding: 1.25rem 1.5rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 1rem;
    flex-wrap: wrap;
    gap: 0.75rem;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: white;
  font-size: 1.5rem;
  font-weight: bold;

  span {
    font-size: 2rem;
  }

  /* 태블릿 */
  @media (max-width: 1024px) {
    font-size: 1.25rem;
    gap: 0.5rem;

    span {
      font-size: 1.75rem;
    }
  }

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 1.125rem;
    gap: 0.5rem;

    span {
      font-size: 1.5rem;
    }
  }
`;

const ChainInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  /* 모바일 */
  @media (max-width: 768px) {
    gap: 0.5rem;
    width: 100%;
    justify-content: space-between;
  }
`;

const ChainBadge = styled.div`
  padding: 0.5rem 1rem;
  background: ${props => (props.$supported ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)')};
  border: 2px solid ${props => (props.$supported ? '#10b981' : '#ef4444')};
  border-radius: 8px;
  color: white;
  font-weight: 500;
  font-size: 0.875rem;

  /* 태블릿 */
  @media (max-width: 1024px) {
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 0.35rem 0.7rem;
    font-size: 0.75rem;
  }
`;

const SUPPORTED_CHAINS = [sepolia.id, baseSepolia.id];

function ConnectHeader() {
  const { isConnected } = useAccount();
  const chainId = useChainId();

  const getChainName = id => {
    if (id === sepolia.id) return 'Sepolia';
    if (id === baseSepolia.id) return 'Base Sepolia';
    return 'Unknown Network';
  };

  const isSupported = SUPPORTED_CHAINS.includes(chainId);

  return (
    <Header>
      <Logo>
        <span>🐷</span>
        <div>Promise Piggy</div>
      </Logo>

      <ChainInfo>
        {isConnected && (
          <ChainBadge $supported={isSupported}>
            {isSupported ? '✓ ' : '⚠ '}
            {getChainName(chainId)}
          </ChainBadge>
        )}
        <ConnectButton />
      </ChainInfo>
    </Header>
  );
}

export default ConnectHeader;
