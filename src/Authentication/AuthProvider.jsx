import { useEffect, useState } from "react";
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../Firebase/firebase.config';
import { AuthContext } from './AuthContext';

const AuthProvider = ({children}) => {
    
    const provider = new GoogleAuthProvider();

    const [user , setUser] = useState(null);
    const [loading , setLoading] = useState(true);


    // register with email and password
    const handleRegister = (email,password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password);
    }

    // register with google
    const handleGoogleAuth = () => {
        return signInWithPopup(auth,provider);
    }

    // login with email and password
    const handleLogin = (email,password) => {
        return signInWithEmailAndPassword(auth,email,password);
    }

    // update profile
    const handleUpdateProfile = (updateData) => {
        return updateProfile(auth.currentUser,updateData);
    }

    // logout
    const handleLogout = () => {
        return signOut(auth);
    }

    // setting up an observer
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth,(currentUser) => {
            setUser(currentUser);
            setLoading(false);
        })

        return () => {
            unsubscribe();
        }
    },[])


    const userInfo = {
        handleRegister,
        handleGoogleAuth,
        handleUpdateProfile,
        handleLogin,
        handleLogout,
        user,
        setUser,
        loading,setLoading,
    }

    return (
        <AuthContext.Provider value={userInfo}>
            {
                children
            }
        </AuthContext.Provider>
    )
}

export default AuthProvider;