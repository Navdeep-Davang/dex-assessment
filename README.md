# Developer Assessment Suite

Welcome to the Developer Assessment Suite. This repository contains four distinct testing environments designed to evaluate capabilities across **Frontend, Backend, Web3, and Blockchain Development**.

All projects have been optimized, configured, and tested to ensure they run flawlessly with the modern package manager **pnpm**.

---

## 🛠️ Prerequisites & Installation

Before getting started, make sure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/) (v18.x or v20.x recommended)
*   [pnpm](https://pnpm.io/installation) (v8.x or v9.x recommended)
*   [MetaMask Browser Extension](https://metamask.io/) (required for testing the Web3 application)

### Initial Setup
To set up all the dependencies for all the projects, clone the repository, navigate to the root directory, and run:

```bash
pnpm install
```

*(Alternatively, you can navigate directly into each individual app's directory to run installation separately):*

```bash
# Frontend
cd frontend/testing/src/dev && pnpm install

# Backend
cd backend/testing/src/dev && pnpm install

# Web3
cd web3/testing/src/dev && pnpm install

# Blockchain
cd blockchain/testing/src/dev && pnpm install
```

---

## 🚀 How to Run and Test Each Application

You can easily run and query all four applications without having to change directories, by using `pnpm --dir` commands directly from the workspace root.

---

### 1. Frontend Developer Test (`/frontend/testing/src/dev`)
A beautiful, highly-responsive, and modern single-product landing page built using **React**, **Vite**, and **Tailwind CSS**.

*   **Run Development Server:**
    ```bash
    pnpm --dir frontend/testing/src/dev dev
    ```
*   **Production Build & TypeScript compilation check:**
    ```bash
    pnpm --dir frontend/testing/src/dev build
    ```
*   **How to Verify / Test:**
    1. Run the dev server.
    2. Open the URL displayed in the console (default is `http://localhost:3000`).
    3. Resize the window to verify Tailwind's responsive grid system (mobile, tablet, and desktop views).

---

### 2. Backend Developer Test (`/backend/testing/src/dev`)
A robust in-memory RESTful CRUD API managing a "Notes" store, built with **Express**, **TypeScript**, and **ts-node**.

*   **Run Development Server (with nodemon auto-restart):**
    ```bash
    pnpm --dir backend/testing/src/dev dev
    ```
*   **How to Verify / Test:**
    The server starts on port `3001` (endpoint: `http://localhost:3001/notes`). You can test it by opening a secondary terminal and running standard HTTP requests:
    
    *   **GET (Fetch all notes):**
        *   *Windows PowerShell:*
            ```powershell
            Invoke-RestMethod -Uri "http://localhost:3001/notes" -Method Get
            ```
        *   *macOS/Linux Bash (cURL):*
            ```bash
            curl http://localhost:3001/notes
            ```
    *   **POST (Create a new note):**
        *   *Windows PowerShell:*
            ```powershell
            Invoke-RestMethod -Uri "http://localhost:3001/notes" -Method Post -Body '{"title": "My Note", "content": "This is a TypeScript-backed Express note!"}' -ContentType "application/json"
            ```
        *   *macOS/Linux Bash (cURL):*
            ```bash
            curl -X POST -H "Content-Type: application/json" -d '{"title": "My Note", "content": "This is a TypeScript-backed Express note!"}' http://localhost:3001/notes
            ```

---

### 3. Web3 Developer Test (`/web3/testing/src/dev`)
A beautiful React DApp built with **Vite** and **Tailwind CSS** that integrates MetaMask wallet connectivity, fetches balance in real-time, monitors chain/account updates, and enables a true secure logout session revocation.

*   **Run Development Server:**
    ```bash
    pnpm --dir web3/testing/src/dev dev
    ```
*   **Production Build & TypeScript compilation check:**
    ```bash
    pnpm --dir web3/testing/src/dev build
    ```
*   **How to Verify / Test:**
    1. Run the dev server and open **`http://localhost:3002`** in your browser.
    2. Ensure the **MetaMask extension** is active in your browser.
    3. Click **Connect Wallet** — MetaMask will instantly trigger a popup asking you to link an account.
    4. Once connected, your public key, active network name, and actual ETH balance will update on the dashboard.
    5. Switch accounts or networks inside MetaMask and watch the logs update in real-time inside the **Live RPC Terminal** on screen!
    6. Click **Disconnect** — the app will programmatically request MetaMask to revoke the site connection (`wallet_revokePermissions`), fully cleaning up the session. Click "Connect Wallet" again to test the complete flow from scratch.

---

### 4. Blockchain Developer Test (`/blockchain/testing/src/dev`)
A high-performance Express API built with **TypeScript** and **Ethers v6** that queries live, on-chain smart contract details (USDT contract on Ethereum Mainnet) and outputs data to the client and server logs.

*   **Run Development Server (with nodemon auto-restart):**
    ```bash
    pnpm --dir blockchain/testing/src/dev dev
    ```
*   **On-Chain Resilience & Optimization:**
    We configured this backend with a **static network chain override** to bypass Ethers v6's automatic startup network checks, ensuring lightning-fast boot times. It also features a **multi-RPC public fallback network** (LlamaNodes, PublicNode, Ankr, 1RPC, Cloudflare) to ensure that if one public provider is congested or blocked, the query transparently succeeds on an alternate node.
*   **How to Verify / Test:**
    Query the API endpoint through your web browser or command-line terminal:
    *   **GET API Query:**
        *   *Windows PowerShell:*
            ```powershell
            Invoke-RestMethod -Uri "http://localhost:3003/dexApitest" -Method Get
            ```
        *   *macOS/Linux Bash (cURL):*
            ```bash
            curl http://localhost:3003/dexApitest
            ```
    *   **Browser Link:** [http://localhost:3003/dexApitest](http://localhost:3003/dexApitest)
    
    *   **What to check:** 
        Check your server's console logs where the smart contract variables will print as a formatted dashboard:
        ```text
        ================================================================
               🎯 SMART CONTRACT QUERY RESULTS (CONSOLE OUTPUT)        
        ================================================================
          Token Name:   Tether USD
          Token Symbol: USDT
          Decimals:     6 places
          Total Supply: 97,071,875,962.55 USDT
          Successful RPC: https://ethereum-rpc.publicnode.com
        ================================================================
        ```

---

## 🛠️ Standard Scripts (Direct Navigation)

If you prefer to navigate directly into each directory to run commands:

```bash
# Navigate to Frontend
cd frontend/testing/src/dev
pnpm dev

# Navigate to Backend
cd backend/testing/src/dev
pnpm dev

# Navigate to Web3
cd web3/testing/src/dev
pnpm dev

# Navigate to Blockchain
cd blockchain/testing/src/dev
pnpm dev
```

Happy Testing! 🚀
