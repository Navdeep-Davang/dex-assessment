import { useState, useEffect, useCallback } from 'react';
import { 
  Wallet, 
  AlertCircle, 
  CheckCircle2, 
  RefreshCw, 
  Copy, 
  ExternalLink, 
  Terminal, 
  Layers, 
  Activity, 
  Network,
  LogOut
} from 'lucide-react';

// Map of common chain IDs to friendly network names
const NETWORK_MAP: { [key: string]: string } = {
  '0x1': 'Ethereum Mainnet',
  '0x3': 'Ropsten Testnet',
  '0x4': 'Rinkeby Testnet',
  '0x5': 'Goerli Testnet',
  '0x2a': 'Kovan Testnet',
  '0xaa36a7': 'Sepolia Testnet',
  '0xaa36a8': 'Holesky Testnet',
  '0x89': 'Polygon Mainnet',
  '0x13881': 'Mumbai Testnet',
  '0xa4b1': 'Arbitrum One',
  '0xa': 'Optimism Mainnet',
  '0x38': 'BNB Smart Chain',
};

// Helper to safely retrieve the MetaMask-specific provider in multi-wallet environments
const getMetaMaskProvider = (): any => {
  if (typeof window === 'undefined') return null;
  const ethereum = (window as any).ethereum;
  if (!ethereum) return null;

  // If there are multiple providers, find the MetaMask one
  if (ethereum.providers && Array.isArray(ethereum.providers)) {
    return ethereum.providers.find((p: any) => p.isMetaMask) || ethereum;
  }

  // Fallback to direct check
  if (ethereum.isMetaMask) {
    return ethereum;
  }

  return ethereum;
};

interface EventLog {
  timestamp: string;
  type: 'info' | 'success' | 'warn' | 'event';
  message: string;
}

