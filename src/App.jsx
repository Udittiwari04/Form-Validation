import { useState, useMemo } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import Input from './Components/Input.jsx'

function App() {
  const [count, setCount] = useState(0)
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: ""
  })

  const [touched, setTouched] = useState({
    userName: false,
    email: false,
    password: false
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  }

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  }


  function Validate() {
    const { userName, email, password } = formData;
    
    if (!isFormValid) return;
    alert("Form submitted successfully!");
  }

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  const errors = useMemo(() => {
    const e = {};
    if (formData.userName.trim() === "") e.userName = "Username is required";
    if (formData.email.trim() === "") e.email = "Email is required";
    else if (!validateEmail(formData.email)) e.email = "Enter a valid email";
    if (formData.password.trim() === "") e.password = "Password is required";
    else if (formData.password.length < 6) e.password = "Password must be at least 6 characters";
    return e;
  }, [formData]);

  const isFormValid = useMemo(() => {
    return Object.keys(errors).length === 0;
  }, [errors]);


  return (
    <>
      <h1>Form Validation</h1>
      <Input type="text" name="userName" placeholder="Enter your username" value={formData.userName} onChange={handleInputChange} onBlur={handleBlur} />
      {touched.userName && errors.userName && <div className="error">{errors.userName}</div>}

      <Input type="email" name="email" placeholder="Enter the email" value={formData.email} onChange={handleInputChange} onBlur={handleBlur} />
      {touched.email && errors.email && <div className="error">{errors.email}</div>}

      <Input type="password" name="password" placeholder="Enter the password" value={formData.password} onChange={handleInputChange} onBlur={handleBlur} />
      {touched.password && errors.password && <div className="error">{errors.password}</div>}

      <button onClick={Validate} disabled={!isFormValid}>Submit</button>
    </>
  )
}

export default App
