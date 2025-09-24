export interface Debt {
    id: string;
    name: string;
    balance: number;
    apr: number;
    payment: number;
}

export interface ConsolidatedLoan {
    apr: number;
    term: number;
}