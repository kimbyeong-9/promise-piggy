# Promise Piggy - 아키텍처 문서

## 페이지 구조 및 컴포넌트

### 디렉토리 구조

```
/src
  /abi
    TimeLockedPiggyBank.json    # 컨트랙트 ABI
  /components
    ConnectHeader.jsx           # 지갑 연결, 네트워크 상태
    TxToast.jsx                 # 트랜잭션 상태 토스트
    EventTable.jsx              # (선택) 입/출금 이벤트 테이블
  /pages
    Home.jsx                    # 개요, 사용 가이드
    Piggy.jsx                   # 핵심 UI: 입금/출금/잔액/남은시간
    About.jsx                   # 아키텍처, 보안/한계, 개선안
  App.jsx                       # 탭/라우터 + 레이아웃
  main.jsx                      # wagmi/RainbowKit Provider
```

## 페이지별 상세 설계

### Home.jsx
- 프로젝트 소개
- 사용 가이드
- 시작하기 버튼 → Piggy 페이지로 이동

### Piggy.jsx (핵심 페이지)

#### 상단
- ConnectButton (RainbowKit)
- 현재 체인 표시

#### 카드 1: 잔액 정보
- 내 컨트랙트 잔액 (ETH)
- 남은 잠금 시간 (실시간 카운트다운)

#### 카드 2: 입금
- ETH 입력 필드
- 잠금 시간(초) 입력 필드
- Deposit 버튼
- 트랜잭션 상태 표시

#### 카드 3: 출금
- 출금 금액(ETH) 입력 필드
- Withdraw 버튼
- 잠금 중이면 비활성화
- 트랜잭션 상태 표시

#### 하단 (선택)
- EventTable: Deposited/Withdrawn 로그 테이블

### About.jsx
- 프로젝트 아키텍처 설명
- 보안 고려사항
- 알려진 한계
- 향후 개선 방향

## 컴포넌트 상세

### ConnectHeader.jsx
- RainbowKit ConnectButton 통합
- 현재 네트워크 상태 표시
- 체인 미스매치 경고

### TxToast.jsx
- 트랜잭션 대기 중 표시
- 성공/실패 피드백
- Etherscan 링크 제공

### EventTable.jsx
- 이벤트 로그 테이블
- 정렬 및 필터링
- 타임스탬프 포맷팅

## 프런트엔드 상호작용 흐름

### 읽기 (Read)
- `useReadContract`로 `balance(address)` 조회
- `useReadContract`로 `timeLeft(address)` 조회
- 주기적 폴링 또는 수동 리프레시

### 쓰기 (Write)
1. `useWriteContract`로 트랜잭션 전송
2. `useWaitForTransactionReceipt`로 대기
3. 완료 후 상태 업데이트
4. Toast 알림 표시

### 피드백
- `useToast`로 대기/성공/실패 안내
- 진행 중 상태 표시
- 에러 메시지 표시

### 네트워크 관리
- 체인 미스매치 시 RainbowKit 프롬프트
- 지원 네트워크: Sepolia (또는 Base Sepolia)
