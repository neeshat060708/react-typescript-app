import React,{useEffect,useState} from "react";

interface AccountData{
    accountHolder:string;
    accountNumber:string;
    balance:number;
    currency:string;
}
export const FetchTask = ()=>{
    const[data,setData] = useState<AccountData | null>(null)
    const[loading,setLoading] = useState<boolean>(true)
    const[error,setError] = useState<string | null>(null)

    useEffect(()=>{
        const fetchData = async () => {
            try {
               const response = await fetch("/api/fetch") 
               if(!response.ok){
                throw new Error(`HTTP error! Status:${response.status}`);
                
               }
               const result:AccountData = await response.json()
               setData(result)
            } catch (error:any) {
               setError(error.message || "Error fetching Data") 
            } finally{
                setLoading(false)
            }
            
        }
        fetchData()
    },[])
    return(
        <div>
            <h2>Bank Account Details</h2>
            {loading && <p>Loading...</p>}
            {error && <p style={{color:"red"}}>Error:{error}</p>}
            {data && (
                <div>
                <p>Account Holder:{data.accountHolder}</p>
                <p>Account Number:{data.accountNumber}</p>
                <p>Balance:{data.balance.toFixed(2)} {data.currency}</p>
                </div>

            )}
        </div>
    )
}
