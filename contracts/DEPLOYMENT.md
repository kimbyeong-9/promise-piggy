# Smart Contract Deployment Guide

## 사전 준비

### 1. 환경 변수 설정

`contracts/.env` 파일을 생성하고 다음 내용을 입력하세요:

```bash
# Deployment wallet private key (DO NOT COMMIT!)
PRIVATE_KEY=your_private_key_here

# RPC URLs
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
# or use public RPC: https://rpc.sepolia.org

BASE_SEPOLIA_RPC_URL=https://sepolia.base.org

# Etherscan API keys for verification
ETHERSCAN_API_KEY=your_etherscan_api_key
BASESCAN_API_KEY=your_basescan_api_key
```

### 2. Testnet ETH 받기

- **Sepolia Faucet**: https://sepoliafaucet.com/
- **Base Sepolia Faucet**: https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet

## 배포 명령어

### Sepolia Testnet 배포

```bash
cd contracts
source ~/.zshenv  # Foundry PATH 로드

# 배포만
forge script script/Deploy.s.sol:DeployScript --rpc-url sepolia --broadcast

# 배포 + Etherscan 검증
forge script script/Deploy.s.sol:DeployScript \
  --rpc-url sepolia \
  --broadcast \
  --verify \
  --etherscan-api-key $ETHERSCAN_API_KEY
```

### Base Sepolia Testnet 배포

```bash
forge script script/Deploy.s.sol:DeployScript \
  --rpc-url base_sepolia \
  --broadcast \
  --verify \
  --etherscan-api-key $BASESCAN_API_KEY
```

### 로컬 테스트 (Anvil)

```bash
# Terminal 1: Anvil 실행
anvil

# Terminal 2: 로컬에 배포
forge script script/Deploy.s.sol:DeployScript \
  --rpc-url http://localhost:8545 \
  --broadcast \
  --private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

## 배포 후 작업

### 1. 컨트랙트 주소 저장

배포 후 출력되는 컨트랙트 주소를 복사하세요:

```
TimeLockedPiggyBank deployed at: 0x...
```

### 2. 프론트엔드 환경 변수 업데이트

`frontend/.env.local` 파일에 컨트랙트 주소를 추가:

```bash
VITE_CONTRACT_ADDRESS=0x... # 배포된 컨트랙트 주소
```

### 3. ABI 파일 복사

```bash
# ABI를 프론트엔드로 복사
cp contracts/out/TimeLockedPiggyBank.sol/TimeLockedPiggyBank.json \
   frontend/src/abi/TimeLockedPiggyBank.json
```

## 수동 검증 (배포 시 실패한 경우)

```bash
forge verify-contract \
  --rpc-url sepolia \
  --etherscan-api-key $ETHERSCAN_API_KEY \
  CONTRACT_ADDRESS \
  src/TimeLockedPiggyBank.sol:TimeLockedPiggyBank
```

## 배포 확인

### Etherscan에서 확인
- Sepolia: https://sepolia.etherscan.io/address/YOUR_CONTRACT_ADDRESS
- Base Sepolia: https://sepolia.basescan.org/address/YOUR_CONTRACT_ADDRESS

### Foundry로 확인

```bash
# 배포된 컨트랙트 코드 확인
cast code CONTRACT_ADDRESS --rpc-url sepolia

# 컨트랙트 함수 호출 테스트
cast call CONTRACT_ADDRESS "balance(address)" YOUR_WALLET_ADDRESS --rpc-url sepolia
```

## 문제 해결

### "insufficient funds" 에러
- 지갑에 충분한 testnet ETH가 있는지 확인
- Faucet에서 ETH 받기

### "nonce too high" 에러
```bash
# Nonce 재설정
cast nonce YOUR_ADDRESS --rpc-url sepolia
```

### 검증 실패
- API key가 올바른지 확인
- 컨트랙트가 완전히 배포된 후 검증 시도
- 수동 검증 명령어 사용
