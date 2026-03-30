import { useState } from "react";

interface FormData{
    name: string
    email: string
    birthdate:string
}

const ValidationForm:React.FC = () =>{

    const [formData,setFormData] =useState<FormData>({
        name:"",email:"",birthdate:""
    })
    const [error,setError] =useState<Partial<FormData>>({})
    const [submitted,setSubmitted]=useState<boolean>(false)

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target
        setFormData({...formData,[name]:value})
        ValidateField(name,value)
    
    }
    const ValidateField = (name:string, value:string)=>{
   let errorMsg =""
    if (name === "name" && value.trim().length<3) {
        errorMsg = "Name must be 3 charecter"
    } else if (name === "email" && ! /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g .test(value) ) {
        errorMsg = "Invalid email format"
    } else if (name === "birthdate" && !value ) {
       errorMsg = "birthdate is required" 
    }
      setError((prevError)=>({...prevError,[name]:errorMsg}))  
    }

    const handleSubmit = (e:React.FormEvent)=>{
       e.preventDefault()

       const newError : Partial<FormData> = {}
       if(formData.name.trim().length<3) newError.name="Name must be 3 charecter"
       if ( ! /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g .test(formData.email) ) newError.email = "Invalid email format"
       if ( ! formData.birthdate) newError.birthdate = "birthdate is required"
       setError(newError)

       if (Object.keys(newError).length === 0) {
        setSubmitted(true)
       }

    }
    return (
        <div>
            <h1> simple form validation</h1>
            <form onSubmit={handleSubmit}>
            <div>
                <label>Name:
                    <input type="text" name="name" value={formData.name} onChange={handleChange}/>
                    {error.name && <p>{error.name}</p>}
                </label>
            </div>
            <div>
                <label>Email:
                    <input type="text" name="email" value={formData.email} onChange={handleChange}/>
                    {error.email && <p>{error.email}</p>}
                </label>
            </div>
            <div>
                <label>BirthDate:
                    <input type="date" name="birthdate" value={formData.birthdate} onChange={handleChange}/>
                    {error.birthdate && <p>{error.birthdate}</p>}
                </label>
            </div>
            <button type="submit" disabled ={Object.keys(error).length>0} >Submit</button>
            </form>
        </div>
    )

    }



export default ValidationForm