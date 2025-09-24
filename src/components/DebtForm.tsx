import type { Debt } from "../types";

interface DebtFormProps {
    debts: Debt[];
    setDebts: (debts: Debt[]) => void;
    onSubmit: () => void;
}

function DebtForm({ debts, setDebts, onSubmit }: DebtFormProps) {

    const updateDebt = (id: string, field: keyof Debt, value: string) => {
        const updated = debts.map((d) => 
            d.id === id 
            ? {...d, [field] : field === "name" ? value : Number(value)} : d
        )

        setDebts(updated)
    }

    const addDebt = () => {
        setDebts([...debts, {id: Date.now().toString(), name: "", balance: 0, apr: 0, payment: 0}])
    }

    const validateAndSubmit = () => {
        const hasInvalidData = debts.some(d => 
            !d.name.trim() || 
            d.balance <= 0 ||
            d.apr < 0 ||
            d.payment <= 0
        );
        
        if (hasInvalidData) {
            alert("Please fill in all fields with valid data");
            return;
        }
        
        onSubmit();
    }

    const removeDebt = (id: string) => {
        if (debts.length > 1) {
            setDebts(debts.filter(d => d.id !== id))
        }
    }

    return (
        <div className="debt-form">
            <h2>Debt Consolidation Savings Calculator</h2>
            <p>Enter the details of your current unsecured debt and see how much you may be able to save after consolidating the debts into a single loan. Only include credit card debt, medical debt, personal loan debt, and other types of unsecured debt.</p>

            <div className="table-wrapper">
                <table>
                <thead>
                    <tr>
                        <th>Debt Name</th>
                        <th>Remaining Debt Amount ($)</th>
                        <th>APR (%)</th>
                        <th>Monthly Payment ($)</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        debts.map((d) => {
                            return (
                                <tr key={d.id}>
                                    <td>
                                        <input 
                                            type="text"
                                            value={d.name} 
                                            onChange={(e) => {updateDebt(d.id, "name", e.target.value)}}
                                        />
                                    </td>
                                    <td>
                                        <input 
                                            type="number" 
                                            value={d.balance || ""}
                                            onChange={(e) => {updateDebt(d.id, "balance", e.target.value)}}
                                            placeholder="0"
                                        />
                                    </td>
                                    <td>
                                        <input 
                                            type="number" 
                                            value={d.apr || ""}
                                            onChange={(e) => {updateDebt(d.id, "apr", e.target.value)}}
                                            placeholder="0"
                                        />
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <input 
                                                type="number"
                                                value={d.payment || ""} 
                                                onChange={(e) => {updateDebt(d.id, "payment", e.target.value)}}
                                                placeholder="0"
                                            />
                                            {debts.length > 1 && (
                                                <button 
                                                    type="button"
                                                    onClick={() => removeDebt(d.id)}
                                                    className="remove-debt-btn"
                                                    aria-label="Remove debt"
                                                >
                                                    ×
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            )
                        })
                    }

                </tbody>
                </table>
            </div>

            <div className="button-group">
                <button onClick={addDebt}>Add Another Debt</button>
                <button onClick={validateAndSubmit}>Calculate Savings</button>
            </div>
        </div>
    );
}


export default DebtForm