import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import Form from "../components/Form/Form"
import useFetch from '../hooks/useFetch';
import { useUserContext } from '../context/UserContext';

const Register = () => {
  const { data: userData, loading, error, post, hideError } = useFetch()
  const { login } = useUserContext()
  const navigate = useNavigate()

  const handleRegister = (data) => {
    hideError()
    post('/api/register', data.objectData)
  }

  useEffect(() => {
    if(userData) {
      login(userData)
      navigate('/app/dashboard')
    }
  }, [userData, login, navigate])

  return (
    <div className="md:w-1/2 flex items-center justify-center p-8 bg-gray-800">
      <div className="w-full max-w-md">
        {/* Tabs */}
        <div className="flex border-b border-gray-700 mb-8">
          <Link to={"/auth/login"}
            className='py-3 px-6 font-medium text-gray-400 hover:text-indigo-400'
          >
            Login
          </Link>
          <Link to={"/auth/register"}
            className='py-3 px-6 font-medium text-indigo-400 border-b-2 border-indigo-400 '
          >
            Sign Up
          </Link>
        </div>

        <div className="space-y-6">
          <Form
            loadSchema="/data/register_form_schema.json"
            onSubmit={handleRegister}
            onChange={hideError}
          >

            <div className="flex items-center">
              <input
                id="terms"
                type="checkbox"
                name='terms'
                className="h-4 w-4 text-indigo-500 focus:ring-indigo-500 border-gray-700 rounded bg-gray-700"
                required
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-gray-300">
                I agree to the{' '}
                <a href="#" className="text-indigo-400 hover:text-indigo-300">
                  Terms
                </a>{' '}
                and{' '}
                <a href="#" className="text-indigo-400 hover:text-indigo-300">
                  Privacy Policy
                </a>
              </label>
            </div>

            {error && <div className='text-red-500 mt-4'>{error.error}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors"
            >
              {loading ? "Loading..." : "Create account"}
            </button>
          </Form>

        </div>

          {/* <form  className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="first-name" className="block text-sm font-medium text-gray-300 mb-1">
                  First name
                </label>
                <input
                  type="text"
                  id="first-name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="John"
                  required
                />
              </div>
              <div>
                <label htmlFor="last-name" className="block text-sm font-medium text-gray-300 mb-1">
                  Last name
                </label>
                <input
                  type="text"
                  id="last-name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Doe"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-gray-300 mb-1">
                Email address
              </label>
              <input
                type="email"
                id="signup-email"
                className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="signup-password" className="block text-sm font-medium text-gray-300 mb-1">
                Password
              </label>
              <input
                type="password"
                id="signup-password"
                className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="••••••••"
                required
              />
              <p className="mt-1 text-xs text-gray-400">Must be at least 8 characters</p>
            </div>
            <div className="flex items-center">
              <input
                id="terms"
                type="checkbox"
                name='terms'
                className="h-4 w-4 text-indigo-500 focus:ring-indigo-500 border-gray-700 rounded bg-gray-700"
                required
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-gray-300">
                I agree to the{' '}
                <a href="#" className="text-indigo-400 hover:text-indigo-300">
                  Terms
                </a>{' '}
                and{' '}
                <a href="#" className="text-indigo-400 hover:text-indigo-300">
                  Privacy Policy
                </a>
              </label>
            </div>
            <button
              type="submit"
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors"
            >
              Create account
            </button>
          </form> */}
    
      </div>
    </div>
  );
}

export default Register;
