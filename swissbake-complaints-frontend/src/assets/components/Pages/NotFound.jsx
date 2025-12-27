import React from 'react';
import { useNavigate } from 'react-router-dom';
import notFoundImage from '../../img/page_not_found_img.png'; // Replace with your vector art file path

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800">
            <img src={notFoundImage} className="w-1/2 max-w-md opacity-80" />
            <div className="text-center">
                {/* <h1 className="text-9xl font-bold text-primary">404</h1> */}
                
                <p className="text-2xl md:text-3xl font-semibold mb-4">Oops! Page not found</p>
                <p className="text-lg mb-8">
                    The page you’re looking for doesn’t exist.
                </p>
                <button
                    onClick={() => navigate(-1)}
                    className="px-6 py-3 bg-primary text-white font-medium text-lg rounded hover:bg-primary-dark transition"
                >
                    Go Back
                </button>
            </div>
        </div>
    );
};

export default NotFound;
