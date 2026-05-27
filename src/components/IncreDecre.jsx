import React, { useReducer } from 'react';
const initialState = {
    balance: 0
};
function reducer(state, action) {
    switch (action.type) {
        case 'INCREASE':
            return { balance: state.balance + action.payload };
        case 'DECREASE':
            return { balance: state.balance - action.payload };
        case "RESET":
            return { balance: 0 };
        default: return state;
    }
}
function IncreDecre() {
    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <div className="container">
            <h2 >Number reducer</h2>
            <h2>Number:{state.balance}</h2>
            <button className="btn btn-success" onClick={() => dispatch({ type: 'INCREASE', payload: 1 })}>
                Increase by 1
            </button>
            <button className="btn btn-danger" onClick={() => dispatch({ type: 'DECREASE', payload: 1 })}>
                Decrease by 1
            </button>
            <button className="btn btn-primary" onClick={() => dispatch({ type: 'RESET' })}>
                Reset
            </button>
        </div>
    )
}
export default IncreDecre;