# Promise Piggy - 약속 저금통

시간 잠금 기능이 있는 블록체인 저금통 DApp

## 프로젝트 개요

Promise Piggy는 사용자가 ETH를 입금하고 설정한 시간이 지나기 전까지 출금할 수 없도록 하는 스마트 컨트랙트 기반 저금통 애플리케이션입니다.

### 주요 기능

- ETH 입금 및 잠금 시간 설정
- 잠금 해제 후 부분/전체 출금
- 실시간 잔액 및 남은 시간 표시
- 트랜잭션 상태 피드백
- 입출금 히스토리 조회

## 기술 스택

### 스마트 컨트랙트
- Solidity 0.8.x
- Foundry (테스트/배포)
- OpenZeppelin
- Sepolia Testnet

### 프론트엔드
- Vite + React
- React Router v6
- wagmi + viem + RainbowKit
- styled-components
- TanStack Query

### 개발 도구
- Prettier + ESLint
- GitHub Actions
- Vercel (배포)

## 프로젝트 구조

```
promise-piggy/
├── contracts/              # Foundry 스마트 컨트랙트
│   ├── src/
│   │   └── TimeLockedPiggyBank.sol
│   ├── test/
│   ├── script/
│   └── foundry.toml
├── frontend/               # React 프론트엔드
│   ├── src/
│   │   ├── abi/           # 컨트랙트 ABI
│   │   ├── components/    # React 컴포넌트
│   │   ├── pages/         # 페이지 컴포넌트
│   │   ├── config/        # wagmi 설정
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── REQUIREMENTS.md         # 기능 요구사항
├── ARCHITECTURE.md         # 아키텍처 문서
└── PROJECT_SPEC.md         # 프로젝트 명세서
```

## 시작하기

### 사전 요구사항

- Node.js v22+
- Foundry
- MetaMask 또는 다른 Web3 지갑

### 설치

#### 1. 레포지토리 클론

```bash
git clone <repository-url>
cd promise-piggy
```

#### 2. 스마트 컨트랙트 설정

```bash
cd contracts
forge install
forge build
forge test
```

#### 3. 프론트엔드 설정

```bash
cd ../frontend
npm install
```

#### 4. 환경 변수 설정

프론트엔드 환경 변수:
```bash
cd frontend
cp .env.example .env.local
```

`.env.local` 파일을 편집하여 다음 값을 설정:
- `VITE_WALLETCONNECT_PROJECT_ID`: [WalletConnect Cloud](https://cloud.walletconnect.com/)에서 발급
- `VITE_CONTRACT_ADDRESS`: 배포된 컨트랙트 주소

컨트랙트 환경 변수:
```bash
cd contracts
cp .env.example .env
```

`.env` 파일을 편집하여 RPC URL과 Private Key 설정

### 개발 서버 실행

#### 프론트엔드
```bash
cd frontend
npm run dev
```

#### 로컬 블록체인 (Anvil)
```bash
cd contracts
anvil
```

### 배포

#### 스마트 컨트랙트 배포 (Sepolia)
```bash
cd contracts
forge script script/Deploy.s.sol:DeployScript --rpc-url $SEPOLIA_RPC_URL --broadcast --verify
```

#### 프론트엔드 배포 (Vercel)
```bash
cd frontend
npm run build
```

Vercel에 배포 시 환경 변수를 설정해야 합니다.

## 개발 가이드

### 코드 스타일

```bash
cd frontend
npm run format      # Prettier로 포맷팅
npm run lint        # ESLint 검사
npm run lint:fix    # ESLint 자동 수정
```

### 테스트

```bash
cd contracts
forge test -vvv              # 상세한 테스트 실행
forge test --gas-report      # 가스 리포트
```

## 문서

- [기능 요구사항](./REQUIREMENTS.md)
- [아키텍처 문서](./ARCHITECTURE.md)
- [프로젝트 명세서](./PROJECT_SPEC.md)

## 라이선스

MIT

## 기여

이 프로젝트는 포트폴리오 목적으로 제작되었습니다.
