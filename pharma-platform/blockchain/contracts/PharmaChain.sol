// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

/**
 * @title PharmaChain
 * @dev Tracks pharmaceutical batches with ownership transfers and alert logging.
 */
contract PharmaChain is Ownable, Pausable {
    
    struct DrugBatch {
        bytes32 batchHash;
        address currentOwner;
        string status;
        bool alertFlag;
        uint256 lastUpdateTimestamp;
    }

    // Mapping from batchHash (keccak256) to its on-chain record
    mapping(bytes32 => DrugBatch) public batches;
    
    // Whitelist of approved addresses (Manufacturers, Distributors, Pharmacies)
    mapping(address => bool) public approvedWallets;

    // Events for real-time indexing and transparency
    event BatchCreated(bytes32 indexed batchHash, address indexed manufacturer);
    event OwnershipTransferred(bytes32 indexed batchHash, address indexed from, address indexed to);
    event AlertTriggered(bytes32 indexed batchHash, string alertType, uint256 timestamp);

    /**
     * @dev Restricts access to whitelisted wallets or the contract owner.
     */
    modifier onlyApproved() {
        require(approvedWallets[msg.sender] || msg.sender == owner(), "Not authorized: Wallet not on whitelist");
        _;
    }

    /**
     * @dev Adds or removes a wallet from the approved whitelist.
     */
    function whitelistWallet(address _wallet, bool _status) external onlyOwner {
        approvedWallets[_wallet] = _status;
    }

    /**
     * @dev Creates a new drug batch record on-chain.
     * @param _batchHash The keccak256 hash of the batch metadata.
     * @param _status Initial status (e.g., "Manufactured").
     */
    function createBatch(bytes32 _batchHash, string memory _status) external onlyApproved whenNotPaused {
        require(batches[_batchHash].batchHash == bytes32(0), "Batch already exists");
        
        batches[_batchHash] = DrugBatch({
            batchHash: _batchHash,
            currentOwner: msg.sender,
            status: _status,
            alertFlag: false,
            lastUpdateTimestamp: block.timestamp
        });

        emit BatchCreated(_batchHash, msg.sender);
    }

    /**
     * @dev Transfers ownership of a batch to the next stakeholder in the supply chain.
     * @param _batchHash The unique identifier of the batch.
     * @param _newOwner The address of the next stakeholder.
     * @param _newStatus Updated status for the batch.
     */
    function transferOwnership(bytes32 _batchHash, address _newOwner, string memory _newStatus) external whenNotPaused {
        require(batches[_batchHash].currentOwner == msg.sender, "Not the batch owner");
        require(approvedWallets[_newOwner], "New owner not whitelisted");

        batches[_batchHash].currentOwner = _newOwner;
        batches[_batchHash].status = _newStatus;
        batches[_batchHash].lastUpdateTimestamp = block.timestamp;

        emit OwnershipTransferred(_batchHash, msg.sender, _newOwner);
    }

    /**
     * @dev Triggers an alert (e.g., temperature breach) for a specific batch.
     * @param _batchHash The unique identifier of the batch.
     * @param _alertType Description of the alert.
     */
    function triggerAlert(bytes32 _batchHash, string memory _alertType) external onlyApproved whenNotPaused {
        batches[_batchHash].alertFlag = true;
        batches[_batchHash].lastUpdateTimestamp = block.timestamp;

        emit AlertTriggered(_batchHash, _alertType, block.timestamp);
    }

    /**
     * @dev Emergency pause for the entire contract.
     */
    function pause() external onlyOwner { _pause(); }
    function unpause() external onlyOwner { _unpause(); }
    
    /**
     * @dev Helper to view batch details.
     */
    function getBatch(bytes32 _batchHash) external view returns (DrugBatch memory) {
        return batches[_batchHash];
    }
}
