import React, { useState } from 'react'
import Button from '../components/Button'
import Input from '../components/Input'

function Login() {
    const [email , setEmail] = useState();
    const [pass , setPass] = useState();

    function hendolSubmit(e){
        e.preventDefault();

        console.log(email);
        
    }

  return (
   <form onSubmit={hendolSubmit}>
      <h1>Log-in</h1>
      <div className="input-fild">
        <label htmlFor="email">E-mail</label>
        <Input type='email' id='email' placeholder='E-mail' onChange={(e) =>{ setEmail(e.target.value)}}/>
      </div>

      <div className="input-fild">
        <label htmlFor="pass">Password</label>
        <Input type='pass' id='pass'  placeholder='Password' />
      </div>

      <Button type='submit' text='Login' />
      {/* <p>Alredy Acount<Link to='/register'>Register</Link></p> */}
    </form>
  )
}

export default Login

