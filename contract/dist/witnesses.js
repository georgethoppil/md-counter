export const witnesses = {
    get_order_input: ({ privateState }) => {
        const order = { order_id: "abc" };
        return [
            privateState,
            order
        ];
    }
};
//# sourceMappingURL=witnesses.js.map