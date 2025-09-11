import { type WitnessContext } from '@midnight-ntwrk/compact-runtime';
import { Ledger } from './managed/counter/contract/index.cjs';
export type CounterPrivateState = {
    privateCounter: number;
};
export interface Order {
    order_id: string;
}
export declare const witnesses: {
    get_order_input: ({ privateState }: WitnessContext<Ledger, CounterPrivateState>) => [CounterPrivateState, Order];
};
