import express from 'express';
import { indexerPublicDataProvider } from '@midnight-ntwrk/midnight-js-indexer-public-data-provider';
import { ledger } from "@darkpool/contract";
import { createServer } from 'http';
import { TestnetRemoteConfig } from './config';
const config = {
    port: process.env.PORT || 8080,
    pingInterval: parseInt(process.env.PING_INTERVAL || '5000'),
    remoteConfig: new TestnetRemoteConfig(),
    contractAddress: process.env.CONTRACT_ADDRESS || "02001f2a71c938953f8aea769d16bbae865244ad22b7bba924fd78ab3a699460ac0f"
};
const app = express();
const server = createServer(app);
app.use(express.json());
server.listen(config.port, () => {
    console.log(`🚀 Server running on port ${config.port}`);
});
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
app.get('/state', async (req, res) => {
    const provider = indexerPublicDataProvider(config.remoteConfig.indexer, config.remoteConfig.indexerWS);
    console.log(config.contractAddress);
    const contractState = await provider.queryContractState(config.contractAddress);
    console.log(contractState);
    let stateData = contractState?.data ? ledger(contractState.data) : null;
    console.log(stateData);
    if (stateData?.orders) {
        const orders = Array.from(stateData.orders);
        res.json({ status: 'ok', timestamp: new Date().toISOString(), orders });
    }
    else {
        res.status(404).json({ status: 'error', message: 'No orders found' });
    }
});
