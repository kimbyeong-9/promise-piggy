import { useState, useEffect } from 'react';
import { usePublicClient, useAccount, useChainId } from 'wagmi';
import { formatEther } from 'viem';
import styled from 'styled-components';
import { CONTRACT_CONFIG } from '../config/contract';
import { ethToKrwFormatted } from '../utils/currency';

const TableContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);

  /* 태블릿 */
  @media (max-width: 1024px) {
    padding: 1.25rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 1rem;
    border-radius: 10px;
  }
`;

const TableTitle = styled.h3`
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 1.125rem;
  }
`;

const TableWrapper = styled.div`
  /* 모바일에서 가로 스크롤 가능하도록 */
  @media (max-width: 768px) {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  /* 모바일에서 최소 너비 설정 */
  @media (max-width: 768px) {
    min-width: 500px;
  }
`;

const Th = styled.th`
  text-align: left;
  padding: 0.75rem;
  background: #f9fafb;
  font-weight: 600;
  font-size: 0.875rem;
  color: #6b7280;
  border-bottom: 2px solid #e5e7eb;

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 0.625rem 0.5rem;
    font-size: 0.8125rem;
  }
`;

const Td = styled.td`
  padding: 0.75rem;
  border-bottom: 1px solid #e5e7eb;
  font-size: 0.875rem;
  color: #1f2937;

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 0.625rem 0.5rem;
    font-size: 0.8125rem;
  }
`;

const AmountCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const PrimaryAmount = styled.div`
  font-weight: 600;
  color: #1f2937;

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 0.875rem;
  }
`;

const SecondaryAmount = styled.div`
  font-size: 0.75rem;
  color: #6b7280;

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 0.6875rem;
  }
`;

const Badge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  background: ${props => (props.$type === 'deposit' ? '#dbeafe' : '#fce7f3')};
  color: ${props => (props.$type === 'deposit' ? '#1e40af' : '#9f1239')};
  white-space: nowrap;

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 0.2rem 0.6rem;
    font-size: 0.6875rem;
  }
`;

const TxLink = styled.a`
  color: #3b82f6;
  text-decoration: none;
  font-family: monospace;

  &:hover {
    text-decoration: underline;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 0.75rem;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 2rem;
  color: #9ca3af;

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 1.5rem;
    font-size: 0.875rem;
  }
`;

const Loading = styled.div`
  text-align: center;
  padding: 2rem;
  color: #6b7280;

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 1.5rem;
    font-size: 0.875rem;
  }
`;

function EventTable() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const publicClient = usePublicClient();
  const { address } = useAccount();
  const chainId = useChainId();

  useEffect(() => {
    if (!address || !publicClient) {
      setLoading(false);
      return;
    }

    const fetchEvents = async () => {
      try {
        setLoading(true);

        // Get current block number and calculate safe block range (last 9000 blocks)
        const currentBlock = await publicClient.getBlockNumber();
        const fromBlock = currentBlock > 9000n ? currentBlock - 9000n : 0n;

        const depositedLogs = await publicClient.getLogs({
          address: CONTRACT_CONFIG.address,
          event: {
            type: 'event',
            name: 'Deposited',
            inputs: [
              { type: 'address', indexed: true, name: 'user' },
              { type: 'uint256', indexed: false, name: 'amount' },
              { type: 'uint256', indexed: false, name: 'newUnlockAt' },
            ],
          },
          args: {
            user: address,
          },
          fromBlock: fromBlock,
          toBlock: 'latest',
        });

        const withdrawnLogs = await publicClient.getLogs({
          address: CONTRACT_CONFIG.address,
          event: {
            type: 'event',
            name: 'Withdrawn',
            inputs: [
              { type: 'address', indexed: true, name: 'user' },
              { type: 'uint256', indexed: false, name: 'amount' },
            ],
          },
          args: {
            user: address,
          },
          fromBlock: fromBlock,
          toBlock: 'latest',
        });

        const allEvents = [
          ...depositedLogs.map(log => ({
            type: 'deposit',
            amount: log.args.amount,
            txHash: log.transactionHash,
            blockNumber: log.blockNumber,
          })),
          ...withdrawnLogs.map(log => ({
            type: 'withdraw',
            amount: log.args.amount,
            txHash: log.transactionHash,
            blockNumber: log.blockNumber,
          })),
        ].sort((a, b) => Number(b.blockNumber - a.blockNumber));

        setEvents(allEvents);
      } catch (error) {
        console.error('Failed to fetch events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [address, publicClient, chainId]);

  const getExplorerUrl = () => {
    if (chainId === 11155111) return 'https://sepolia.etherscan.io';
    if (chainId === 84532) return 'https://sepolia.basescan.org';
    return '';
  };

  if (loading) {
    return (
      <TableContainer>
        <TableTitle>거래 내역</TableTitle>
        <Loading>거래 내역을 불러오는 중...</Loading>
      </TableContainer>
    );
  }

  if (events.length === 0) {
    return (
      <TableContainer>
        <TableTitle>거래 내역</TableTitle>
        <EmptyState>아직 거래 내역이 없습니다</EmptyState>
      </TableContainer>
    );
  }

  return (
    <TableContainer>
      <TableTitle>거래 내역</TableTitle>
      <TableWrapper>
        <Table>
          <thead>
            <tr>
              <Th>구분</Th>
              <Th>금액</Th>
              <Th>트랜잭션</Th>
            </tr>
          </thead>
          <tbody>
            {events.map((event, index) => (
              <tr key={index}>
                <Td>
                  <Badge $type={event.type}>
                    {event.type === 'deposit' ? '📥 입금' : '📤 출금'}
                  </Badge>
                </Td>
                <Td>
                  <AmountCell>
                    <PrimaryAmount>
                      {ethToKrwFormatted(formatEther(event.amount))}
                    </PrimaryAmount>
                    <SecondaryAmount>
                      {parseFloat(formatEther(event.amount)).toFixed(4)} ETH
                    </SecondaryAmount>
                  </AmountCell>
                </Td>
                <Td>
                  <TxLink
                    href={`${getExplorerUrl()}/tx/${event.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {event.txHash.slice(0, 10)}...{event.txHash.slice(-8)}
                  </TxLink>
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableWrapper>
    </TableContainer>
  );
}

export default EventTable;
