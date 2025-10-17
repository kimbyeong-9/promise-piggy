# Promise Piggy Deployment Guide

## Current Status

The application is now ready for deployment, but requires the following steps:

### ✅ Fixed Issues
1. EventTable now queries only the last 9,000 blocks (avoiding RPC free tier limitations)
2. Currency inputs changed from ETH to KRW with automatic conversion
3. All components and pages are working correctly

### ⚠️ Required: Deploy Smart Contract

The `.env.local` currently has a **dummy contract address**. To make the app functional:

## Step 1: Get Sepolia Test ETH

1. Visit a Sepolia faucet:
   - [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)
   - [Infura Sepolia Faucet](https://www.infura.io/faucet/sepolia)
   - [Chainlink Sepolia Faucet](https://faucets.chain.link/sepolia)

2. Connect your MetaMask wallet and request test ETH

## Step 2: Set Up RPC URL

1. Get a free RPC URL from [Alchemy](https://www.alchemy.com/) or [Infura](https://www.infura.io/)
2. Create an account and get your Sepolia RPC URL

## Step 3: Deploy Contract

From the `contracts` directory, run:

```bash
cd contracts

# Deploy to Sepolia (replace with your RPC URL)
forge script script/TimeLockedPiggyBank.s.sol:TimeLockedPiggyBankScript \
  --rpc-url YOUR_SEPOLIA_RPC_URL \
  --private-key YOUR_PRIVATE_KEY \
  --broadcast

# Verify on Etherscan (replace with your API key)
forge verify-contract \
  DEPLOYED_CONTRACT_ADDRESS \
  src/TimeLockedPiggyBank.sol:TimeLockedPiggyBank \
  --chain-id 11155111 \
  --etherscan-api-key YOUR_ETHERSCAN_API_KEY
```

**IMPORTANT**: Never commit your private key to git!

## Step 4: Update Environment Variables

After deployment, update `frontend/.env.local`:

```env
VITE_CONTRACT_ADDRESS=YOUR_DEPLOYED_CONTRACT_ADDRESS
VITE_WALLETCONNECT_PROJECT_ID=YOUR_PROJECT_ID
```

Get WalletConnect Project ID from: https://cloud.walletconnect.com/

## Step 5: Test the Application

1. Restart the dev server:
   ```bash
   npm run dev
   ```

2. Connect your wallet on http://localhost:5174
3. Try depositing a small amount (e.g., ₩100,000 = 0.025 ETH)
4. Verify the transaction on Sepolia Etherscan
5. Check that the balance updates correctly

## Alternative: Use Local Network for Testing

If you want to test without deploying to Sepolia:

1. Start a local Anvil node:
   ```bash
   cd contracts
   anvil
   ```

2. Deploy to local network:
   ```bash
   forge script script/TimeLockedPiggyBank.s.sol:TimeLockedPiggyBankScript \
     --rpc-url http://127.0.0.1:8545 \
     --private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80 \
     --broadcast
   ```

3. Update `frontend/.env.local` with the deployed address
4. Add local network to MetaMask:
   - Network Name: Localhost 8545
   - RPC URL: http://127.0.0.1:8545
   - Chain ID: 31337
   - Currency Symbol: ETH

## Production Deployment

### Frontend (Vercel)

1. Push your code to GitHub
2. Visit [Vercel](https://vercel.com)
3. Import your repository
4. Set build settings:
   - Framework Preset: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add environment variables in Vercel dashboard
6. Deploy!

### Contract (Mainnet)

**⚠️ WARNING**: Only deploy to mainnet after thorough testing and auditing!

1. Get real ETH on Ethereum mainnet
2. Deploy using the same forge script with mainnet RPC
3. Update frontend environment variables
4. Consider getting a professional smart contract audit

## Troubleshooting

### "Transaction failed" error
- Ensure you have enough test ETH for gas fees
- Check that the contract address is correct
- Verify you're on the Sepolia network

### "Contract not found" error
- Wait a few seconds after deployment for the contract to be indexed
- Verify the contract address in `.env.local` is correct

### MetaMask shows wrong network
- Switch to Sepolia network in MetaMask
- Refresh the page after switching networks

## Testing Checklist

- [ ] Deploy contract to Sepolia
- [ ] Update `.env.local` with real contract address
- [ ] Connect wallet successfully
- [ ] Deposit ₩100,000 (about 0.025 ETH)
- [ ] Verify balance shows correctly in KRW and ETH
- [ ] Wait for lock period to expire (or use short lock for testing)
- [ ] Withdraw partial amount
- [ ] Check transaction history displays correctly
- [ ] Verify all transactions on Sepolia Etherscan
