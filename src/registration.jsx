import React, {useState} from "react";

export default function Registration(){
    const[isLogin, setIsLogin] = useState(true);
    const[loginEmail, setLoginEmail] = useState("")
    const[loginPassword, setLoginPassword] = useState("")
    const[firstName, setFirstName] = useState("")
    const[lastName, setLastName] = useState("")
    const[gender, setGender] = useState("")
    const[signupEmail, setSignupEmail] = useState("")
    const[SignupPassword, setSignupPassword] = useState("")
    const[confirmPassword, setConfirmPassword] = useState("")
    const[error, setError] = useState("")

    const handleSignup = () => {
        if(SignupPassword != confirmPassword){
            setError('passwords do not match')
            return;
        }
     
    }

    return(
    <>
    <div className="container">
        <div className="form-container">
            <div className="form-toggle">
                <button className={ isLogin? 'active' : ""} onClick={()=>setIsLogin(true)}>LogIn</button>
                <button className={ !isLogin ? 'active' : ""} onClick={()=>setIsLogin(false)}>SignIn</button>
            </div>

            {isLogin?
             <>
             <h1>LOGIN</h1>
             <div className="form">
             <input type="email" placeholder="email" value={loginEmail} onChange={(e)=>setLoginEmail(e.target.value)}/>
             <input type="password" placeholder="password" value={loginPassword} onChange={(e)=>setLoginPassword(e.target.value)}/>
             <a href='#'>forgot password?</a>
             <button onClick={()=> console.log(loginEmail, loginPassword)}>Login</button>
             <p>Not a member ? <a href="#" onClick={()=>setIsLogin(false)}>SignIn</a></p>
             </div>
             </>

            : <>
            <div className="form">
            <h2>SignUp</h2>
            <input type="First name" placeholder="First name" value={firstName} onChange={(e)=> setFirstName(e.target.value)}/>
            <input type="Last name" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)}/>
            <div className="gender">
                <label> <input type="radio" name="gender" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)}/>Male </label>
                <label><input type="radio" name="gender" value="female" checked={gender === 'female'} onChange={(e)=> setGender(e.target.value)}/>Female</label>
                <label><input type="radio" name="gender" value="other" checked={gender === "other"} onChange={(e)=> setGender(e.target.value)}/>other</label>
            </div>
            <input type="email" placeholder="email" value={signupEmail} onChange={(e)=>setSignupEmail(e.target.value)}/>
            <input type="password" placeholder="password" value={SignupPassword} onChange={(e)=> setSignupPassword(e.target.value)}/>
            <input type="password" placeholder="confirm password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}/>
            <button onClick={()=>console.log(firstName, lastName, gender, signupEmail, SignupPassword, confirmPassword )}>SignIn</button>          
            </div>
            </>
            
            }


        </div>
    </div>
    </>
)
}
    