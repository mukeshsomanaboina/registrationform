import React, { useState } from "react";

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

    // Email pattern check
    const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

    // ---------------- LOGIN VALIDATION ----------------
    const handleLogin = () => {
        if (!loginEmail || !loginPassword){
            setError("Please fill all fields");
            return;
        }

        if(!isValidEmail(loginEmail)){
            setError("Invalid email format");
            return;
        }

        setError("");
        console.log("Login Success:", loginEmail, loginPassword);
    };

    // ---------------- SIGNUP VALIDATION ----------------
    const handleSignup = () => {

        if(!firstName || !lastName || !gender || !signupEmail || !SignupPassword || !confirmPassword){
            setError("All fields are required");
            return;
        }

        if(!isValidEmail(signupEmail)){
            setError("Invalid email format");
            return;
        }

        if(SignupPassword.length < 6){
            setError("Password must be at least 6 characters");
            return;
        }

        if(SignupPassword !== confirmPassword){
            setError("Passwords do not match");
            return;
        }

        setError("");
        console.log("Signup Success:", firstName, lastName, gender, signupEmail);
    };

    return(
    <>
    <div className="container">
        <div className="form-container">
            <div className="form-toggle">
                <button className={ isLogin? 'active' : ""} onClick={()=>{setIsLogin(true); setError("")}}>LogIn</button>
                <button className={ !isLogin ? 'active' : ""} onClick={()=>{setIsLogin(false); setError("")}}>SignUp</button>
            </div>

            {/* ERROR MESSAGE */}
            {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

            {isLogin?
             <>
             <h1>LOGIN</h1>
             <div className="form">
                <input type="email" placeholder="email" value={loginEmail}
                 onChange={(e)=>setLoginEmail(e.target.value)}/>

                <input type="password" placeholder="password" value={loginPassword}
                 onChange={(e)=>setLoginPassword(e.target.value)}/>

                <a href='#'>forgot password?</a>

                <button onClick={handleLogin}>Login</button>

                <p>Not a member ? <a href="#" onClick={()=>setIsLogin(false)}>SignUp</a></p>
            </div>
            </>
            :
            <>
            <div className="form">
            <h2>SignUp</h2>

            <input type="text" placeholder="First name" value={firstName}
             onChange={(e)=> setFirstName(e.target.value)}/>

            <input type="text" placeholder="Last name" value={lastName}
             onChange={(e) => setLastName(e.target.value)}/>

            <div className="gender">
                <label> <input type="radio" name="gender" value="male"
                 checked={gender === "male"} onChange={(e) => setGender(e.target.value)}/> Male </label>

                <label><input type="radio" name="gender" value="female"
                 checked={gender === 'female'} onChange={(e)=> setGender(e.target.value)}/> Female</label>

                <label><input type="radio" name="gender" value="other"
                 checked={gender === "other"} onChange={(e)=> setGender(e.target.value)}/> Other</label>
            </div>

            <input type="email" placeholder="email" value={signupEmail}
             onChange={(e)=>setSignupEmail(e.target.value)}/>

            <input type="password" placeholder="password" value={SignupPassword}
             onChange={(e)=> setSignupPassword(e.target.value)}/>

            <input type="password" placeholder="confirm password" value={confirmPassword}
             onChange={(e)=>setConfirmPassword(e.target.value)}/>

            <button onClick={handleSignup}>SignUp</button>  
            </div>
            </>
            }
        </div>
    </div>
    </>
    )
}
