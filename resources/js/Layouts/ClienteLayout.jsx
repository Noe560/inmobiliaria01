import React from 'react';
import Navbar from '@/Components/Navbar';
import Sidebar from '@/Components/Sidebar';

export default function ClienteLayout({ children, user }) {
    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar user={user} />
            <div className="flex">
                <Sidebar user={user} role="cliente" />
                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}