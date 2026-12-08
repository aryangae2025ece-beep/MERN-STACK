import React from 'react'
import {useState} from 'react'
import {z} from 'zod'

const Login = () => {
  const [user,setUser] = useState({
    email : "",
    password : ""
  });

  const userSchema = z.object({
    email : z.string().email("Invalid Email"),
    password : z.string().min(8,"Enter atleast 8 Characters")
  })

  const handleChange = (e)=>
  {
    const {name,value} = e.target;
    setUser({...user,[name]:value});
    
  }
  const handlesumbit = (e) =>
  {
    e.preventDefault();
    const data = userSchema.safeParse(user);
    if(data.success)
    {
      alert("Login Successfull✔️");
      console.log(user);
    }
    else{
      alert(data.error)
    }

  }


  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("");

  const handleSumbit = (e)=>
  {
    e.preventDefault()
    if(email == "abdul@gmail.com" && password == "12345")
    {
      setMessage("Login Successfull");
    }
    else{
      setMessage("Invalid Login");
    }
  }
  return (
    <div>
        <form onSubmit={(e)=>handleSumbit(e)}> 
            <lable >Email : </lable>
            <input type="email" 
            placeholder = "Enter the Email"
            name = 'email' 
            value = {user.email}
            onChange={(e)=> handleChange(e)}
            />
            <br />
            <lable>Password : </lable>
            <input type="password" 
            placeholder = "Enter the password"
            name = 'password'
            value = {user.password}
            onChange={(e)=>handleChange(e)}/>
            <br />
            <button type='submit'>Submit</button>
        </form>

    </div>

  )
}

export default Login