import {  type WitnessContext } from '@midnight-ntwrk/compact-runtime';
import { Ledger } from './managed/counter/contract/index.cjs';
export type CounterPrivateState = {
  privateCounter: number;
};

// export interface Order {
//   order_id: bigint;
// }

// export const witnesses = {
//   get_order_input: ({ privateState }: WitnessContext<Ledger, CounterPrivateState>): [CounterPrivateState, Order] => {
//     const order : Order =  { order_id: 10n};
//       return [
//       privateState,
//       order
//     ];
//   }
// };

export const witnesses = {};