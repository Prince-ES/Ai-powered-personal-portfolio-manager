import axios from 'axios';
import {api} from './api.js'
import { createContext } from "react";

export const AuthContext = createContext(null);

export async function signUp(username, email, password){
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/signup`,{
                    username,
                    email,
                    password,
                });

    return response;
}

export async function logIn(email, password){
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`,{
                    email,
                    password
                },{withCredentials:true});
    return response;
}

export async function getAccessToken(){
    const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/refresh`,{}, {withCredentials:true});
    return response;
}

export async function logOut(){
    const response = await api.post('/auth/logout',{},{withCredentials:true});
    return response;
}