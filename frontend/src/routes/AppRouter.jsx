// src/routes/AppRouter.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ScrollToTop from '../components/ui/ScrollToTop.jsx';

// Import your page components
import LoginPage from '../features/auth/pages/Login';
import RegisterPage from '../features/auth/pages/Register';
import HomePage from '../pages/Home'; // Your main homepage content
import AddProductPage from '../features/products/pages/AddProductPage.jsx'; // Import the AddProductPage
import AddServicePage from '../features/services/pages/AddServices.jsx'; // Import the AddServicePage
import MyProductsPage from "../features/products/pages/MyProduct.jsx";
import ProductDetailsPage from '../features/products/pages/ProductDetailsPage.jsx'; // Import ProductDetailsPage
import BoostProductSetupPage from '../features/products/pages/BoostProductSetupPage.jsx'; // Import the new page
import BoostAdPreviewPage from '../features/products/pages/BoostAdPreviewPage.jsx'; // Import the new page
import MyServicesPage from '../features/services/pages/MyServicesPage.jsx';
import ServiceDetailsPage from '../features/services/pages/ServiceDetailsPage';
import FeedPage from '../features/feed/pages/FeedPage';
import ChatPage from '../features/chat/ChatPage.jsx'; // Import the ChatPage component
import OrdersPage from '../features/orders/pages/OrdersPage.jsx'; // IMPORT THE NEW ORDERS PAGE COMPONENT
import SellerDashboardPage from '../pages/SellerDashboardPage.jsx'; // Import the new SellerDashboardPage
import StatCard from '../components/Dashboard/AnalyticsPage.jsx'
import SubscriptionPage from '../components/Dashboard/SubscriptionPage.jsx'
import WalletDashboard from "../components/Dashboard/WalletDashboard.jsx";

// Import layout components
import NavBar from '../components/common/NavBar'; // NavBar component for navigation
import ProtectedRoute from './ProtectedRoute';

// Import Outlet from react-router-dom
import { Outlet } from 'react-router-dom';
import UpgradeStorePage from '../features/Upgradestore/Upgradestore.jsx'; // Upgrade store page component

/**
 * Main Layout Component
 * This component provides a common layout (e.g., NavBar) for pages.
 * It manages the Register modal's visibility.
 * It now uses `Outlet` to render its child routes.
 */
const MainLayout = () => {
    const { isLoggedIn } = useSelector((state) => state.user);
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const navigate = useNavigate();

    const handleSearchChange = (term) => {
        console.log('Search term changed:', term);
    };

    const handleSearchSubmit = (term) => {
        console.log('Search submitted:', term);
    };

    const handleAccountClick = () => {
        console.log('Account clicked!');
        if (!isLoggedIn) {
            setShowRegisterModal(true);
        } else {
            console.log("Navigate to Store Upgrade page");
            navigate('/store-upgrade');
        }
    };

    

    const handleCameraClick = () => {
        console.log('Camera icon clicked! Implement image search/scanner.');
    };

    const handleLoginClickFromRegister = () => {
        console.log('Login clicked from Register modal!');
        setShowRegisterModal(false);
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <NavBar
                onSearchChange={handleSearchChange}
                onSearchSubmit={handleSearchSubmit}
                onAccountClick={handleAccountClick}
                
                onCameraClick={handleCameraClick}
            />
            <main className="flex-grow p-4 md:p-8">
                <Outlet /> {/* This is where the child routes will be rendered */}
            </main>

            {showRegisterModal && (
                <RegisterPage
                    onClose={() => setShowRegisterModal(false)}
                    onLoginClick={handleLoginClickFromRegister}
                />
            )}
        </div>
    );
};

/**
 * AppRouter Component
 * Defines all the application's routes.
 */
function AppRouter() {
    return (
        <>

            <ScrollToTop />
            <Routes>


                {/* Public Routes */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* MainLayout as a parent route */}
                <Route path="/" element={<MainLayout />}>
                    {/* Child routes that will render within MainLayout's <Outlet /> */}
                    <Route index element={<HomePage />} /> {/* Renders HomePage at the root path "/" */}

                    {/* Protected Routes */}
                    <Route
                        path="store-upgrade"
                        element={
                            <ProtectedRoute>
                                <UpgradeStorePage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="add-product"
                        element={
                            <ProtectedRoute>
                                <AddProductPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="add-service"
                        element={
                            <ProtectedRoute>
                                <AddServicePage />
                            </ProtectedRoute>
                        }
                    />


                    <Route
                        path="statistics"
                        element={
                            <ProtectedRoute>
                                <StatCard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="subscription"
                        element={
                            <ProtectedRoute>
                                <SubscriptionPage />
                            </ProtectedRoute>
                        }
                    />


                    <Route
                        path="my-products"
                        element={
                            <ProtectedRoute>
                                <MyProductsPage />
                            </ProtectedRoute>
                        }
                    />

                    {/* Product Details Page with dynamic productId */}
                    <Route
                        path="my-products/:productId/details"
                        element={
                            <ProtectedRoute>
                                <ProductDetailsPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/my-products/:productId/boost-setup"
                        element={
                            <BoostProductSetupPage />
                        }
                    />

                    <Route path="/my-products/:productId/boost-preview" element={<BoostAdPreviewPage />} />

                    <Route path="/my-services" element={<MyServicesPage />} />
                    <Route path="/my-services/:serviceId/details" element={<ServiceDetailsPage />} />

                    <Route path="/feed" element={<FeedPage />} />


                    {/* Route for the Chat Page */}
                    <Route
                        path="/chat"
                        element={
                            <ProtectedRoute>
                                <ChatPage />
                            </ProtectedRoute>
                        }
                    />

                    {/* Route for the Orders Page */}
                    <Route
                        path="/orders"
                        element={
                            <ProtectedRoute>
                                <OrdersPage />
                            </ProtectedRoute>
                        }
                    />

                    {/* NEW: Route for the Seller Dashboard Page (Settings/Dashboard) */}
                    <Route
                        path="/settings" // You can change this path to '/settings' or anything suitable
                        element={
                            <ProtectedRoute>
                                <SellerDashboardPage />
                            </ProtectedRoute>
                        }

                    />
                    <Route path="wallet/escrow" element={<WalletDashboard type="escrow" />} />
                    <Route path="wallet/shopping" element={<WalletDashboard type="shopping" />} />


                </Route>
            </Routes>
        </>
    );

}

export default AppRouter;
