import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 3rem 2rem;

  /* 태블릿 */
  @media (max-width: 1024px) {
    max-width: 720px;
    padding: 2.5rem 1.5rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

const Hero = styled.div`
  text-align: center;
  margin-bottom: 3rem;

  /* 모바일 */
  @media (max-width: 768px) {
    margin-bottom: 2rem;
  }
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  /* 태블릿 */
  @media (max-width: 1024px) {
    font-size: 2.5rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: #6b7280;
  margin-bottom: 2rem;

  /* 태블릿 */
  @media (max-width: 1024px) {
    font-size: 1.125rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 1.5rem;
  }
`;

const PiggyIcon = styled.div`
  font-size: 5rem;
  margin-bottom: 1rem;

  /* 태블릿 */
  @media (max-width: 1024px) {
    font-size: 4rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 3.5rem;
  }
`;

const CTAButton = styled(Link)`
  display: inline-block;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.125rem;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
  }

  /* 태블릿 */
  @media (max-width: 1024px) {
    padding: 0.9rem 1.8rem;
    font-size: 1.05rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 0.875rem 1.5rem;
    font-size: 1rem;
  }
`;

const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  /* 태블릿 */
  @media (max-width: 1024px) {
    gap: 1.5rem;
    margin-top: 2.5rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.25rem;
    margin-top: 2rem;
  }
`;

const FeatureCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  text-align: center;

  /* 태블릿 */
  @media (max-width: 1024px) {
    padding: 1.25rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    padding: 1.25rem 1rem;
  }
`;

const FeatureIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1rem;

  /* 태블릿 */
  @media (max-width: 1024px) {
    font-size: 2.25rem;
  }

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 0.75rem;
  }
`;

const FeatureTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #1f2937;

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 1.05rem;
  }
`;

const FeatureDescription = styled.p`
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.5;

  /* 모바일 */
  @media (max-width: 768px) {
    font-size: 0.8125rem;
    line-height: 1.6;
  }
`;

function Home() {
  return (
    <Container>
      <Hero>
        <PiggyIcon>🐷</PiggyIcon>
        <Title>Promise Piggy</Title>
        <Subtitle>시간 잠금 기능이 있는 블록체인 저금통</Subtitle>
        <CTAButton to="/piggy">시작하기</CTAButton>
      </Hero>

      <Features>
        <FeatureCard>
          <FeatureIcon>🔒</FeatureIcon>
          <FeatureTitle>시간 잠금</FeatureTitle>
          <FeatureDescription>
            ETH를 입금하고 원하는 시간만큼 잠가두세요. 설정한 시간이 지나기 전에는 누구도
            출금할 수 없습니다.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>💰</FeatureIcon>
          <FeatureTitle>부분 출금</FeatureTitle>
          <FeatureDescription>
            잠금 해제 후 원하는 만큼만 출금할 수 있습니다. 전액이 아닌 필요한 금액만 인출하세요.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>🔐</FeatureIcon>
          <FeatureTitle>안전한 스마트 컨트랙트</FeatureTitle>
          <FeatureDescription>
            CEI 패턴을 준수하여 재진입 공격을 방지하고, 완전한 테스트를 거친 안전한
            컨트랙트입니다.
          </FeatureDescription>
        </FeatureCard>

        <FeatureCard>
          <FeatureIcon>📊</FeatureIcon>
          <FeatureTitle>실시간 모니터링</FeatureTitle>
          <FeatureDescription>
            잔액과 남은 잠금 시간을 실시간으로 확인하고, 모든 입출금 내역을 투명하게 추적하세요.
          </FeatureDescription>
        </FeatureCard>
      </Features>
    </Container>
  );
}

export default Home;
