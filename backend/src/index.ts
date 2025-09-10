
import express, { Request, Response } from 'express';
import { indexerPublicDataProvider } from '@midnight-ntwrk/midnight-js-indexer-public-data-provider';
import { ledger, Ledger } from "@darkpool/contract";
import { PublicDataProvider } from '@midnight-ntwrk/midnight-js-types/dist/public-data-provider';
import { ContractAddress } from '@midnight-ntwrk/ledger';
import { createServer } from 'http';


const config = {
    port: process.env.PORT || 8080,
    pingInterval: parseInt(process.env.PING_INTERVAL || '5000'),
    indexer: 'https://indexer.testnet-02.midnight.network/api/v1/graphql',
    indexerWS: 'wss://indexer.testnet-02.midnight.network/api/v1/graphql/ws',
    contractAddress: '0200b68558e93a9744ac08580f5f8725c7c391168440afd3bc9db3c7973cbf9e5100'
}

const app = express();
const server = createServer(app);
app.use(express.json());

server.listen(config.port, () => {
  console.log(`🚀 Server running on port ${config.port}`);
});


app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const pingContractState = async () => {
  try {
      const provider = indexerPublicDataProvider(config.indexer, config.indexerWS);
      const state = await getLedgerState(provider, config.contractAddress);
      console.log("state size", state);
      // matchOrders(state);
  } catch (error) {
    console.error('Ping failed:', error);
  }
};

async function getLedgerState(provider: PublicDataProvider, contractAddress: ContractAddress): Promise<Ledger | null> {
  const contractState = await provider.queryContractState(contractAddress);
  return contractState?.data ? ledger(contractState.data) : null;
}

setInterval(pingContractState, config.pingInterval);


app.get('/state', async (req, res) => {   
    const provider = indexerPublicDataProvider(config.indexer, config.indexerWS);   
    console.log(config.contractAddress);
    const contractState = await provider.queryContractState(config.contractAddress);
    console.log(contractState);
    const stateData = contractState?.data ?  ledger(contractState.data) : null;   
    console.log(stateData);

    res.json({ status: 'ok', timestamp: new Date().toISOString(), orders: [] });

    // if (stateData?.orders) {
    //   console.log("5");
    //     console.log(stateData?.orders);
    //     const orders = Array.from(stateData.orders);
    //     res.json({ status: 'ok', timestamp: new Date().toISOString(), orders });
    // } else {
    //     res.json({ status: 'ok', timestamp: new Date().toISOString(), orders: [] });
    // }
});