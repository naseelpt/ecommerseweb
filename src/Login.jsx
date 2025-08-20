import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';


function Login() {
     const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showError, setShowErrors] = useState(false);

      const navigate = useNavigate();

  

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleLogin = () => {
    setShowErrors(true);

    const emailValid = isValidEmail(email);
    const passwordValid = password.length >= 8;

    if (!email || !password || !emailValid || !passwordValid) {
      console.log('Validation errors occurred');
      return;
    }

    console.log('Email:', email);
    console.log('Password:', password);

    alert("Success");
    navigate("/")

  };


  return (
    <>



     

 
     

      <div className="flex items-center bg-amber-400 justify-center h-screen">

      

      <div className="bg-amber-100 rounded-2xl">

        <div className="p-10 grid gap-3  ">

          <div>
            <label htmlFor="email"></label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="text" placeholder="email" className="w-72 h-8 border border-amber-400 px-5" />
          </div>

         { showError && !email && (<h1 className="text-red-400">please enter your email</h1>)}

          {showError && email && !isValidEmail(email)  && (<h1 className="text-red-400">this email is valid</h1>)}  



          <div>
            <label htmlFor="email"></label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="text" placeholder="password" className="w-72 h-8 border border-amber-400 px-5" />
          </div>
           
          {showError && !password && ( <h1 className="text-red-400">please enter your password</h1>)}

          {showError && password && password.length < 8 && ( <h1 className="text-red-400">password must be 8 charecter</h1>)}


         <div className="bg-blue-600 text-white "> <button onClick={handleLogin} className="h-8 ps-30 ">Search</button></div>

        </div>


      </div>
      </div>


   
 
    
    
    
    
    </>
  )
}

export default Login