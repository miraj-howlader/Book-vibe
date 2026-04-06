import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="text-center">
        {/* Big 404 */}
        <h1 className="text-7xl font-extrabold text-red-500 mb-4">404</h1>

        {/* Message */}
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
          Oops! Page not found
        </h2>
        <p className="text-gray-600 mb-6">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition duration-300"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound