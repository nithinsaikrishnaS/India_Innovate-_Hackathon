const { ethers } = require('ethers');

// ABI would be imported from the compiled contract artifacts in a real setup
const CONTRACT_ABI = [
    "function createBatch(bytes32 _batchHash, string _status) external",
    "function transferOwnership(bytes32 _batchHash, address _newOwner, string _newStatus) external",
    "function recordTemperatureAlert(bytes32 _batchHash) external",
    "function getBatch(bytes32 _batchHash) external view returns (tuple(bytes32 batchHash, address manufacturer, address currentOwner, uint256 timestamp, string status, bool alertFlag))"
];

class BlockchainService {
    constructor() {
        this.useMock = false;
        try {
            this.provider = new ethers.JsonRpcProvider(process.env.BLOCKCHAIN_RPC_URL);
            this.wallet = new ethers.Wallet(process.env.PRIVATE_KEY, this.provider);
            this.contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, CONTRACT_ABI, this.wallet);
            console.log("Blockchain Service initialized with real provider.");
        } catch (error) {
            console.warn("Blockchain initialization failed. Switching to MOCK MODE for demo.");
            this.useMock = true;
        }
    }

    async createBatch(batchHash, status) {
        if (this.useMock) {
            console.log(`[MOCK BC] Created batch: ${batchHash}`);
            return "0xmock_tx_hash_" + Math.random().toString(16).slice(2);
        }
        try {
            const tx = await this.contract.createBatch(batchHash, status);
            const receipt = await tx.wait();
            return receipt.hash;
        } catch (error) {
            console.error("Blockchain CreateBatch Error:", error);
            throw error;
        }
    }

    async transferBatch(batchHash, newOwner, status) {
        if (this.useMock) {
            console.log(`[MOCK BC] Transferred batch: ${batchHash} to ${newOwner}`);
            return "0xmock_transfer_tx_" + Math.random().toString(16).slice(2);
        }
        try {
            const tx = await this.contract.transferOwnership(batchHash, newOwner, status);
            const receipt = await tx.wait();
            return receipt.hash;
        } catch (error) {
            console.error("Blockchain Transfer Error:", error);
            throw error;
        }
    }

    async recordTemperatureAlert(batchHash) {
        if (this.useMock) {
            console.log(`[MOCK BC] Temperature alert recorded: ${batchHash}`);
            return "0xmock_alert_tx_" + Math.random().toString(16).slice(2);
        }
        try {
            const tx = await this.contract.recordTemperatureAlert(batchHash);
            const receipt = await tx.wait();
            return receipt.hash;
        } catch (error) {
            console.error("Blockchain Alert Error:", error);
            throw error;
        }
    }

    async getBatchDetails(batchHash) {
        if (this.useMock) {
            return {
                batchHash,
                manufacturer: "0xMockMFG",
                currentOwner: "0xMockOwner",
                timestamp: BigInt(Math.floor(Date.now() / 1000)),
                status: "CREATED",
                alertFlag: false
            };
        }
        try {
            return await this.contract.getBatch(batchHash);
        } catch (error) {
            console.error("Blockchain Fetch Error:", error);
            throw error;
        }
    }
}

module.exports = new BlockchainService();
