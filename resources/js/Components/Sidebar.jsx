import React from 'react';
import { Link } from '@inertiajs/react';

export default function Sidebar({ user, role }) {
    const menuItems = {
        admin: [
            { name: 'Dashboard', href: '/admin/dashboard', icon: 'HomeIcon' },
            { name: 'Asesores', href: '/admin/asesores', icon: 'UserGroupIcon' },
            { name: 'Departamentos', href: '/admin/departamentos', icon: 'OfficeBuildingIcon' },
            { name: 'Ventas', href: '/admin/ventas', icon: 'CurrencyDollarIcon' },
            { name: 'Reportes', href: '/admin/reportes', icon: 'ChartBarIcon' },
        ],
        asesor: [
            { name: 'Dashboard', href: '/asesor/dashboard', icon: 'HomeIcon' },
            { name: 'Mis Clientes', href: '/asesor/clientes', icon: 'UserGroupIcon' },
            { name: 'Cotizaciones', href: '/asesor/cotizaciones', icon: 'CalculatorIcon' },
            { name: 'Mis Ventas', href: '/asesor/ventas', icon: 'CurrencyDollarIcon' },
        ],
        cliente: [
            { name: 'Inicio', href: '/cliente/dashboard', icon: 'HomeIcon' },
            { name: 'Departamentos', href: '/cliente/departamentos', icon: 'OfficeBuildingIcon' },
            { name: 'Mis Cotizaciones', href: '/cliente/cotizaciones', icon: 'DocumentTextIcon' },
            { name: 'Mis Reservas', href: '/cliente/reservas', icon: 'BookmarkIcon' },
        ]
    };

    const currentMenu = menuItems[role] || [];

    return (
        <div className="h-screen flex overflow-hidden bg-gray-100">
            <div className="hidden md:flex md:flex-shrink-0">
                <div className="flex flex-col w-64">
                    <div className="flex flex-col h-0 flex-1">
                        <div className="flex-1 flex flex-col overflow-y-auto">
                            <nav className="flex-1 px-2 py-4 bg-white space-y-1">
                                {currentMenu.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}