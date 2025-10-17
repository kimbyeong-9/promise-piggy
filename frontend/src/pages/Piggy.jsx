import { useState, useEffect } from 'react';
import {
  useAccount,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
  useChainId,
} from 'wagmi';
import { parseEther, formatEther } from 'viem';
import styled from 'styled-components';
import { CONTRACT_CONFIG } from '../config/contract';
import EventTable from '../components/EventTable';
import TxToast from '../components/TxToast';
import { ethToKrwFormatted, krwToEth, formatKrw } from '../utils/currency';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;

  /* 태블릿 */
  @media (max-width: 1024px) {
    padding: 1.5rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;

  /* 태블릿 */
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.25rem;
    margin-bottom: 1.5rem;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);

  /* 태블릿 */
  @media (max-width: 1024px) {
    padding: 1.75rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 1.5rem;
    border-radius: 10px;
  }
`;

const CardTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: #1f2937;

  /* 태블릿 */
  @media (max-width: 1024px) {
    font-size: 1.375rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 1.25rem;
    margin-bottom: 1.25rem;
  }
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: #f9fafb;
  border-radius: 8px;
  margin-bottom: 0.75rem;

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 0.875rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
`;

const Label = styled.span`
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 0.8125rem;
  }
`;

const Value = styled.span`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const ValueContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;

  /* 모바일 */
  @media (max-width: 768px) {
    align-items: flex-end;
  }
`;

const PrimaryValue = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 1.125rem;
  }
`;

const SecondaryValue = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: #6b7280;

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 0.8125rem;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;

  /* 모바일 */
  @media (max-width: 768px) {
    margin-bottom: 1.25rem;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &:disabled {
    background: #f9fafb;
    cursor: not-allowed;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 0.7rem 0.9rem;
    font-size: 0.9375rem;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 1rem;
  background: ${props => (props.$variant === 'danger' ? '#ef4444' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)')};
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, opacity 0.2s;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 0.875rem;
    font-size: 0.9375rem;
  }
`;

const LockedBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: ${props => (props.$locked ? '#fef3c7' : '#d1fae5')};
  color: ${props => (props.$locked ? '#92400e' : '#065f46')};
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.875rem;

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 0.45rem 0.875rem;
    font-size: 0.8125rem;
  }
`;

const ConnectPrompt = styled.div`
  text-align: center;
  padding: 3rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }
