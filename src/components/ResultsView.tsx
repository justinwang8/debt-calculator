import type { Debt, ConsolidatedLoan } from "../types";
import * as financial from "financial";

interface ResultsViewProps {
    debts: Debt[];
    loan: ConsolidatedLoan;
    setLoan: (loan: ConsolidatedLoan) => void;
    onBack: () => void;
}

function ResultsView({debts, loan, setLoan, onBack} : ResultsViewProps) {

    // Sum of all monthly payments for current debts
    const currentMonthly = debts.reduce((sum, d) => sum + d.payment, 0);

    // Total amount that needs to be paid for all current debt, including interest
    const currentTotal = debts.reduce((sum, d) => {
        if(d.apr === 0) {
            const n = Math.ceil(d.balance / d.payment);
            return sum + d.payment * n;
        }

        const r = d.apr / 100 / 12;
        const n = Math.ceil(
            -Math.log(1 - (r * d.balance) / d.payment) / Math.log(1 + r)
        );
        return sum + d.payment * n;
    }, 0)

    const totalPrincipal = debts.reduce((sum, d) => sum + d.balance, 0);
    const r = loan.apr / 100 / 12;
    const newMonthly = loan.apr === 0 ? totalPrincipal / loan.term : Math.abs(financial.pmt(r, loan.term, totalPrincipal));

    const newTotal = newMonthly * loan.term;

    const monthlySavings = currentMonthly - newMonthly;
    const totalSavings = currentTotal - newTotal;

    const formatCurrency = (val: number, decimals = 0) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(val);
    }

    return (
        <div className="results-box">
            <h2>Your Consolidation Results</h2>
            <div className="results-grid">
                {/* Row 1: Sliders */}
                <div className="sliders">
                    <div>
                    <label>Desired APR: {loan.apr.toFixed(2)}</label>
                    <input
                        type="range"
                        min={4}
                        max={36}
                        step={0.25}
                        value={loan.apr}
                        onChange={(e) => setLoan({ ...loan, apr: parseFloat(e.target.value) })}
                    />
                    </div>
                    <div>
                    <label>Desired Term: {loan.term} months</label>
                    <input
                        type="range"
                        min={12}
                        max={60}
                        step={1}
                        value={loan.term}
                        onChange={(e) => setLoan({ ...loan, term: parseInt(e.target.value) })}
                    />
                    </div>
                </div>
                {/* Row 2: Results */}
                <div className="results-row">
                    <div className="results-col">
                        <p>New Total Repayment</p>
                        <p>{formatCurrency(newTotal, 0)}</p>
                        <p>Current Total Repayment</p>
                        <p>{formatCurrency(currentTotal, 0)}</p>
                        <p>Total Repayment Savings</p>
                        <p>{formatCurrency(totalSavings, 0)}</p>
                    </div>
                    <div className="results-col">
                        <p>New Monthly Payment</p>
                        <p>{formatCurrency(newMonthly, 2)}</p>
                        <p>Current Monthly Payment</p>
                        <p>{formatCurrency(currentMonthly, 2)}</p>
                        <p>Total Monthly Savings</p>
                        <p>{formatCurrency(monthlySavings, 2)}</p>
                    </div>
                </div>
            </div>
            <button onClick={onBack}>Update your current debts</button>
        </div>
);
}

export default ResultsView