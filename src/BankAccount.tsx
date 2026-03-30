import { ChangeEvent, useState } from "react";

const BankAccount: React.FC = ()=>{

    const[balance,setBalance] = useState <number>(50)

    const deposit =(amount:number)=>{
        if (amount<=0) {
           alert("deposit amount must be positive") 
           return
        }
      setBalance(prevBalance => prevBalance+amount)
    }
    const handleDeposit = (e:React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault()
         // Extract the amount from the form input
         const formData = new FormData(e.currentTarget)
         const amount = parseFloat(formData.get("amount") as string)
         deposit(amount)
         e.currentTarget.reset()
    }
    return (
        <div>
            <h1>Bank Account</h1>
            <p>Count Balance:{balance.toFixed(2)}</p>
            <form onSubmit={handleDeposit}> 
             <label htmlFor="amount"> Deposit amount:</label>
             <input id="amount"  name="amount" type="number"
             step="0.01" min="0.01"
             required
             />
            </form>
            <button type="submit">Deposit</button>
        </div>
    )

}
export default BankAccount