export default function App() {
  const [hasMetaMask, setHasMetaMask] = useState<boolean | null>(null);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [account, setAccount] = useState<string>('');
  const [chainId, setChainId] = useState<string>('');
  const [networkName, setNetworkName] = useState<string>('Unknown Network');
  const [balance, setBalance] = useState<string>('0');
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const [logs, setLogs] = useState<EventLog[]>([]);
  const [userHasDisconnected, setUserHasDisconnected] = useState<boolean>(false);

  // Add standard event log to live terminal widget
  const addLog = useCallback((type: 'info' | 'success' | 'warn' | 'event', message: string) => {
    const newLog: EventLog = {
      timestamp: new Date().toLocaleTimeString(),
      type,
      message
    };
    setLogs(prev => [newLog, ...prev].slice(0, 15)); // Keep last 15 logs
  }, []);

  // Check if MetaMask is installed
  useEffect(() => {
    const ethereum = getMetaMaskProvider();
    if (ethereum) {
      setHasMetaMask(true);
      addLog('info', 'MetaMask provider detected successfully.');
    } else {
      setHasMetaMask(false);
      addLog('warn', 'MetaMask provider NOT detected. Prompting user installation.');
    }
  }, [addLog]);

  // Fetch eth balance in ETH (hex to string decimal)
  const fetchBalance = useCallback(async (address: string) => {
    const ethereum = getMetaMaskProvider();
    if (!ethereum) return;
    try {
      const hexBalance = await ethereum.request({
        method: 'eth_getBalance',
        params: [address, 'latest'],
      });
      // Convert wei hex to ether decimal string representation
      const wei = BigInt(hexBalance);
      const eth = Number(wei) / 1e18;
      setBalance(eth.toFixed(5));
      addLog('info', `Fetched updated wallet balance: ${eth.toFixed(5)} ETH`);
    } catch (err: any) {
      console.error('Error fetching balance:', err);
      addLog('warn', `Failed to fetch balance: ${err.message || err}`);
    }
  }, [addLog]);

  // Retrieve chain name
  const updateNetwork = useCallback((hexChainId: string) => {
    setChainId(hexChainId);
    const friendlyName = NETWORK_MAP[hexChainId] || `Unknown Network (${hexChainId})`;
    setNetworkName(friendlyName);
    addLog('event', `Network/Chain changed: ID = ${hexChainId} (${friendlyName})`);
  }, [addLog]);

  // Main connect wallet function
  const connectWallet = async () => {
    const ethereum = getMetaMaskProvider();
    if (!ethereum) {
      addLog('warn', 'Connection attempted but MetaMask is not installed.');
      window.open('https://metamask.io/download/', '_blank');
      return;
    }

    setIsConnecting(true);
    setUserHasDisconnected(false); // Reset manual disconnect state when manually connecting!
    addLog('info', 'Requesting MetaMask account access via eth_requestAccounts...');
    try {
      const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
      if (accounts && accounts.length > 0) {
        const connectedAccount = accounts[0];
        setAccount(connectedAccount);
        setIsConnected(true);
        addLog('success', `Wallet connected successfully! Address: ${connectedAccount}`);

        // Fetch current network details
        const hexChainId = await ethereum.request({ method: 'eth_chainId' });
        updateNetwork(hexChainId);

        // Fetch wallet balance
        await fetchBalance(connectedAccount);
      }
    } catch (err: any) {
      console.error('Connection error:', err);
      // User rejected request
      if (err.code === 4001) {
        addLog('warn', 'Connection rejected: User cancelled approval in MetaMask.');
      } else {
        addLog('warn', `Connection failed: ${err.message || err}`);
      }
    } finally {
      setIsConnecting(false);
    }
  };

  // Setup MetaMask event listeners
  useEffect(() => {
    const ethereum = getMetaMaskProvider();
    if (!ethereum) return;

    // Listener for account changes
    const handleAccountsChanged = (accounts: string[]) => {
      addLog('event', `Account changed event fired.`);
      if (accounts.length === 0) {
        // User disconnected wallet inside Metamask
        setIsConnected(false);
        setAccount('');
        setChainId('');
        setBalance('0');
        setNetworkName('Unknown Network');
        addLog('warn', 'Wallet disconnected by user.');
      } else {
        const newAccount = accounts[0];
        setAccount(newAccount);
        setIsConnected(true);
        setUserHasDisconnected(false); // Reset manual block when wallet extension forces an account update
        addLog('success', `Wallet account changed to: ${newAccount}`);
        fetchBalance(newAccount);
      }
    };

    // Listener for chain/network changes
    const handleChainChanged = (hexChainId: string) => {
      updateNetwork(hexChainId);
      if (account) {
        fetchBalance(account);
      }
    };

    ethereum.on('accountsChanged', handleAccountsChanged);
    ethereum.on('chainChanged', handleChainChanged);

    // Initial check if already connected
    if (!userHasDisconnected) {
      ethereum.request({ method: 'eth_accounts' })
        .then((accounts: string[]) => {
          if (accounts && accounts.length > 0 && !userHasDisconnected) {
            const connectedAccount = accounts[0];
            setAccount(connectedAccount);
            setIsConnected(true);
            addLog('info', `Active session restored for: ${connectedAccount}`);
            
            ethereum.request({ method: 'eth_chainId' })
              .then((hexChainId: string) => {
                updateNetwork(hexChainId);
                fetchBalance(connectedAccount);
              });
          } else {
            // Explicitly clean up states if initial check has no accounts
            setIsConnected(false);
            setAccount('');
            setChainId('');
            setBalance('0');
            setNetworkName('Unknown Network');
          }
        })
        .catch((err: any) => {
          console.error('Error checking accounts:', err);
        });
    }

    // Cleanup listeners
    return () => {
      if (ethereum.removeListener) {
        ethereum.removeListener('accountsChanged', handleAccountsChanged);
        ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [account, fetchBalance, updateNetwork, addLog, userHasDisconnected]);

  // Quick helper to copy address to clipboard
  const copyAddress = () => {
    navigator.clipboard.writeText(account);
    addLog('success', 'Wallet address copied to clipboard!');
  };

  // Safe manual disconnect/logout function
  const disconnectWallet = async () => {
    const ethereum = getMetaMaskProvider();
    if (ethereum) {
      try {
        addLog('info', 'Requesting MetaMask to revoke permission via wallet_revokePermissions...');
        await ethereum.request({
          method: 'wallet_revokePermissions',
          params: [
            {
              eth_accounts: {},
            },
          ],
        });
        addLog('success', 'MetaMask connection successfully revoked!');
      } catch (err: any) {
        console.warn('Failed to revoke MetaMask permissions:', err);
        addLog('warn', `MetaMask revocation: ${err.message || err}. Clearing local session.`);
      }
    }

    setUserHasDisconnected(true); // Persist manual logout intent
    setIsConnected(false);
    setAccount('');
    setChainId('');
    setBalance('0');
    setNetworkName('Unknown Network');
    addLog('warn', 'Session terminated. Wallet disconnected securely.');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-x-hidden selection:bg-orange-500 selection:text-white">
      
      {/* HEADER BAR */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Wallet className="h-5 w-5 text-white" />
            </div>
            <span className="font-extrabold text-base sm:text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-amber-300">
              Web3 DexConnect
            </span>
          </div>

          <div className="flex items-center gap-3">
            {isConnected ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-1.5 text-xs font-semibold">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-slate-300 hidden sm:inline">
                    {account.substring(0, 6)}...{account.substring(account.length - 4)}
                  </span>
                  <span className="font-mono text-slate-300 sm:hidden">
                    {account.substring(0, 4)}...
                  </span>
                </div>
                <button
                  onClick={disconnectWallet}
                  className="flex items-center gap-1.5 bg-slate-900 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-900/50 text-slate-400 hover:text-rose-400 text-xs font-bold px-3 py-1.5 rounded-xl transition-all"
                  title="Disconnect Wallet"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Disconnect</span>
                </button>
              </div>
            ) : (
              <span className="text-xs text-slate-500 flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-850">
                <AlertCircle className="h-3.5 w-3.5 text-orange-400" />
                <span>Wallet Offline</span>
              </span>
            )}
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 w-full flex-grow grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: INTERFACE (COL 7) */}
        <div className="md:col-span-7 space-y-6">
          <div className="bg-slate-900/60 border border-slate-900 rounded-2xl p-6 sm:p-8 backdrop-blur-sm relative">
            <div className="absolute top-0 right-0 h-28 w-28 rounded-full bg-orange-500/5 blur-[50px] pointer-events-none" />

            <h1 className="text-xl sm:text-2xl font-black tracking-tight mb-2 flex items-center gap-2">
              🦊 <span>MetaMask Integration</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
              Connect your Ethereum MetaMask wallet, verify accounts, query live node balances, and monitor RPC event logs.
            </p>

            {/* Check if MetaMask is detected */}
            {hasMetaMask === false ? (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl p-4 flex items-start gap-3 mb-6">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold">MetaMask Not Detected</h4>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1">
                    To test this application, please install the MetaMask browser extension. Click the button below to visit the official MetaMask site.
                  </p>
                  <a 
                    href="https://metamask.io/download/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 text-xs font-bold px-3 py-1.5 rounded-lg mt-3 border border-rose-500/30 transition-all"
                  >
                    <span>Install MetaMask</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ) : hasMetaMask === true ? (
              <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 flex items-center justify-between mb-6">
                <span className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                  <span>MetaMask Detected and Ready</span>
                </span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold">
                  v3 Provider
                </span>
              </div>
            ) : (
              <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 flex items-center justify-center gap-2 mb-6">
                <RefreshCw className="h-4 w-4 text-orange-400 animate-spin" />
                <span className="text-xs text-slate-400">Detecting web3 provider...</span>
              </div>
            )}

            {/* Connection UI Panel */}
            {!isConnected ? (
              <div className="text-center py-8 bg-slate-950/40 border border-slate-900 border-dashed rounded-2xl">
                <Wallet className="h-12 w-12 text-slate-600 mx-auto mb-3.5" />
                <p className="text-xs text-slate-400 max-w-xs mx-auto mb-5">
                  Securely link your web3 address to start querying the chain.
                </p>
                <button 
                  onClick={connectWallet}
                  disabled={isConnecting}
                  className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-500 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg shadow-orange-500/15 transition-all flex items-center gap-2 mx-auto"
                >
                  {isConnecting ? (
                    <>
                      <RefreshCw className="h-4.5 w-4.5 animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <>
                      <Wallet className="h-4.5 w-4.5" />
                      <span>Connect Wallet</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Connected Wallet Account */}
                <div className="bg-slate-950 border border-slate-850 rounded-xl p-4">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Your Connected Address</span>
                  <div className="flex items-center justify-between gap-2.5">
                    <span className="font-mono text-xs text-slate-300 break-all select-all">
                      {account}
                    </span>
                    <button 
                      onClick={copyAddress}
                      className="p-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 rounded-lg transition-colors shrink-0"
                      title="Copy Address"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Network & Balance Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 flex items-start gap-3">
                    <Network className="h-5 w-5 text-orange-400 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">Active Network</span>
                      <span className="text-xs sm:text-sm font-bold text-slate-200 mt-0.5 block">{networkName}</span>
                      <span className="text-[9px] font-mono text-slate-500 block">ID: {chainId}</span>
                    </div>
                  </div>

                  <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 flex items-start gap-3">
                    <Activity className="h-5 w-5 text-amber-500 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">ETH Balance</span>
                      <span className="text-xs sm:text-sm font-bold text-slate-200 mt-0.5 block">{balance} ETH</span>
                      <span className="text-[9px] font-mono text-slate-500 block">RPC Node: Connected</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => fetchBalance(account)}
                    className="w-full bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className="h-3.5 w-3.5 text-orange-400" />
                    <span>Refresh Balance</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: EVENT LOGS TERMINAL (COL 5) */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-slate-900/60 border border-slate-900 rounded-2xl p-5 sm:p-6 backdrop-blur-sm flex flex-col h-[400px] sm:h-[480px]">
            <div className="flex items-center justify-between border-b border-slate-950 pb-3 mb-4 shrink-0">
              <div className="flex items-center gap-1.5">
                <Terminal className="h-4.5 w-4.5 text-orange-400" />
                <h3 className="text-xs sm:text-sm font-extrabold text-slate-300">Live RPC Terminal</h3>
              </div>
              <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            </div>

            {/* Console Output Log */}
            <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 flex-grow overflow-y-auto font-mono text-[10px] leading-relaxed space-y-2.5 custom-scrollbar">
              {logs.length === 0 ? (
                <div className="text-slate-600 italic text-center pt-24">
                  No web3 activities logged yet.
                </div>
              ) : (
                logs.map((log, index) => (
                  <div key={index} className="border-b border-slate-950 pb-2 last:border-b-0">
                    <div className="flex items-center justify-between mb-0.5 text-slate-600">
                      <span>[{log.timestamp}]</span>
                      <span className={`text-[9px] uppercase font-bold ${
                        log.type === 'success' 
                        ? 'text-emerald-500' 
                        : log.type === 'warn' 
                        ? 'text-rose-500'
                        : log.type === 'event'
                        ? 'text-orange-400'
                        : 'text-sky-400'
                      }`}>{log.type}</span>
                    </div>
                    <p className={`break-all ${
                      log.type === 'success' 
                      ? 'text-emerald-400' 
                      : log.type === 'warn' 
                      ? 'text-rose-400/90'
                      : log.type === 'event'
                      ? 'text-orange-300'
                      : 'text-slate-300'
                    }`}>
                      {log.message}
                    </p>
                  </div>
                ))
              )}
            </div>

            <p className="text-[9px] text-slate-500 mt-3 text-center shrink-0">
              Switch networks or change accounts in your MetaMask extension. The listeners will catch events in real-time.
            </p>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950/40 py-6 shrink-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[10px] text-slate-500">
            © {new Date().getFullYear()} Web3 DexConnect. Built using standard React + TypeScript event configurations.
          </p>
          <div className="flex items-center gap-4 text-[10px] text-slate-500">
            <span className="flex items-center gap-1">
              <Layers className="h-3 w-3 text-orange-400" />
              <span>window.ethereum</span>
            </span>
            <span>•</span>
            <span>pnpm Workspace</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
