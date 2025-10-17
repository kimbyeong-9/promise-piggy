import TimeLockedPiggyBankABI from '../abi/TimeLockedPiggyBank.json';

export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '0x0';

export const CONTRACT_ABI = TimeLockedPiggyBankABI.abi;

export const CONTRACT_CONFIG = {
  address: CONTRACT_ADDRESS,
  abi: CONTRACT_ABI,
};
