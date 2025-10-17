/**
 * 환율 변환 유틸리티
 * ETH를 KRW(원화)로 변환
 */

// ETH/KRW 환율 (실시간으로 업데이트하려면 API 사용 가능)
// 현재는 고정값 사용 (약 400만원/ETH 기준)
const ETH_TO_KRW_RATE = 4000000;

/**
 * ETH를 원화로 변환
 * @param {string | number} ethAmount - ETH 금액
 * @returns {number} 원화 금액
 */
export function ethToKrw(ethAmount) {
  if (!ethAmount || ethAmount === '0') return 0;
  const eth = typeof ethAmount === 'string' ? parseFloat(ethAmount) : ethAmount;
  return eth * ETH_TO_KRW_RATE;
}

/**
 * 원화를 천 단위 구분 기호로 포맷팅
 * @param {number} amount - 원화 금액
 * @returns {string} 포맷된 문자열 (예: "1,234,567원")
 */
export function formatKrw(amount) {
  if (!amount || amount === 0) return '0원';
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
  }).format(Math.floor(amount));
}

/**
 * ETH를 원화로 변환하고 포맷팅
 * @param {string | number} ethAmount - ETH 금액
 * @returns {string} 포맷된 원화 (예: "₩4,000,000")
 */
export function ethToKrwFormatted(ethAmount) {
  const krw = ethToKrw(ethAmount);
  return formatKrw(krw);
}

/**
 * ETH 금액을 ETH + KRW 형태로 표시
 * @param {string | number} ethAmount - ETH 금액
 * @returns {object} { eth: string, krw: string }
 */
export function formatDualCurrency(ethAmount) {
  const eth = typeof ethAmount === 'string' ? ethAmount : ethAmount.toString();
  const krw = ethToKrwFormatted(ethAmount);

  return {
    eth: `${parseFloat(eth).toFixed(4)} ETH`,
    krw: krw,
  };
}

/**
 * 현재 ETH/KRW 환율 반환
 * @returns {number} 환율
 */
export function getEthKrwRate() {
  return ETH_TO_KRW_RATE;
}

/**
 * 원화를 ETH로 변환
 * @param {string | number} krwAmount - 원화 금액
 * @returns {string} ETH 금액 (문자열)
 */
export function krwToEth(krwAmount) {
  if (!krwAmount || krwAmount === '0' || krwAmount === 0) return '0';
  const krw = typeof krwAmount === 'string' ? parseFloat(krwAmount) : krwAmount;
  const eth = krw / ETH_TO_KRW_RATE;
  return eth.toString();
}

/**
 * 원화 포맷 제거 (숫자만 추출)
 * @param {string} formattedKrw - 포맷된 원화 (예: "₩1,000,000")
 * @returns {number} 숫자만 추출한 원화
 */
export function parseKrw(formattedKrw) {
  if (!formattedKrw) return 0;
  // ₩, 쉼표, 공백 제거
  const cleaned = formattedKrw.replace(/[₩,\s]/g, '');
  return parseFloat(cleaned) || 0;
}

/**
 * 환율 업데이트 (실시간 API 연동 시 사용)
 * @param {number} newRate - 새로운 환율
 */
export function updateEthKrwRate(newRate) {
  // 향후 실시간 API 연동 시 구현
  console.log('환율 업데이트:', newRate);
}
