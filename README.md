# TelescaToken (A&T)

**BEP-20 Smart Contract on Binance Smart Chain**

> A custom ERC-20 compatible token deployed and verified on the Binance Smart Chain mainnet.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Network: BSC](https://img.shields.io/badge/Network-BSC%20Mainnet-yellow.svg)]()
[![Solidity: 0.8.2](https://img.shields.io/badge/Solidity-0.8.2-blue.svg)]()
[![Verified: BscScan](https://img.shields.io/badge/Verified-BscScan-green.svg)](https://bscscan.com/address/0x8aadc3519A4e9734E41EaD4e043F0caA236790e7#code)

---

## Overview

TelescaTechnology (A&T) is a BEP-20 token deployed on the Binance Smart Chain mainnet. The contract implements the standard ERC-20 interface with transfer, approval, and allowance functionality. The contract source code is verified on BscScan, ensuring full transparency and auditability.

This project demonstrates practical knowledge of blockchain development, smart contract programming in Solidity, and deployment to a production blockchain network.

---

## Contract Details

**Token Name:** TelescaTechnology

**Symbol:** A&T

**Decimals:** 18

**Total Supply:** 10,000,000 A&T

**Network:** Binance Smart Chain (BSC) Mainnet

**Contract Address:** [0x8aadc3519A4e9734E41EaD4e043F0caA236790e7](https://bscscan.com/address/0x8aadc3519A4e9734E41EaD4e043F0caA236790e7)

**Compiler:** Solidity v0.8.2

**Deployment Date:** July 18, 2022

**Verification Status:** Verified (Exact Match) on BscScan

**Total Transactions:** 39+

---

## Technical Implementation

The smart contract implements the ERC-20 token standard with the following functions:

**balanceOf(address)** -- Returns the token balance of a given address. Uses a public mapping for gas-efficient balance lookups.

**transfer(address, uint)** -- Transfers tokens from the caller to a specified address. Includes balance validation to prevent transfers exceeding available funds.

**approve(address, uint)** -- Grants a spender permission to transfer up to a specified amount of tokens on behalf of the caller. Emits an Approval event for transparency.

**transferFrom(address, address, uint)** -- Enables approved third-party transfers. Validates both the sender balance and the spender allowance before executing the transfer.

**allowance(address, address)** -- Public mapping that returns the remaining number of tokens a spender is allowed to transfer on behalf of an owner.

The contract emits two events: Transfer (logged on every token movement) and Approval (logged when spending permissions change). These events enable off-chain applications and block explorers to track all token activity.

---

## Smart Contract Architecture

The contract follows a minimalist design philosophy, implementing only the essential ERC-20 functions without unnecessary complexity. This approach reduces gas costs for deployment and interaction, minimizes the attack surface for potential vulnerabilities, and ensures maximum compatibility with wallets, DEXes, and other ERC-20 tools.

State variables use Solidity mappings for O(1) balance lookups. The total supply is minted entirely to the deployer address in the constructor, following the standard pre-mint pattern. All arithmetic operations benefit from Solidity 0.8.x built-in overflow protection, eliminating the need for external SafeMath libraries.

---

## Deployment History

The contract was deployed to BSC Mainnet on July 18, 2022 and has been continuously active since then. The deployment transaction created 10,000,000 A&T tokens assigned to the deployer wallet. Subsequent transactions include token distributions to multiple addresses and approval operations for DEX interaction. The contract has processed 39+ transactions over its lifetime with zero failed executions due to contract errors.

---

## Technology Stack

**Language:** Solidity 0.8.2

**Network:** Binance Smart Chain (EVM-compatible)

**Standard:** BEP-20 / ERC-20

**Verification:** BscScan (source code verified, exact match)

**Tools:** Remix IDE, MetaMask, BscScan

---

## Security Considerations

The contract benefits from several security features inherent to Solidity 0.8.x. Arithmetic overflow and underflow protection is built into the compiler, preventing integer manipulation attacks. The require statements in transfer and transferFrom functions enforce balance and allowance checks before any state changes. The contract does not include any owner-only functions, pause mechanisms, or minting capabilities beyond the initial supply, meaning no single party can manipulate the token supply after deployment.

---

## How to Interact

**View on BscScan:** Visit the [verified contract page](https://bscscan.com/address/0x8aadc3519A4e9734E41EaD4e043F0caA236790e7#code) to read the source code, view transactions, and interact with contract functions directly.

**Add to MetaMask:** Open MetaMask, select BSC Mainnet, click "Import Token", and paste the contract address: 0x8aadc3519A4e9734E41EaD4e043F0caA236790e7

**Transfer Tokens:** Use the transfer function via BscScan Write Contract or any Web3-compatible wallet.

---

## Project Structure

TelescaToken/ README.md LICENSE contracts/ Token.sol docs/ TECHNICAL_REPORT.md scripts/ deploy.js test/ Token.test.js

---

## Author

Antonio Telesca - GitHub: https://github.com/TelescaAntonio - Email: antoniotelesca503@gmail.com

## License

MIT License - see LICENSE file for details.

## Disclaimer

This token was created for educational and experimental purposes. It is not intended as a financial instrument or investment vehicle. The author makes no guarantees about the token value or utility. Always conduct your own research before interacting with any smart contract.
