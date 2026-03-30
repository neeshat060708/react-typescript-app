
import './App.css';

import BankAccount from './BankAccount';
import { FetchTask } from './Component/FetchTask';
import { FormTask } from './Component/FormTask';
import Counter from './counter';
import StatusComponent from './Enum';
import SimpleForm from './Form';
import Main from './Main';
import { RegularFetch } from './pr';
import Message from './practice';
import UserList from './UserList';
import ValidationForm from './Validation';

function App() {
  return (
    <div>
    <h1> Typescript Practice in React</h1>
    <Message name = 'Neeshat' 
    message='This is a cool message'/>
    <RegularFetch/>
    <FetchTask/>
    <FormTask/>
    <BankAccount/>
    <Main/>
    <Counter/>
    <SimpleForm/>
    <UserList/>
    <ValidationForm/>
    <StatusComponent/>
    

    </div>
  
  );
}

export default App;
