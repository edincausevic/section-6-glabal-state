import React, { useEffect } from 'react';
import useFetch from '../hooks/useFetch';
import { useUserContext } from '../context/UserContext';
import { Outlet, useNavigate } from 'react-router-dom';
import PageLoader from "../components/loaders/PageLoader"

const Quiz = () => {
    const {data, loading, post} = useFetch()
    const { login, logout, user } = useUserContext()
    const navigate = useNavigate()    

    useEffect(() => {
        
        if(!user) {
            const token = localStorage.getItem('token')

            if(!token) navigate('/auth/login')
            else {
                post('/api/verify_token', {token: token})
            }
        }
    }, [navigate, post, user])

    useEffect(() => {
        
        if(data) {
            if(data.success) {
                login(data.user)
            }else {
                logout()
            }
        }
    }, [data, login, logout])

    if(loading) return <PageLoader/>
    return (
        <div><Outlet/></div>
    )
}

export default Quiz;
