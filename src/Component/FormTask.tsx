import React,{useState} from "react";

interface FormData {
    name:string;
    email:string;
    phone:string;
}

export const FormTask = ()=>{
    const[name,setName] = useState<string>("")
    const[email,setEmail] = useState<string>("")
    const[phone,setPhone] = useState<string>("")

    const[submission,setSubmission] = useState<FormData[]>([])
    const[loading,setLoading] = useState<boolean>(false)
    const[error,setError] = useState<string | null>(null)

    const handleSubmit = async (e:React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        //const formData:FormData = {name,email,phone};
        try {
           const response = await fetch("http://localhost:3000/api/form" ,{
            method:"POST",
            headers:{
                "content-type":"application/json",
            },
            body: JSON.stringify({
                name,
                email,
                phone
            })
           }) 
           if (!response.ok) {
            throw new Error(`server error! status:${response.status}`);
            
           }
           const result:FormData = await response.json()// Assume the API returns the saved object back
           setSubmission(prev =>[...prev,result]) // Add to the list of submissions
           setName("");
           setEmail("");
           setPhone(""); 
        } catch (error:any) {
            setError(error.message ||"Error submitting form")
        }finally{
            setLoading(false)
        }
    }
    return(
        <div>
            <h2>User Information Form</h2>
            <form onSubmit={handleSubmit}>
            <label>
                Name:
                <input type="text" value={name}
                onChange={e=>setName(e.target.value)}
                required/>
            </label>
            <label>
                Email:
                <input type="email" value={email}
                onChange={e=>setEmail(e.target.value)}
                required/>
            </label>
            <label>
                Phone:
                <input type="tel" value={phone}
                onChange={e=>setPhone(e.target.value)}
                required/>
            </label>
            <button type="submit">
                {loading ? "submitting..." : "submit"}
            </button>
            {error && <p>Error:{error}</p>}
            </form>
            {submission.length>0 &&(
                <div>
                    <h3>submission entries:</h3>
                    <ul>
                        {submission.map((item,index)=>(
                            <li key={index}>
                             <p>Name:{item.name}</p>
                             <p>Email:{item.email}</p>
                             <p>phone:{item.phone}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            
        </div>
    )
}
