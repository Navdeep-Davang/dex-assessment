import express, { Request, Response, NextFunction } from 'express';
import { JsonRpcProvider, Contract, formatUnits, Network } from 'ethers';

const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());

// List of high-quality public Ethereum RPC Nodes (ordered by reliability/speed)
const PUBLIC_RPC_URLS = [
  'https://eth.llamarpc.com',
  'https://ethereum-rpc.publicnode.com',
  'https://rpc.ankr.com/eth',
  'https://1rpc.io/eth',
  'https://cloudflare-eth.com'
];

// Fallback to the first one as default
const ETHEREUM_RPC_URL = PUBLIC_RPC_URLS[0];

// Famous Smart Contract Address: Tether USD (USDT) on Ethereum Mainnet
const DEFAULT_CONTRACT_ADDRESS = '0xdAC17F958D2ee523a2206206994597C13D831ec7';

// Standard Human-Readable ERC-20 ABI functions
const ERC20_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)'
];

// Simple request logger
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

/**
 * GET /dexApitest
 * Queries standard information from an ERC-20 smart contract on-chain
 * and prints results clearly to the server console.
 * 
 * Supports custom query parameters:
 * ?contract=0x... (override contract address)
 * ?rpc=https://... (override RPC node)
 */
app.get('/dexApitest', async (req: Request, res: Response) => {
  const contractAddress = (req.query.contract as string) || DEFAULT_CONTRACT_ADDRESS;
  const userRpcUrl = req.query.rpc as string;

  // Compile the list of RPCs to try. If user specified one, try that first, then fall back to high-quality public ones.
  const rpcsToTry = userRpcUrl ? [userRpcUrl, ...PUBLIC_RPC_URLS] : PUBLIC_RPC_URLS;

  console.log('\n--- DEX SMART CONTRACT INTEGRATION INITIATED ---');
  console.log(`Target Smart Contract: ${contractAddress}`);

  let name = '';
  let symbol = '';
  let decimals = 0;
  let totalSupplyRaw = BigInt(0);
  let successfulRpc = '';
  let lastError: any = null;

  for (const rpcUrl of rpcsToTry) {
    try {
      console.log(`Connecting to JSON-RPC Node: ${rpcUrl}`);

      // Initialize Ethers JsonRpcProvider with a static network (Mainnet - Chain ID 1).
      // This prevents the automatic and often problematic 'eth_chainId' call on startup,
      // resolving the 'JsonRpcProvider failed to detect network' error completely.
      const network = Network.from(1);
      const provider = new JsonRpcProvider(rpcUrl, network, { staticNetwork: network });

      // Initialize Contract Instance
      const contract = new Contract(contractAddress, ERC20_ABI, provider);

      console.log('Querying smart contract on-chain variables...');

      // Query contract variables concurrently
      const [tokenName, tokenSymbol, tokenDecimals, totalSupply] = await Promise.all([
        contract.name(),
        contract.symbol(),
        contract.decimals(),
        contract.totalSupply()
      ]);

      name = tokenName;
      symbol = tokenSymbol;
      decimals = Number(tokenDecimals);
      totalSupplyRaw = totalSupply;
      successfulRpc = rpcUrl;
      break; // Successfully queried, exit the loop!
    } catch (err: any) {
      console.warn(`[WARNING] Failed to query using RPC ${rpcUrl}: ${err.message || err}`);
      lastError = err;
    }
  }

  // If no RPC succeeded
  if (!successfulRpc) {
    console.error('================================================================');
    console.error('  ❌ ERROR: All attempted RPC nodes failed to retrieve details');
    console.error('================================================================');
    console.error(`  Last Reason: ${lastError?.message || lastError}`);
    console.error('================================================================\n');

    res.status(500).json({
      success: false,
      error: 'Smart Contract on-chain query failed',
      details: lastError?.message || lastError,
      attemptedRpcs: rpcsToTry
    });
    return;
  }

  // Format the raw large integer total supply based on the token decimals
  const totalSupplyFormatted = formatUnits(totalSupplyRaw, decimals);

  // Display the output beautifully formatted on the console (as requested by the test specification)
  console.log('================================================================');
  console.log('       🎯 SMART CONTRACT QUERY RESULTS (CONSOLE OUTPUT)        ');
  console.log('================================================================');
  console.log(`  Token Name:   ${name}`);
  console.log(`  Token Symbol: ${symbol}`);
  console.log(`  Decimals:     ${decimals} places`);
  console.log(`  Total Supply: ${Number(totalSupplyFormatted).toLocaleString()} ${symbol}`);
  console.log(`  Raw Supply:   ${totalSupplyRaw.toString()} wei-units`);
  console.log(`  Successful RPC: ${successfulRpc}`);
  console.log('================================================================');
  console.log('  [SUCCESS] On-chain queries completed successfully.\n');

  // Return response to the client
  res.status(200).json({
    success: true,
    provider: successfulRpc,
    contractAddress,
    queryTimestamp: new Date().toISOString(),
    data: {
      name,
      symbol,
      decimals,
      totalSupplyRaw: totalSupplyRaw.toString(),
      totalSupplyFormatted
    }
  });
});

// Root catch-all index explanation
app.use((req: Request, res: Response) => {
  res.status(200).json({
    message: 'Welcome to the Dex Smart Contract Integration API.',
    endpoint: `GET /dexApitest`,
    usage: 'Query standard contract data dynamically.',
    example_run: `http://localhost:${PORT}/dexApitest`
  });
});

app.listen(PORT, () => {
  console.log('===================================================');
  console.log(`  Smart Contract API Server running on port ${PORT}`);
  console.log(`  Endpoint available at: http://localhost:${PORT}/dexApitest`);
  console.log('===================================================');
});
