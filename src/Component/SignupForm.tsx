import React from "react"; 
import { useState,ChangeEvent,SubmitEvent } from "react";

type FormData = {
    name: string,
    email: string,
    password:string
}
function SignupForm() {
    const [formData,setFormData] = useState<FormData>({
        name: "",
        email: "",
        password: ""

    })
    const[success,setSuccess] = useState(false)

    const handleChange = (e:ChangeEvent<HTMLInputElement>)=>{
        const{name,value} = e.target
        setFormData((prev)=>({
            ...prev,
            [name]: value
        }))
        setSuccess(false)
    }
    const handleSubmit = (e:SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault()
        console.log("Form Data:", formData)
        setSuccess(true);
        setFormData({
            name:"",
            email: "",
            password:""
        })
    }

    return(
        <div className="container">
       <form className="form"  onSubmit={handleSubmit}>
        <h2>Signup Form</h2>
       
       <div className="field">
       <label htmlFor="name">Name</label>
       <input id="name" type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}

        />
       </div>
        <div className="field">
       <label htmlFor="email">Email</label>
       <input id="email" type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}

        />
       </div>
        <div className="field">
       <label htmlFor="password">Password</label>
       <input id="password" type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}

        />
       </div>
       <button type="submit">Sign Up</button>
       {success && <p className="success">Signup successfull</p>}
       </form>
        </div>
    )

}
export default SignupForm