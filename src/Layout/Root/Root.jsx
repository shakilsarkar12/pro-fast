import React from 'react';
import Navbar from '../../Componets/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../Componets/Footer/Footer';

const Root = () => {
    return (
        <div>
            <Navbar />
            <div className='mt-10 min-h-screen'>
            <Outlet />
            </div>
            <Footer/>
        </div>
    );
};

export default Root;