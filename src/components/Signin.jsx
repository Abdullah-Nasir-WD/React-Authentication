import { useState, useEffect } from "react";


function SignIn () {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // ⭐ DEFAULT WELCOME MESSAGE
  useEffect(() => {
    setMessage("Dont have an account So first signup now!");
  }, []);

  function handleLogin(e) {
    e.preventDefault();

    if (!name && !email && !password) {
      setMessage("Please fill all the fields!");
      return
    }

    // if (name) {
    //   return
    // }

    if (!email) {
      setMessage("Please enter your email!");
      return;
    }

    if (!password) {
      setMessage("Please enter your password!");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let emailUser = users.find((u) => u.email === email);

    let passUser = users.find((u) => u.password === password);


    if (emailUser && emailUser.password !== password) {
      setMessage("Invalid Password ");
      return;
    }

    if (passUser && passUser.email !== email) {
      setMessage("Invalid email ");
      return;
    }

    // email + password match
    let foundUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      setMessage(`Login Successful! "${foundUser.name}"`);    
      
      // Reset Inputs
      setName("");
      setEmail("");
      setPassword("");
      
      return;
    }

    // Case 4: Nothing matches (both wrong)
    setMessage("This account does not exist");

  }

  return (
    <>
      <form className="items-center text-center" onSubmit={handleLogin}>

        <p className="my-4 text-[#ffffff]">{message}</p>

        <label className="hover:text-[#00f2ff]">Email:</label>
        <input
          type="email"
          placeholder="Enter your email"
          className="border m-2 ml-10 sm:ml-2.5 md:ml-10 py-1 px-3 hover:border-[#00f2ff] focus:border-2 focus:border-[#00f2ff] focus:outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <label className="hover:text-[#00f2ff]">Password:</label>
        <input
          type="password"
          placeholder="Enter your password"
          className="border m-2 ml-2.5 py-1 px-3 hover:border-[#00f2ff] focus:border-2 focus:border-[#00f2ff] focus:outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />

        <div className="text-center">
          <button type="submit" className="border mt-7 py-1 px-5 pb-2 cursor-pointer hover:border-black hover:bg-[#00f2ff] focus:bg-[#00f2ff] focus:outline-none text-white">SignIn</button>
        </div>

      </form>

    </>
  );
}

export default SignIn;