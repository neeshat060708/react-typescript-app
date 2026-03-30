import { useState } from "react";

interface FormData{
    name:string
    email:string
    birthdate:string
}

const SimpleForm:React.FC = ()=>{
 const [formData, setFormData] =useState<FormData>({name:"",email:"",birthdate:""})
 const [submitted,setSubmitted] =useState<boolean>(false)

 const handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
    setFormData({...formData,[e.target.name]:e.target.value})
 }
 const handleSubmit = (e:React.FormEvent) =>{
    e.preventDefault()
    setSubmitted(true)
 }
 return(
    <div>
        <h1>Simple Form</h1>
        {submitted ?(<p>Form submitted successfully</p>):
        <form onSubmit={handleSubmit}>
            <label>Name:
            <input type="text" name="name" value={formData.name} onChange={handleChange}/>
            </label>
            <br></br>
            <label>Email:
                <input type="text" name="email" value={formData.email} onChange={handleChange}/>
            </label>
            <br></br>
            <label>BirthDate:
                <input type="date" name="birthdate" value={formData.birthdate} onChange={handleChange}/>
            </label>
            <button type="submit">Submit</button>
            

        </form>
        
        }
    </div>
 )
}

export default SimpleForm