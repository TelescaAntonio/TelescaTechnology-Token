# Technical Report: BEP-20 Token Development and Deployment on Binance Smart Chain

Author: Antonio Telesca
Date: July 2022 (deployed), February 2026 (documented)
Contact: antoniotelesca503@gmail.com

---

## 1. Introduction

This report documents the development, deployment, and verification of a BEP-20 token on the Binance Smart Chain mainnet. The project demonstrates practical competency in blockchain development, Solidity programming, smart contract deployment, and interaction with EVM-compatible networks.

## 2. Objectives

The primary objectives were to design and implement a functional BEP-20 token contract, deploy it to a production blockchain network (BSC Mainnet), verify the source code on BscScan for public auditability, and execute real token transfers to demonstrate functionality.

## 3. Technical Design

The token contract implements the ERC-20 standard, which defines six functions (totalSupply, balanceOf, transfer, transferFrom, approve, allowance) and two events (Transfer, Approval). The implementation uses Solidity 0.8.2, which includes built-in overflow protection, eliminating the need for external SafeMath libraries that were required in earlier Solidity versions.

The total supply of 10,000,000 tokens (with 18 decimal places) is minted in the constructor and assigned entirely to the deployer address. This pre-mint approach is the simplest and most gas-efficient method for fixed-supply tokens.

## 4. Deployment Process

The contract was compiled using the Solidity compiler v0.8.2 with no optimization. Deployment was executed through a Web3-compatible wallet (MetaMask) connected to the BSC Mainnet. The deployment transaction consumed gas paid in BNB. After deployment, the source code was submitted to BscScan for verification, achieving an "Exact Match" status.

## 5. Verification

Source code verification on BscScan confirms that the deployed bytecode matches the compiled source code exactly. This verification allows anyone to read the contract logic, confirm there are no hidden functions, and interact with the contract safely through the BscScan interface.

## 6. Transaction History

Since deployment in July 2022, the contract has processed 39+ transactions including token transfers between multiple addresses and approval operations. The contract has maintained 100% uptime with zero reverted transactions due to contract errors.

## 7. Skills Demonstrated

This project demonstrates proficiency in Solidity smart contract development, understanding of the ERC-20/BEP-20 token standard, blockchain deployment to production networks, source code verification processes, Web3 wallet interaction and transaction signing, and gas optimization considerations.

## 8. Conclusion

The successful deployment, verification, and ongoing use of the TelescaTechnology (A&T) token demonstrates practical blockchain development capabilities applicable to DeFi, tokenization, and Web3 application development.

## 9. References

1. ERC-20 Token Standard, https://eips.ethereum.org/EIPS/eip-20
2. Solidity Documentation, https://docs.soliditylang.org/en/v0.8.2/
3. BscScan Verified Contract, https://bscscan.com/address/0x8aadc3519A4e9734E41EaD4e043F0caA236790e7#code
4. Binance Smart Chain Documentation, https://docs.bnbchain.org/