`;

function Piggy() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const [depositAmount, setDepositAmount] = useState('');
  const [lockDays, setLockDays] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [toast, setToast] = useState(null);

  // Read contract data
  const { data: balance, refetch: refetchBalance } = useReadContract({
    ...CONTRACT_CONFIG,
    functionName: 'balance',
    args: [address],
    enabled: isConnected,
  });

  const { data: timeLeft, refetch: refetchTimeLeft } = useReadContract({
    ...CONTRACT_CONFIG,
    functionName: 'timeLeft',
    args: [address],
    enabled: isConnected,
  });

  const { data: isLocked } = useReadContract({
    ...CONTRACT_CONFIG,
    functionName: 'isLocked',
    args: [address],
    enabled: isConnected,
  });

  // Write functions
  const { data: depositHash, writeContract: deposit, isPending: isDepositPending } = useWriteContract();
  const { data: withdrawHash, writeContract: withdraw, isPending: isWithdrawPending } = useWriteContract();

  // Transaction receipts
  const { isLoading: isDepositLoading, isSuccess: isDepositSuccess } = useWaitForTransactionReceipt({
    hash: depositHash,
  });

  const { isLoading: isWithdrawLoading, isSuccess: isWithdrawSuccess } = useWaitForTransactionReceipt({
    hash: withdrawHash,
  });

  // Update toast based on transaction status
  useEffect(() => {
    if (isDepositPending || isDepositLoading) {
      setToast({
        status: 'pending',
        message: 'Depositing ETH...',
        hash: depositHash,
      });
    } else if (isDepositSuccess) {
      setToast({
        status: 'success',
        message: 'Deposit successful!',
        hash: depositHash,
      });
      refetchBalance();
      refetchTimeLeft();
      setDepositAmount('');
      setLockDays('');
    }
  }, [isDepositPending, isDepositLoading, isDepositSuccess, depositHash]);

  useEffect(() => {
    if (isWithdrawPending || isWithdrawLoading) {
      setToast({
        status: 'pending',
        message: 'Withdrawing ETH...',
        hash: withdrawHash,
      });
    } else if (isWithdrawSuccess) {
      setToast({
        status: 'success',
        message: 'Withdrawal successful!',
        hash: withdrawHash,
      });
      refetchBalance();
      setWithdrawAmount('');
    }
  }, [isWithdrawPending, isWithdrawLoading, isWithdrawSuccess, withdrawHash]);

  const handleDeposit = () => {
    if (!depositAmount || !lockDays) return;

    const lockSeconds = BigInt(Math.floor(Number(lockDays) * 24 * 60 * 60));
    // 원화를 ETH로 변환
    const ethAmount = krwToEth(depositAmount);

    deposit({
      ...CONTRACT_CONFIG,
      functionName: 'deposit',
      args: [lockSeconds],
      value: parseEther(ethAmount),
    });
  };

  const handleWithdraw = () => {
    if (!withdrawAmount) return;

    // 원화를 ETH로 변환
    const ethAmount = krwToEth(withdrawAmount);

    withdraw({
      ...CONTRACT_CONFIG,
      functionName: 'withdraw',
      args: [parseEther(ethAmount)],
    });
  };

  const formatTimeLeft = seconds => {
    if (!seconds || seconds === 0n) return '잠금 해제됨';

    const totalSeconds = Number(seconds);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);

    if (days > 0) return `${days}일 ${hours}시간`;
    if (hours > 0) return `${hours}시간 ${minutes}분`;
    return `${minutes}분`;
  };

  const getExplorerUrl = () => {
    if (chainId === 11155111) return 'https://sepolia.etherscan.io';
    if (chainId === 84532) return 'https://sepolia.basescan.org';
    return '';
  };

  if (!isConnected) {
    return (
      <Container>
        <ConnectPrompt>
          <h2>지갑을 연결해주세요</h2>
          <p style={{ color: '#6b7280', marginTop: '1rem' }}>
            Promise Piggy를 사용하려면 먼저 지갑을 연결해야 합니다.
          </p>
        </ConnectPrompt>
      </Container>
    );
  }

  return (
    <Container>
      <Grid>
        {/* Balance Info Card */}
        <Card>
          <CardTitle>💰 내 저금통</CardTitle>
          <InfoRow>
            <Label>잔액</Label>
            <ValueContainer>
              <PrimaryValue>
                {balance ? ethToKrwFormatted(formatEther(balance)) : '₩0'}
              </PrimaryValue>
              <SecondaryValue>
                {balance ? `${parseFloat(formatEther(balance)).toFixed(4)} ETH` : '0 ETH'}
              </SecondaryValue>
            </ValueContainer>
          </InfoRow>
          <InfoRow>
            <Label>상태</Label>
            <LockedBadge $locked={isLocked}>
              {isLocked ? '🔒 잠금 중' : '🔓 잠금 해제'}
            </LockedBadge>
          </InfoRow>
          <InfoRow>
            <Label>남은 시간</Label>
            <Value>{formatTimeLeft(timeLeft)}</Value>
          </InfoRow>
        </Card>

        {/* Deposit Card */}
        <Card>
          <CardTitle>📥 입금하기</CardTitle>
          <FormGroup>
            <Label>입금 금액 (원)</Label>
            <Input
              type="number"
              step="10000"
              placeholder="1000000"
              value={depositAmount}
              onChange={e => setDepositAmount(e.target.value)}
              disabled={isDepositPending || isDepositLoading}
            />
            {depositAmount && (
              <SecondaryValue style={{ marginTop: '0.5rem', textAlign: 'left' }}>
                약 {parseFloat(krwToEth(depositAmount)).toFixed(6)} ETH
              </SecondaryValue>
            )}
          </FormGroup>
          <FormGroup>
            <Label>잠금 기간 (일)</Label>
            <Input
              type="number"
              step="1"
              placeholder="7"
              value={lockDays}
              onChange={e => setLockDays(e.target.value)}
              disabled={isDepositPending || isDepositLoading}
            />
          </FormGroup>
          <Button
            onClick={handleDeposit}
            disabled={
              !depositAmount || !lockDays || isDepositPending || isDepositLoading
            }
          >
            {isDepositPending || isDepositLoading ? '처리 중...' : '입금하기'}
          </Button>
        </Card>

        {/* Withdraw Card */}
        <Card>
          <CardTitle>📤 출금하기</CardTitle>
          <FormGroup>
            <Label>출금 금액 (원)</Label>
            <Input
              type="number"
              step="10000"
              placeholder="1000000"
              value={withdrawAmount}
              onChange={e => setWithdrawAmount(e.target.value)}
              disabled={isLocked || isWithdrawPending || isWithdrawLoading}
            />
            {withdrawAmount && (
              <SecondaryValue style={{ marginTop: '0.5rem', textAlign: 'left' }}>
                약 {parseFloat(krwToEth(withdrawAmount)).toFixed(6)} ETH
              </SecondaryValue>
            )}
          </FormGroup>
          <Button
            $variant="danger"
            onClick={handleWithdraw}
            disabled={
              isLocked || !withdrawAmount || isWithdrawPending || isWithdrawLoading
            }
          >
            {isWithdrawPending || isWithdrawLoading
              ? '처리 중...'
              : isLocked
                ? '잠금 중 (출금 불가)'
                : '출금하기'}
          </Button>
        </Card>
      </Grid>

      {/* Event Table */}
      <EventTable />

      {/* Toast Notification */}
      {toast && (
        <TxToast
          status={toast.status}
          hash={toast.hash}
          message={toast.message}
          explorerUrl={getExplorerUrl()}
          onClose={() => setToast(null)}
        />
      )}
    </Container>
  );
}

export default Piggy;
