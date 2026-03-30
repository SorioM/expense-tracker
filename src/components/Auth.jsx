
import { auth, googleProvider } from '../config/firebase'
import { onAuthStateChanged } from "firebase/auth";
import {createUserWithEmailAndPassword, signInWithPopup, signOut} from "firebase/auth"
import { useState } from 'react'
import { useNavigate  } from 'react-router-dom'
import { useEffect } from 'react'
import '../resources/auth.css'
import logo from '../assets/images/expenseLogo2.png'
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";


function Auth() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    console.log(auth?.currentUser?.photoURL)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                navigate("/dashboard");
            }
        });
        return () => unsubscribe();
  } , []);

    const signIn = async () => {

        try{
            const result =await createUserWithEmailAndPassword(auth, email, password);
            navigate("/dashboard", {state: {email: result.user.email}});
        }catch (error) {
            console.log(error)
        }
    };

    const signInWithGoogle = async () => {

        try{
            console.log('Signing in with Google...')
            const result = await signInWithPopup(auth, googleProvider);
            navigate("/dashboard", {state: {user: result.user}});
            
            
        }catch (error) {
            console.log(error)
        }
    };

    const logout = async () => {

        try{
            await signOut(auth);
        }catch (error) {
            console.log(error)
        }
    };

  return (
    <>
        {/* <div className='d-flex align-items-center justify-content-center p-4' style={{height: "100%"}}>
            <div className="container-fluid w-100 m-auto" style={{maxWidth: "500px"}}>
                <form>
                    <h1 className='h3 mb-3 fw-normal'>Login</h1>

                    <div className="form-floating">
                        <input type="text" className='form-control' placeholder='Email address' id='email' onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="form-floating">
                        <input type="password" className='form-control' placeholder='Password' id='password' onChange={(e) => setPassword(e.target.value)} />
                    </div>

                    <button className='btn btn-primary w-100 mt-3' type="button" onClick={signIn}>Login</button>
                    <button className='btn btn-outline-primary w-100 mt-1' type="button" onClick={signInWithGoogle}>Sign In With Google</button>
                    <button className='btn btn-outline-danger w-100 mt-1' onClick={logout}>Logout</button>
                </form>
                
            </div>
            
        </div> */}

        <div className="flex h-screen flex-col justify-center items-center px-6 py-12 ">
            <div className="flex flex-col flex-column justify-center  items-start  mb-3 sm:mx-auto sm:w-full sm:max-w-sm">
                <img
                    alt="Your Company"
                    src={logo}
                    className="mx-auto h-10 w-auto"
                />
                <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
                    Sign in to your account
                </h2>
            </div>

            <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
                <form action="#" method="POST" className="space-y-6">
                    <div>
                    <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                        Email address
                    </label>
                    <div className="mt-2">
                        <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="block w-full rounded-md bg-white px-3 py-1.5 h-10 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                        onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    </div>

                    <div className="mt-4">
                        <div className="flex items-center justify-between">
                            <label htmlFor="password" className="block text-sm/6 font-medium text-gray-900">
                            Password
                            </label>
                            <div className="text-sm">
                            <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">
                                Forgot password?
                            </a>
                            </div>
                        </div>
                        <div className="mt-2">
                            <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            autoComplete="current-password"
                            className="block w-full rounded-md bg-white px-3 py-1.5 h-10 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                            onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className='mb-0'>
                        <button
                            type="submit"
                            className="flex w-full justify-center items-center rounded bg-indigo-600 px-3 py-1.5  h-10 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            onClick={signIn}
                        >
                            Sign in
                        </button>
                    </div>
                    
                    <p className="text-center text-sm/6 text-gray-500  mb-5 mt-3">
                        Doesn't have an account yet?{' '}
                        <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">
                        Sign up here
                        </a>
                    </p>
                </form>
            </div>

            <div className="flex justify-center items-center my-2 sm:mx-auto sm:w-full sm:max-w-sm">
                <hr className="flex-grow border-t border-gray-300" />
                <span className="mx-4 text-sm/6 text-gray-500">Or continue with</span>
                <hr className="flex-grow border-t border-gray-300" />
            </div>

            <div className="flex justify-center items-center mt-3 gap-2 sm:mx-auto sm:w-full sm:max-w-sm">
                <button
                    type="button"
                    className="flex w-full justify-center items-center gap-2 rounded bg-white px-3 py-1.5 h-10 text-sm/6 font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer"
                    onClick={signInWithGoogle}
                >
                    <FcGoogle size={20} />
                    <span className="text-gray-800">Google</span>
                </button>
                <button
                    type="button"
                    className="flex w-full justify-center items-center gap-2 rounded bg-white px-3 py-1.5 h-10 text-sm/6 font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer"
                    // onClick={signInWithApple}
                >
                    <FaApple size={20} />
                    <span className="text-gray-800">Apple</span>
                </button>
            </div>
      </div>

      
    </>
    
  )
}
export default Auth