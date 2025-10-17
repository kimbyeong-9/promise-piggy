# Promise Piggy - 프로젝트 명세서

## 프로젝트 개요
**약속 저금통 (Promise Piggy)** - 시간 잠금 기능이 있는 블록체인 저금통 DApp

취업 준비용 포트폴리오 프로젝트로, Solidity 스마트 컨트랙트와 React 프런트엔드를 결합한 풀스택 Web3 애플리케이션입니다.

## 1. 사용 기술 스택

### 온체인 (스마트 컨트랙트)
- **Solidity 0.8.x**: 스마트 컨트랙트 언어
- **OpenZeppelin**: Ownable, ECDSA (필요 시)
- **Foundry** (권장) 또는 Hardhat
  - 유닛 테스트
  - 가스 리포트
  - 배포 스크립트
- **테스트넷**: Sepolia (또는 Base Sepolia)
- **블록 탐색기 검증**: Etherscan / Blockscout

### 프런트엔드 (React)
- **Vite + React**: 빌드 도구 및 프레임워크
- **React Router v6**: 라우팅
- **wagmi + viem + RainbowKit**: 지갑 연결/서명/트랜잭션
- **styled-components**: CSS-in-JS 스타일링
- **(선택) Supabase**: 오프체인 로그, 사용자 메모/히스토리

### 개발/운영
- **환경 변수 관리**: `.env.local` (RPC, WalletConnect projectId)
- **배포**: Vercel (프런트엔드)
- **CI/CD**: GitHub Actions (테스트/빌드)
- **코드 품질**: Prettier, ESLint

## 2. 스마트 컨트랙트 설계

### TimeLockedPiggyBank.sol

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract TimeLockedPiggyBank {
    mapping(address => uint256) public balance;   // 사용자별 예치 ETH
    mapping(address => uint256) public unlockAt;  // 잠금 해제 시각(Unix)

    event Deposited(address indexed user, uint256 amount, uint256 newUnlockAt);
    event Withdrawn(address indexed user, uint256 amount);

    // msg.value 입금 + 잠금 연장(더 먼 시간으로만)
    function deposit(uint256 lockSeconds) external payable {
        require(msg.value > 0, "No ETH");
        uint256 newUnlock = block.timestamp + lockSeconds;
        if (newUnlock > unlockAt[msg.sender]) {
            unlockAt[msg.sender] = newUnlock;
        }
        balance[msg.sender] += msg.value;
        emit Deposited(msg.sender, msg.value, unlockAt[msg.sender]);
    }

    // 잠금 해제 뒤 출금(부분 가능)
    function withdraw(uint256 amount) external {
        require(block.timestamp >= unlockAt[msg.sender], "Locked");
        require(amount > 0 && amount <= balance[msg.sender], "Invalid amount");
        balance[msg.sender] -= amount;  // 상태 먼저 변경(CEI 패턴)
        (bool ok, ) = payable(msg.sender).call{value: amount}("");
        require(ok, "Transfer failed");
        emit Withdrawn(msg.sender, amount);
    }

    function timeLeft(address user) external view returns (uint256) {
        return block.timestamp >= unlockAt[user] ? 0 : unlockAt[user] - block.timestamp;
    }
}
```

### 보안 및 가스 최적화 포인트
- ✅ **CEI 패턴 준수**: Checks-Effects-Interactions → 재진입 방지
- ✅ **저장소 최소화**: 이벤트 활용 → 가스 절약
- ⚠️ **block.timestamp 신뢰 한계**: 광부 조작 가능 범위 작음 (허용 가능)

## 3. 개발 진행 순서

### Phase 1: 스마트 컨트랙트
1. Foundry 프로젝트 초기화
2. TimeLockedPiggyBank.sol 구현
3. 단위 테스트 작성
4. Sepolia에 배포
5. Etherscan 검증

### Phase 2: 프런트엔드 설정
1. Vite + React 프로젝트 생성
2. wagmi, viem, RainbowKit 설정
3. styled-components 설정
4. 프로젝트 구조 생성
5. 라우팅 설정

### Phase 3: 컴포넌트 구현
1. ConnectHeader 컴포넌트
2. TxToast 컴포넌트
3. EventTable 컴포넌트 (선택)

### Phase 4: 페이지 구현
1. Home 페이지
2. Piggy 페이지 (핵심)
3. About 페이지

### Phase 5: 테스트 및 배포
1. 통합 테스트
2. Vercel 배포
3. 문서화 완료

## 참조 문서
- [기능 요구사항](./REQUIREMENTS.md)
- [아키텍처 문서](./ARCHITECTURE.md)
