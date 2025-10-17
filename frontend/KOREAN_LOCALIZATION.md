# 한국 사용자를 위한 원화(KRW) 표시 기능

## 🇰🇷 개요

Promise Piggy는 한국 사용자를 위해 모든 ETH 금액을 **원화(KRW)**로도 함께 표시합니다.

## 💰 표시 형식

### 주요 잔액 표시
```
₩4,000,000  (큰 글씨, 메인)
0.1234 ETH  (작은 글씨, 보조)
```

### 입금/출금 폼
입력하는 ETH 금액을 실시간으로 원화로 변환하여 미리보기 제공:
```
ETH 입력: 0.5
→ 약 ₩2,000,000 (자동 표시)
```

### 거래 내역 테이블
모든 거래 내역을 원화 우선으로 표시:
```
₩4,000,000
0.1000 ETH
```

## 🔧 환율 설정

### 현재 환율
기본 환율: **1 ETH = ₩4,000,000**

### 환율 변경 방법

환율을 변경하려면 다음 파일을 수정하세요:

```javascript
// frontend/src/utils/currency.js

// 이 값을 원하는 환율로 변경
const ETH_TO_KRW_RATE = 4000000;
```

### 실시간 환율 API 연동 (향후 개선)

현재는 고정 환율을 사용하지만, 실시간 API를 연동하려면:

#### 1. CoinGecko API 사용 예시
```javascript
// frontend/src/utils/currency.js

let ETH_TO_KRW_RATE = 4000000;

export async function fetchEthKrwRate() {
  try {
    const response = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=krw'
    );
    const data = await response.json();
    ETH_TO_KRW_RATE = data.ethereum.krw;
    return ETH_TO_KRW_RATE;
  } catch (error) {
    console.error('환율 조회 실패:', error);
    return ETH_TO_KRW_RATE; // 기본값 반환
  }
}
```

#### 2. App.jsx에서 초기 로드 시 환율 가져오기
```javascript
import { fetchEthKrwRate } from './utils/currency';

function App() {
  useEffect(() => {
    fetchEthKrwRate(); // 앱 시작 시 환율 업데이트
  }, []);

  // ...
}
```

## 📊 적용된 컴포넌트

### 1. Piggy.jsx (메인 페이지)
- ✅ 저금통 잔액 (큰 글씨 원화, 작은 글씨 ETH)
- ✅ 입금 금액 입력 (실시간 원화 변환)
- ✅ 출금 금액 입력 (실시간 원화 변환)

### 2. EventTable.jsx (거래 내역)
- ✅ 모든 입출금 금액 (원화 + ETH 병기)
- ✅ 한국어 레이블 ("입금", "출금", "거래 내역")

## 🎨 디자인 가이드

### 글씨 크기 및 색상

**메인 금액 (원화)**
- 크기: `1.25rem` (20px)
- 굵기: `700` (Bold)
- 색상: `#1f2937` (진한 회색)

**보조 금액 (ETH)**
- 크기: `0.875rem` (14px)
- 굵기: `500` (Medium)
- 색상: `#6b7280` (연한 회색)

### 레이아웃
```
┌─────────────────────────┐
│ ₩4,000,000             │ ← 메인
│ 0.1234 ETH             │ ← 보조
└─────────────────────────┘
```

## 🔄 업데이트 내역

### v1.0.0 (2025-10-17)
- ✅ 원화(KRW) 표시 기능 추가
- ✅ 입금/출금 폼 실시간 환율 변환
- ✅ 거래 내역 테이블 원화 표시
- ✅ 한국어 UI 번역 완료

## 💡 사용자 가이드

### Q1. 환율이 실제와 다른 것 같아요
A: 현재는 고정 환율(₩4,000,000/ETH)을 사용합니다. 정확한 환율은 거래소를 참고해주세요.

### Q2. 환율을 실시간으로 업데이트할 수 있나요?
A: 네, 위의 "실시간 환율 API 연동" 섹션을 참고하여 CoinGecko 등의 API를 연동할 수 있습니다.

### Q3. 원화만 표시하고 ETH는 숨길 수 있나요?
A: `currency.js`와 각 컴포넌트의 `SecondaryValue` 부분을 수정하면 가능합니다.

## 🛠 개발자 노트

### 유틸리티 함수

```javascript
// 1. ETH → 원화 변환
ethToKrw(0.5) // 결과: 2000000

// 2. 원화 포맷팅
formatKrw(2000000) // 결과: "₩2,000,000"

// 3. ETH → 포맷된 원화
ethToKrwFormatted(0.5) // 결과: "₩2,000,000"

// 4. 현재 환율 조회
getEthKrwRate() // 결과: 4000000
```

### 새 컴포넌트에서 사용하기

```javascript
import { ethToKrwFormatted } from '../utils/currency';

function MyComponent() {
  const ethAmount = '0.5';

  return (
    <div>
      <div>{ethToKrwFormatted(ethAmount)}</div>
      <div>{ethAmount} ETH</div>
    </div>
  );
}
```

## 📚 참고 자료

- [Intl.NumberFormat (MDN)](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
- [CoinGecko API](https://www.coingecko.com/ko/api)
- [Binance API](https://binance-docs.github.io/apidocs/)
