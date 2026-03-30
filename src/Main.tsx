import { useState,useEffect } from "react";



const Main:React.FC = () =>{

    const[userName, setUserName] = useState<string>('User')
    const [userMessage, setUserMessage] =useState<string>('This is the initial message')

    useEffect(()=>{
    
    const timer = setTimeout(()=>{
        setUserName('Neeshat')
        setUserMessage('updated message with typescript')

    },5000)


    },[])

    return(
        <div>
            <h1>Typescript practice</h1>
            <p> Name:{userName}</p>
            <p>Message:{userMessage}</p>
        </div>
    )
}

export default Main