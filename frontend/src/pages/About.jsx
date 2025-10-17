import styled from 'styled-components';

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
`;

const Section = styled.section`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #1f2937;
`;

const Paragraph = styled.p`
  font-size: 1rem;
  line-height: 1.75;
  color: #4b5563;
  margin-bottom: 1rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 1rem 0;
`;

const ListItem = styled.li`
  padding: 0.75rem 0;
  padding-left: 1.5rem;
  position: relative;
  color: #4b5563;
  line-height: 1.75;

  &:before {
    content: '✓';
    position: absolute;
    left: 0;
    color: #10b981;
    font-weight: bold;
  }
`;

const CodeBlock = styled.pre`
  background: #1f2937;
  color: #e5e7eb;
  padding: 1rem;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 0.875rem;
  line-height: 1.5;
`;

const Badge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #dbeafe;
  color: #1e40af;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  margin-right: 0.5rem;
  margin-bottom: 0.5rem;
`;

function About() {
  return (
    <Container>
      <Section>
        <Title>About Promise Piggy</Title>
        <Paragraph>
          Promise Piggy는 Ethereum 블록체인 기반의 시간 잠금 저금통 DApp입니다. 스마트
          컨트랙트를 활용하여 사용자가 설정한 시간 동안 자산을 안전하게 보관하고, 충동적인
          지출을 방지할 수 있도록 돕습니다.
        </Paragraph>
      </Section>

      <Section>
        <SectionTitle>🏗 아키텍처</SectionTitle>
        <Paragraph>
          <strong>스마트 컨트랙트</strong>
        </Paragraph>
        <List>
          <ListItem>Solidity 0.8.24로 작성된 TimeLockedPiggyBank 컨트랙트</ListItem>
          <ListItem>Foundry를 사용한 개발, 테스트, 배포</ListItem>
          <ListItem>Sepolia / Base Sepolia 테스트넷 지원</ListItem>
          <ListItem>Etherscan을 통한 컨트랙트 검증</ListItem>
        </List>

        <Paragraph style={{ marginTop: '1.5rem' }}>
          <strong>프론트엔드</strong>
        </Paragraph>
        <List>
          <ListItem>Vite + React로 구축된 현대적인 SPA</ListItem>
          <ListItem>wagmi + viem을 통한 Ethereum 상호작용</ListItem>
          <ListItem>RainbowKit으로 간편한 지갑 연결</ListItem>
          <ListItem>styled-components로 컴포넌트 기반 스타일링</ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>🔒 보안 고려사항</SectionTitle>
        <Paragraph>
          <strong>CEI (Checks-Effects-Interactions) 패턴</strong>
        </Paragraph>
        <Paragraph>
          재진입 공격(Reentrancy Attack)을 방지하기 위해 상태 변경을 외부 호출보다 먼저
          수행합니다:
        </Paragraph>
        <CodeBlock>{`function withdraw(uint256 amount) external {
    // 1. Checks
    require(block.timestamp >= unlockAt[msg.sender]);
    require(amount > 0 && amount <= balance[msg.sender]);

    // 2. Effects
    balance[msg.sender] -= amount;

    // 3. Interactions
    (bool ok, ) = payable(msg.sender).call{value: amount}("");
    require(ok, "Transfer failed");
}`}</CodeBlock>

        <Paragraph style={{ marginTop: '1.5rem' }}>
          <strong>가스 최적화</strong>
        </Paragraph>
        <List>
          <ListItem>이벤트를 활용한 오프체인 데이터 저장</ListItem>
          <ListItem>최소한의 storage 변수 사용</ListItem>
          <ListItem>Solidity 옵티마이저 활성화 (runs: 200)</ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>⚠️ 알려진 한계</SectionTitle>
        <List>
          <ListItem>
            <strong>block.timestamp 신뢰 문제:</strong> 채굴자가 타임스탬프를 약간 조작할 수
            있으나, 실제 영향은 미미합니다 (±15초 정도).
          </ListItem>
          <ListItem>
            <strong>테스트넷 전용:</strong> 현재는 Sepolia 테스트넷에서만 동작하며, 실제 가치
            있는 자산을 보관하지 마세요.
          </ListItem>
          <ListItem>
            <strong>스마트 컨트랙트 리스크:</strong> 코드 감사를 거치지 않았으므로, 교육 및
            포트폴리오 목적으로만 사용하세요.
          </ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>🚀 향후 개선 방향</SectionTitle>
        <List>
          <ListItem>
            <strong>멀티토큰 지원:</strong> ETH 외에 ERC-20 토큰도 저장 가능하도록 확장
          </ListItem>
          <ListItem>
            <strong>긴급 출금 기능:</strong> 페널티를 지불하고 잠금 해제 전 출금 허용
          </ListItem>
          <ListItem>
            <strong>목표 금액 설정:</strong> 저축 목표 달성 시 알림 기능
          </ListItem>
          <ListItem>
            <strong>소셜 기능:</strong> 친구와 저축 목표 공유 및 응원
          </ListItem>
          <ListItem>
            <strong>Layer 2 지원:</strong> Optimism, Arbitrum 등으로 확장하여 가스비 절감
          </ListItem>
        </List>
      </Section>

      <Section>
        <SectionTitle>🛠 기술 스택</SectionTitle>
        <div>
          <Badge>Solidity</Badge>
          <Badge>Foundry</Badge>
          <Badge>React</Badge>
          <Badge>Vite</Badge>
          <Badge>wagmi</Badge>
          <Badge>viem</Badge>
          <Badge>RainbowKit</Badge>
          <Badge>styled-components</Badge>
          <Badge>React Router</Badge>
        </div>
      </Section>

      <Section>
        <SectionTitle>📚 참고 자료</SectionTitle>
        <List>
          <ListItem>
            <a
              href="https://github.com/your-username/promise-piggy"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#3b82f6' }}
            >
              GitHub 저장소
            </a>
          </ListItem>
          <ListItem>
            <a
              href="https://docs.soliditylang.org/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#3b82f6' }}
            >
              Solidity 문서
            </a>
          </ListItem>
          <ListItem>
            <a
              href="https://wagmi.sh/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#3b82f6' }}
            >
              wagmi 문서
            </a>
          </ListItem>
        </List>
      </Section>
    </Container>
  );
}

export default About;
