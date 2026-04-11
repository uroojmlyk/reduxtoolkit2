'use client'

import { categoryData } from "@/lib/slices/counterSlice";
import axios from "axios";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Page = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [globalError, setglobalError] = useState({ emailError: false, passwordError: false })
  const dispatch = useDispatch()
  const state=useSelector((state:any)=>state?.counter?.value?.data)
  console.log(state,'state')
  const emailOnchangeFunc = (e: any) => {
    setEmail(e.target.value)
    if (email !== '') {
      setglobalError({ ...globalError, emailError: false })
    }
  }

  const passwordOnchangeFunc = (e: any) => {
    setPassword(e.target.value)
  }

  const onsubmitFunc = async (e: any) => {
    e.preventDefault()
    if (email === '') {
      setglobalError({ ...globalError, emailError: true })
    }
    try {
      const data = { email, password }
      const response = await axios.post('http://localhost:4000/login', data)
      console.log(response.data, 'response')
      dispatch(categoryData(response?.data))
    } catch (error) {

    }

  }

  console.log(globalError, 'globalError')

  return (
    <div className="w-full h-screen flex items-center justify-center p-10">
      <form onSubmit={(e) => onsubmitFunc(e)} className="flex p-10 flex-col gap-10 border rounded-lg shadow-2xl">
        <input type='text' placeholder="Enter your email" onChange={(e) => emailOnchangeFunc(e)} />
        {globalError.emailError && <p className="text-white">Enter your email</p>}
        <input type='password' placeholder="Enter your email" onChange={(e) => passwordOnchangeFunc(e)} />
        <button type='submit' className="cursor-pointer border border-white">Login</button>
      </form>
    </div>
  );
};

export default (Page);










