// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

/**
 * @title DrugSupplyChain
 * @dev Manages the pharmaceutical supply chain on-chain for transparency and trust.
 */
contract DrugSupplyChain is Ownable, Pausable {

    struct DrugBatch {
        bytes32 batchHash;       // Keccak256 hash of metadata (name, composition, etc.)
        address manufacturer;    // Wallet of the origin manufacturer
        address currentOwner;    // Wallet of the current stakeholder
        uint256 timestamp;       // Block timestamp of creation
        string status;           // Human-readable status (e.g., "Manufactured", "In-Transit")
        bool alertFlag;          // Critical flag for breaches (temperature/tamper)
    }

    mapping(bytes32 => DrugBatch) public batches;
    
    // Auth mappings for different stakeholders
    mapping(address => bool) public approvedManufacturers;
    mapping(address => bool) public approvedDistributors;
    mapping(address => bool) public approvedPharmacies;

    event BatchCreated(bytes32 indexed batchHash, address indexed manufacturer, uint256 timestamp);
    event OwnershipTransferred(bytes32 indexed batchHash, address indexed from, address indexed to, uint256 timestamp);
    event TemperatureBreach(bytes32 indexed batchHash, uint256 timestamp);
    event TamperDetected(bytes32 indexed batchHash, uint256 timestamp);

    modifier onlyAdmin() {
        require(msg.sender == owner(), "Not authorized: Admin only");
        _;
    }

    modifier onlyManufacturer() {
        require(approvedManufacturers[msg.sender], "Not authorized: Manufacturer only");
        _;
    }

    modifier onlyAuthorizedHandler(bytes32 _batchHash) {
        require(batches[_batchHash].currentOwner == msg.sender, "Not authorized: Not the current owner");
        _;
    }

    // --- Admin Functions ---

    function authorizeStakeholder(address _account, string memory _role, bool _status) external onlyAdmin {
        bytes32 roleHash = keccak256(abi.encodePacked(_role));
        if (roleHash == keccak256(abi.encodePacked("MANUFACTURER"))) approvedManufacturers[_account] = _status;
        if (roleHash == keccak256(abi.encodePacked("DISTRIBUTOR"))) approvedDistributors[_account] = _status;
        if (roleHash == keccak256(abi.encodePacked("PHARMACY"))) approvedPharmacies[_account] = _status;
    }

    // --- Core Functions ---

    /**
     * @dev Manufacturer creates a new batch record.
     */
    function createBatch(bytes32 _batchHash, string memory _status) external onlyManufacturer whenNotPaused {
        require(batches[_batchHash].batchHash == bytes32(0), "Batch already exists");

        batches[_batchHash] = DrugBatch({
            batchHash: _batchHash,
            manufacturer: msg.sender,
            currentOwner: msg.sender,
            timestamp: block.timestamp,
            status: _status,
            alertFlag: false
        });

        emit BatchCreated(_batchHash, msg.sender, block.timestamp);
    }

    /**
     * @dev Transfer ownership to the next stakeholder (Distributor/Pharmacy).
     */
    function transferOwnership(bytes32 _batchHash, address _newOwner, string memory _newStatus) 
        external 
        onlyAuthorizedHandler(_batchHash) 
        whenNotPaused 
    {
        require(approvedDistributors[_newOwner] || approvedPharmacies[_newOwner], "New owner not authorized");
        
        batches[_batchHash].currentOwner = _newOwner;
        batches[_batchHash].status = _newStatus;
        
        emit OwnershipTransferred(_batchHash, msg.sender, _newOwner, block.timestamp);
    }

    /**
     * @dev Record a temperature breach alert.
     */
    function recordTemperatureAlert(bytes32 _batchHash) external whenNotPaused {
        // Can be called by current owner or backend logic upon sensor trigger
        batches[_batchHash].alertFlag = true;
        emit TemperatureBreach(_batchHash, block.timestamp);
    }

    /**
     * @dev Record a physical tamper alert.
     */
    function recordTamperAlert(bytes32 _batchHash) external whenNotPaused {
        batches[_batchHash].alertFlag = true;
        emit TamperDetected(_batchHash, block.timestamp);
    }

    // --- emergency ---

    function pause() external onlyAdmin { _pause(); }
    function unpause() external onlyAdmin { _unpause(); }
}
