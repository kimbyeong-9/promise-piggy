# Promise Piggy - 시작하기

## 🚀 빠른 시작

### 1. 프론트엔드 실행

```bash
# 루트 디렉토리에서
npm run dev

# 또는 frontend 디렉토리에서
cd frontend
npm run dev
```

브라우저에서 http://localhost:5173 (또는 다른 포트) 접속

### 2. 지갑 연결

1. **WalletConnect Project ID 설정** (선택사항, 기본값 사용 가능)
   - https://cloud.walletconnect.com/ 에서 프로젝트 생성
   - `frontend/.env.local` 파일에 Project ID 추가

```bash
VITE_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

2. **지갑 연결**
   - 우측 상단 "Connect Wallet" 버튼 클릭
   - MetaMask 또는 다른 지갑 선택
   - 연결 승인

3. **네트워크 설정**
   - Sepolia 또는 Base Sepolia 테스트넷으로 변경
   - 테스트 ETH가 필요한 경우:
     - Sepolia: https://sepoliafaucet.com/
     - Base Sepolia: https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet

## 📝 컨트랙트 배포 (개발자용)

### 사전 준비

1. **환경 변수 설정**

```bash
cd contracts
cp .env.example .env
```

`.env` 파일 편집:
```bash
PRIVATE_KEY=your_private_key_here
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
ETHERSCAN_API_KEY=your_etherscan_api_key
```

2. **테스트 실행**

```bash
cd contracts
source ~/.zshenv  # Foundry PATH 로드
forge test -vv
```

### Sepolia 배포

```bash
# 배포
forge script script/Deploy.s.sol:DeployScript \
  --rpc-url sepolia \
  --broadcast \
  --verify

# 배포된 주소 확인 후 frontend/.env.local에 추가
# VITE_CONTRACT_ADDRESS=0x...
```

### ABI 복사

```bash
# 루트 디렉토리에서
cp contracts/out/TimeLockedPiggyBank.sol/TimeLockedPiggyBank.json \
   frontend/src/abi/
```

## 🎮 사용 방법

### 1. 입금하기

1. "My Piggy" 페이지로 이동
2. "입금하기" 카드에서:
   - 입금할 ETH 금액 입력 (예: 0.01)
   - 잠금 기간(일) 입력 (예: 7)
3. "입금하기" 버튼 클릭
4. 지갑에서 트랜잭션 승인
5. 트랜잭션 완료 대기

### 2. 출금하기

1. 잠금 기간이 지난 후 "My Piggy" 페이지 확인
2. 상태가 "🔓 잠금 해제"로 변경되었는지 확인
3. "출금하기" 카드에서:
   - 출금할 금액 입력 (전액 또는 일부)
4. "출금하기" 버튼 클릭
5. 지갑에서 트랜잭션 승인

### 3. 히스토리 확인

- "My Piggy" 페이지 하단에서 모든 입출금 내역 확인
- 트랜잭션 해시를 클릭하면 Etherscan에서 상세 정보 확인 가능

## 🛠 개발 명령어

### 프론트엔드

```bash
npm run dev          # 개발 서버 실행
npm run build        # 프로덕션 빌드
npm run preview      # 빌드 결과 미리보기
npm run lint         # ESLint 검사
npm run lint:fix     # ESLint 자동 수정
npm run format       # Prettier 포맷팅
```

### 스마트 컨트랙트

```bash
npm run test:contracts          # 테스트 실행
npm run test:contracts:verbose  # 상세 테스트
npm run test:contracts:gas      # 가스 리포트
```

## 📁 프로젝트 구조

```
promise-piggy/
├── contracts/                  # 스마트 컨트랙트
│   ├── src/
│   │   └── TimeLockedPiggyBank.sol
│   ├── test/
│   │   └── TimeLockedPiggyBank.t.sol
│   └── script/
│       └── Deploy.s.sol
├── frontend/                   # React 앱
│   ├── src/
│   │   ├── components/        # 재사용 컴포넌트
│   │   ├── pages/             # 페이지
│   │   ├── config/            # 설정 파일
│   │   └── abi/               # 컨트랙트 ABI
│   └── package.json
└── README.md
```

## 🐛 문제 해결

### "지갑 연결이 안 돼요"
- 브라우저에 MetaMask 등 지갑 확장 프로그램이 설치되어 있는지 확인
- 페이지 새로고침 후 다시 시도

### "트랜잭션이 실패해요"
- 지갑에 충분한 테스트 ETH가 있는지 확인
- 올바른 네트워크(Sepolia)에 연결되어 있는지 확인
- 가스비가 너무 낮게 설정되지 않았는지 확인

### "잔액이 0으로 표시돼요"
- 컨트랙트 주소가 올바르게 설정되어 있는지 확인
- 페이지 새로고침 시도
- 브라우저 콘솔에서 에러 메시지 확인

### "npm run dev가 실행되지 않아요"
- `frontend` 디렉토리가 아닌 루트 디렉토리에서 실행하세요
- `package.json`이 루트에 있는지 확인

## 📚 추가 자료

- [프로젝트 명세서](./PROJECT_SPEC.md)
- [기능 요구사항](./REQUIREMENTS.md)
- [아키텍처 문서](./ARCHITECTURE.md)
- [배포 가이드](./contracts/DEPLOYMENT.md)

## 💡 팁

1. **테스트넷 사용**: 실제 ETH가 아닌 테스트 ETH만 사용하세요
2. **가스비 절약**: 트랜잭션 전에 예상 가스비를 확인하세요
3. **잠금 기간 테스트**: 처음에는 짧은 기간(예: 1분 = 0.0007일)으로 테스트해보세요
4. **백업**: Private Key와 시드 문구를 안전하게 보관하세요
