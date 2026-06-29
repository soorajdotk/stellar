# 🌌 StellarFlow — Space-Themed Stellar Testnet dApp

StellarFlow is a production-ready, space-themed decentralized application (dApp) built on the Stellar Testnet. Crafted for the Stellar Level 1 White Belt Challenge, StellarFlow provides an immersive glassmorphism experience for checking XLM balances, obtaining testnet XLM via Friendbot, and broadcasting secure transfers via the Freighter Wallet extension.

---

## 🚀 Live Demo & Submission Details
*   **Project Name**: StellarFlow
*   **Challenge Level**: Level 1 (White Belt)
*   **Target Network**: Stellar Testnet Only
*   **Tech Stack**: React, Vite, Tailwind CSS v4, `@stellar/stellar-sdk`, `@stellar/freighter-api`

---

## ✨ Features
1.  **Freighter Wallet Connection**: Secure, non-custodial login. Seamless connect and disconnect state tracking.
2.  **Testnet Only Safeguards**: Enforces operations on the Stellar Testnet, preventing accidental mainnet transactions.
3.  **Real-Time XLM Balance**: Dynamically queries the Horizon Testnet API to retrieve the current balance of native XLM.
4.  **Instant Payments**: Broadcasts native XLM payments to any valid Stellar public address.
5.  **Friendbot Faucet Portal**: Direct faucet integration that automatically triggers a Friendbot API call to fund new or low-balance wallets with 10,000 Testnet XLM.
6.  **Transaction Feedback Loop**: Displays interactive loading skeletons, real-time input format validation, and clear success/error notifications.
7.  **Local Ledger History**: Automatically stores recent transaction details (timestamp, recipient, amount, hash) in the browser's local storage.
8.  **Stellar Explorer Redirection**: Single-click access to verify transactions on the public `stellar.expert` Testnet block explorer.
9.  **Robust Error Boundaries**: Custom error recovery wrapper preventing complete UI crashes on network timeouts or wallet malfunctions.

---

## 🎨 Design & Aesthetics
StellarFlow diverges from standard template dashboards to offer a dark cosmic workspace:
*   **Glassmorphism Layouts**: Frosted glass panels with translucent borders (`backdrop-blur-xl`).
*   **Drifting Stars Constellation**: Canvas-based particle background drawing constellation lines between adjacent stars.
*   **Aurora Blends**: Layered glowing nebula gradients drifting slowly in the background.
*   **Responsive Flow**: Fully optimized for mobile screens, tablets, and desktop navigation systems.

---

## 🛠️ Installation & Local Setup

### Prerequisites
*   Node.js (v18 or higher recommended)
*   npm or yarn
*   [Freighter Wallet Extension](https://www.freighter.app/) installed in your browser.

### 1. Clone & Install Dependencies
Navigate to your workspace directory and run:
```bash
npm install
```

This installs:
*   `@stellar/stellar-sdk` — To interface with Stellar Horizon Testnet.
*   `@stellar/freighter-api` — To request wallet connections and sign transactions.
*   `vite-plugin-node-polyfills` — For browser support of node globals (`Buffer`/`process`).
*   `tailwindcss` & `@tailwindcss/vite` — High performance styling.
*   `lucide-react` — Space-themed micro-icons.

### 2. Launch Local Server
Start the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser.

### 3. Build for Production
To bundle the optimized assets for hosting:
```bash
npm run build
```

---

## 🦊 How to Setup Freighter for Stellar Testnet

To interact with StellarFlow, configure your Freighter wallet extension:

1.  **Install Freighter**: Get the extension from [freighter.app](https://www.freighter.app/).
2.  **Create/Import Wallet**: Follow the prompts to set up your password and secure keyphrase.
3.  **Toggle Network to Testnet**:
    *   Open the Freighter extension.
    *   Click on the gear icon (Settings) in the bottom right corner.
    *   Navigate to **Preferences** -> **Network**.
    *   Select **Testnet** from the dropdown menu (ensure the Horizon URL is `https://horizon-testnet.stellar.org`).
4.  **Confirm Experimental Mode** (If prompted): Verify that third-party dApp connections are allowed.

---

## 🛜 Verification & Testing Walkthrough

1.  **Wallet Connection**:
    *   Open StellarFlow. Click **Connect Freighter Wallet** on the hero screen.
    *   Approve the connection request popup in your Freighter extension.
2.  **Funding Account (Friendbot)**:
    *   If your connected wallet is new, the balance card will display `0.00 XLM`.
    *   Click **Fund Wallet (10,000 XLM)** in the Friendbot Faucet card.
    *   Wait a few seconds. The balance card will automatically refresh to show `10,000.00 XLM`.
3.  **Sending XLM**:
    *   In the **Payment Terminal**, input a valid Stellar recipient address (e.g., `GBRPYHIL2CI3FNQ4BXLFMNDLFJUIN2HGSNDNC734V2Z3R4JJM7676767` or another Testnet address you control).
    *   Input a valid amount (e.g., `50`).
    *   Click **Send XLM**. A Freighter signing request window will open.
    *   Confirm the transaction details in the wallet popup and click **Sign**.
    *   StellarFlow will submit the signature to the ledger. Once confirmed, you will see a success notification with the transaction hash.
4.  **Ledger History**:
    *   Scroll down to **Recent Transactions** to view your transfer.
    *   Click the **Explorer** link to view the immutable ledger logs on `stellar.expert`.
    *   Click the copy icon to duplicate the transaction hash.

---

## 🗂️ Project Screenshots

> [!NOTE]
> Add your submission screenshots below to complete the Level 1 review:

### 1. Wallet Connected State
*Placeholder for Freighter connection state showing sync headers.*
<!-- Add screenshot here e.g. ![Connected State](./docs/connected.png) -->

### 2. Balance Display
*Placeholder showing XLM balance and Friendbot buttons.*
<!-- Add screenshot here e.g. ![Balance Display](./docs/balance.png) -->

### 3. Successful Transaction
*Placeholder showing success toast notifications and copy buttons.*
<!-- Add screenshot here e.g. ![Success Transaction](./docs/success.png) -->

### 4. Transaction Result Screen (Local Ledger)
*Placeholder showing the transaction table containing recipient, amount, date, hash link.*
<!-- Add screenshot here e.g. ![Ledger History](./docs/ledger.png) -->

---

## ⚡ Deployment Instructions (One-Click Vercel)

StellarFlow is optimized for zero-config hosting on Vercel:

1.  Sign in to [Vercel](https://vercel.com).
2.  Click **Add New** -> **Project**.
3.  Select your GitHub repository containing the StellarFlow code.
4.  Ensure the configuration shows:
    *   **Framework Preset**: Vite
    *   **Build Command**: `npm run build`
    *   **Output Directory**: `dist`
5.  Click **Deploy**. Vercel will build and launch your space bridge immediately!
