import { isConnected, requestAccess, signTransaction } from '@stellar/freighter-api';
import { Horizon, TransactionBuilder, Networks, Operation, Asset, BASE_FEE } from '@stellar/stellar-sdk';

const HORIZON_URL = 'https://horizon-testnet.stellar.org';
const server = new Horizon.Server(HORIZON_URL);

/**
 * Checks if the Freighter Wallet extension is installed in the user's browser.
 * @returns {Promise<boolean>}
 */
export async function checkFreighterInstalled() {
  try {
    const result = await isConnected();
    return !!(result && result.isConnected);
  } catch (e) {
    console.error('Freighter wallet checking error:', e);
    return false;
  }
}

/**
 * Connects to Freighter and retrieves the user's public address.
 * @returns {Promise<string>}
 */
export async function connectFreighter() {
  try {
    const isInstalled = await checkFreighterInstalled();
    if (!isInstalled) {
      throw new Error('Freighter wallet is not installed. Please install it to continue.');
    }

    const access = await requestAccess();
    if (access.error) {
      throw new Error(access.error || 'Permission denied by user.');
    }

    if (!access.address) {
      throw new Error('Could not retrieve address from Freighter.');
    }

    return access.address;
  } catch (e) {
    console.error('Freighter connection error:', e);
    throw e;
  }
}

/**
 * Validates whether a public key is a valid Stellar address format.
 * @param {string} address - Stellar public address
 * @returns {boolean}
 */
export function validateAddress(address) {
  if (!address || typeof address !== 'string') return false;
  // Stellar public keys always start with 'G', are all uppercase alphanumeric, and have length 56
  const regex = /^G[A-Z2-7]{55}$/;
  return regex.test(address.trim());
}

/**
 * Fetches the native XLM balance of a Stellar address on the Testnet.
 * @param {string} address - Stellar public address
 * @returns {Promise<string>} - XLM balance
 */
export async function fetchXlmBalance(address) {
  try {
    if (!validateAddress(address)) {
      throw new Error('Invalid Stellar public address.');
    }

    const account = await server.loadAccount(address.trim());
    const nativeBalance = account.balances.find((b) => b.asset_type === 'native');
    return nativeBalance ? nativeBalance.balance : '0.0000000';
  } catch (e) {
    // If the account has not been funded yet, Horizon returns 404
    if (e.response && e.response.status === 404) {
      return '0.0000000';
    }
    console.error(`Error loading account balance for ${address}:`, e);
    throw new Error('Could not connect to Stellar Testnet Horizon. Check your internet connection.');
  }
}

/**
 * Funds a Stellar Testnet address using Friendbot.
 * @param {string} address - Stellar public address to fund
 * @returns {Promise<boolean>}
 */
export async function fundWithFriendbot(address) {
  try {
    if (!validateAddress(address)) {
      throw new Error('Invalid Stellar public address.');
    }

    const url = `https://friendbot.stellar.org/?addr=${address.trim()}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.detail || 'Friendbot funding failed.');
    }

    return true;
  } catch (e) {
    console.error(`Friendbot funding error for ${address}:`, e);
    throw e;
  }
}

/**
 * Builds, requests signature from Freighter, and submits a payment transaction to the Stellar Testnet.
 * @param {string} senderAddress - Connected address
 * @param {string} recipientAddress - Recipient address
 * @param {string} amount - XLM amount
 * @returns {Promise<{success: boolean, hash: string, ledger: number}>}
 */
export async function sendXlm(senderAddress, recipientAddress, amount) {
  try {
    const sender = senderAddress.trim();
    const recipient = recipientAddress.trim();

    if (!validateAddress(sender)) throw new Error('Invalid sender address.');
    if (!validateAddress(recipient)) throw new Error('Invalid recipient address.');
    
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      throw new Error('Amount must be a positive number.');
    }

    // Load the sender's account details to get the current sequence number
    let account;
    try {
      account = await server.loadAccount(sender);
    } catch (e) {
      if (e.response && e.response.status === 404) {
        throw new Error('Sender account is not funded on the Testnet. Please fund it first using the faucet.');
      }
      throw e;
    }

    // Build the transaction with payment operation
    const transaction = new TransactionBuilder(account, {
      fee: BASE_FEE || '100',
      networkPassphrase: Networks.TESTNET,
    })
      .addOperation(
        Operation.payment({
          destination: recipient,
          asset: Asset.native(),
          amount: amount.toString(),
        })
      )
      .setTimeout(120) // Transaction valid for 2 minutes
      .build();

    const xdr = transaction.toXDR();

    // Request the Freighter wallet to sign the transaction
    const { signedTxXdr, error } = await signTransaction(xdr, {
      network: 'TESTNET',
      address: sender,
    });

    if (error) {
      throw new Error(error || 'Transaction signing rejected.');
    }

    if (!signedTxXdr) {
      throw new Error('Freighter did not return a signed transaction.');
    }

    // Hydrate the transaction from XDR and submit to Horizon Testnet
    const submittedTx = TransactionBuilder.fromXDR(signedTxXdr, Networks.TESTNET);
    const result = await server.submitTransaction(submittedTx);

    return {
      success: true,
      hash: result.hash,
      ledger: result.ledger,
    };
  } catch (e) {
    console.error('Transaction execution failed:', e);
    
    let errorMessage = e.message || 'Transaction submission failed.';
    // Attempt to extract detailed reason from Horizon result codes
    if (e.response && e.response.data && e.response.data.extras && e.response.data.extras.result_codes) {
      const codes = e.response.data.extras.result_codes;
      let reason = `Tx Code: ${codes.transaction}`;
      if (codes.operations && codes.operations.length > 0) {
        reason += `, Op Code: ${codes.operations.join(', ')}`;
      }
      errorMessage = `${errorMessage} (${reason})`;
    }
    throw new Error(errorMessage);
  }
}
