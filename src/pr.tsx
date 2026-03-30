import { useState} from "react";

interface FormData{
    name:string;
    email: string;
    phone: string;
}
export const RegularFetch = ()=>{
    const[name,setName]=useState<string>("")
    const[email,setEmail]=useState<string>("")
    const[phone,setPhone]=useState<string>("")

    const[submission,setSubmission]=useState<FormData[]>([])
    const[error,setError] =useState<string | null>(null)

    
        const handleSubmit = async (e:React.FormEvent) => {
            e.preventDefault()
          try {
            const response = await fetch("http://localhost:3000/api/form")
            if (!response.ok) {
              throw new Error(`server Error! Status:${response.status}`);
               
            }
            const result:FormData = await response.json()
            setSubmission(prev=>[...prev,result])
            setName("");
            setEmail("");
            setPhone("")
          } catch (error:any) {
            setError(error.message || "Error fetching data")
          }  
        }
        return(
            <div>
                <h2>User Information</h2>
                <form onSubmit={handleSubmit}>
                 <label>
                   Name: 
                <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
                </label>
                <label>
                   Email: 
                <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                </label>
                <label>
                   Phone: 
                <input type="tel" value={phone} onChange={(e)=>setPhone(e.target.value)}/>
                </label>
                <button type="submit">Submit</button>
                {error && <p>Error:{error}</p>}
                </form>
                {submission.length>0 && (
                    <div>
                        <h3>submission entries:</h3>
                        <ul>
                            {submission.map((item,index)=>(
                            <li key={index}>
                                <p>Name:{item.name}</p>
                                <p>Name:{item.email}</p>
                                <p>Name:{item.phone}</p>

                            </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        )
    
}