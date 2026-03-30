import { useState,useEffect } from "react";

interface User{
    id:number
    name:string
    email:string
}

const UserList: React.FC = () =>{
    const [users, setUsers]=useState<User[]>([])
    const[lodaing,setLoading]=useState<boolean>(true)
    const[error,setError] = useState<string |null>(null)

    useEffect(()=>{
        const fetchUsers = async () => {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users")
                if (!response.ok) {
                    throw new Error("Failed to fetch data")
                }
                const data:User[] = await response.json()
                setUsers(data)
            } catch (error) {
               setError("Failed to fetch data") 
            }finally{
                setLoading(false)
            }
        }
        fetchUsers()
 
    },[])

    return(
        <div>
            <h1>User List</h1>
            {lodaing && <p>Loading....</p>}
            {error && <p>Eroor:{error}</p>}
            <ul>
               {users.map((user)=>(
                <li key={user.id}>
                    {user.name}
                    {user.email}

                </li>
               ))} 
            </ul>
        </div>
    )
}
export default UserList