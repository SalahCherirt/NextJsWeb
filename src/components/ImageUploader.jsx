/*
"use client"
import { useState } from "react"
import axios from "axios"
import Image from "next/image";
import Link from "next/link";

export default function ImageUploader() {

  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");

  const uploadImage = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const form = new FormData();
    form.append('file', file[0]); // تأكد أنك ترسل أول ملف فقط
    form.append('upload_preset', 'SalahCh'); // اسم الإعداد المسبق في Cloudinary

    try {
      const r = await axios.post("https://api.cloudinary.com/v1_1/dtcdgjn5n/upload", form);
      setUrl(r.data.secure_url);
    } catch (error) {
      console.error('Upload Error:', error.response?.data || error.message);
    }
  }
  

  return (
    <>
    <div>
      <header
      className="fixed inset-x-0 top-0 z-30 mx-auto w-full max-w-screen-md border border-gray-100 bg-white/80 py-3 shadow backdrop-blur-lg md:top-6 md:rounded-3xl lg:max-w-screen-lg"
    >
      <div className="px-4">
        <div className="flex items-center justify-between">
      
          <div className="flex shrink-0">
            <Link aria-current="page" className="flex items-center" href="/">
              <img
                className="h-7 w-auto"
                src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
                alt="Logo"
              />
              <p className="sr-only">Website Title</p>
            </Link>
          </div>

        
          <div className="hidden md:flex md:items-center md:justify-center md:gap-5">
            <Link
              aria-current="page"
              className="inline-block rounded-lg px-2 py-1 text-sm font-medium text-gray-900 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900"
              href="#"
            >
              How it works
            </Link>
            <Link
              className="inline-block rounded-lg px-2 py-1 text-sm font-medium text-gray-900 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900"
              href="#"
            >
              Pricing
            </Link>
          </div>

        
          <div className="flex items-center justify-end gap-3">
            <Link
              className="hidden items-center justify-center rounded-xl bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 transition-all duration-150 hover:bg-gray-50 sm:inline-flex"
              href="/login"
            >
              Sign in
            </Link>

            <Link
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              href="/login"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </header>
    </div>
   <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 pt-16">
  <div className="sm:mx-auto sm:w-full sm:max-w-sm">
    <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth="1.5" 
    stroke="currentColor" 
    className="mx-auto h-15 w-auto text-gray-50 bg-indigo-600 rounded-full m-9 ">
    <path 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
    </svg>
    <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-gray-900">Sign in to your account</h2>
  </div>

  <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
    <form className="space-y-6" action="#" method="POST">
 
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-900">Email address</label>
        <div className="mt-2">
          <input type="email" name="email" id="email" autoComplete="email" required className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600 sm:text-sm" />
        </div>
      </div>


      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-sm font-medium text-gray-900">Password</label>
          <div className="text-sm">
            <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">Forgot password?</a>
          </div>
        </div>
        <div className="mt-2">
          <input type="password" name="password" id="password" autoComplete="current-password" required className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600 sm:text-sm" />
        </div>
      </div>

      <div>
        <label htmlFor="fileUpload" className="block text-sm font-medium text-gray-900">Upload Image or Video</label>
        <div className="mt-2">
          <input
            type="file"
            id="fileUpload"
            className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600 sm:text-sm"
            onChange={e => setFile(e.target.files)}
          />
        </div>
      </div>

      <div>
        <button
          type="button"
          onClick={uploadImage}
          className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600"
        >
          Upload!
        </button>
      </div>

      <div>
        <button type="submit" className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600">Sign in</button>
      </div>
    </form>

    {url && (
      <div className="mt-6 flex justify-center">
        <img src={url} alt="Uploaded photo" className="w-32 h-40 object-cover rounded-md" />
      </div>
    )}


    <p className="mt-10 text-center text-sm text-gray-500">
      Not a member? <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">Start a 14 day free trial</a>
    </p>
  </div>
</div>
</>
)
}
*/
/*
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
export default function ImageUploader() {
  return (
    <>
    <div className='container mx-auto p-6'>
      <div className='flex items-center justify-between'>
      <div>
      <Image
       src="/img/img.png"  
       width={260}
       height={60}
       alt="Picture of the author"
      /> 
      </div>
      <div className="hidden md:flex space-x-6 items-center ">
      <Link href="/" className='text-slate-700 hover:text-slate-500'>Portfolio</Link>
      <Link href="/" className='text-slate-700 hover:text-slate-500'>About</Link>
      <Link href="/" className='text-slate-700 hover:text-slate-500'>Social </Link>
      <Link href="/" className='text-slate-700 hover:text-slate-500'>Contact </Link> 
      <button className='bg-orange-500 hover:bg-slate-900 text-white p-3 rounded-full'>Call Me</button>
      </div>
    </div>
    </div>
    <section>
      <div className="container flex flex-col-reverse md:flex-row mx-auto space-x-5 px-6">
          <div className='md:w-1/2 flex flex-col justify-center space-y-5 py-6 text-center md:text-left'>
      <h1 className='font-bold text-3xl md:text-5xl'>Rapidly build modern websites without ever leaving your HTML.</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem quas culpa quae iure incidunt quam, beatae adipisci! Mollitia, aperiam ullam!</p>
      <Link href='/' className='py-2 px-6 bg-orange-500 rounded-full self-start text-white hover:bg-slate-900'>Get Started</Link>
      </div>
      <div className='md:w-1/2'>
      <Image
      src="img/unc.svg"
      width={560}
      height={240}
      alt='hero'
      />
      </div>
      
      </div>
    </section>
    </>
  )
}
  */
 import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
 export default function ImageUploader() {
   return (
     <div className="w-full h-full absolute bg-gradaient-to-r from-blue-400 to-emerald-400">
       <header className="flex justify-between items-center text-black py-6 px-8 md:px-32 bg-white drop-shadow-md">
        <a href="#">
          LOGO
        </a>
        <ul className="hidden xl:flex items-center gap-12 font-semibold text-base">
          <li className="hover:bg-sky-400 hover:text-white rounded-md transition-all ">Home</li>
          <li className="hover:bg-sky-400 hover:text-white rounded-md transition-all ">Products</li>
          <li className="hover:bg-sky-400 hover:text-white rounded-md transition-all ">Explore</li>
          <li className="hover:bg-sky-400 hover:text-white rounded-md transition-all ">Contact</li>
        </ul>
    <div className="relative hidden md:flex items-center gap-3 p-2">
      {/* أيقونة البحث داخل الحقل */}
      <MagnifyingGlassIcon className="absolute left-4 h-5 w-5 text-gray-500" />

      {/* حقل البحث */}
      <input
        type="text"
        placeholder="Search..."
        className="w-full py-2 pl-12 pr-4 rounded-xl border-2 border-blue-300 focus:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
      />
    </div>
       </header>
     </div>
   )
 }
 
