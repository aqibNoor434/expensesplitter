// src/components/CartDropdown.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, increaseQuantity, decreaseQuantity, selectTotalCost } from '../../features/cart/cartSlice';
import { Trash2, Plus, Minus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CartDropdown = ({ onClose }) => {
    const cartItems = useSelector((state) => state.cart.items);
    const totalCost = useSelector(selectTotalCost);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleCheckout = () => {
        onClose(); // Close the dropdown
        navigate('/cart'); // Navigate to the full cart page
    };

    return (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 z-50">
            <div className="p-4 border-b">
                <h3 className="text-lg font-bold text-gray-900">Your Cart</h3>
                <button onClick={onClose} className="absolute top-2 right-2 text-gray-400 hover:text-gray-600">
                    <X size={20} />
                </button>
            </div>
            {cartItems.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                    Your cart is empty.
                </div>
            ) : (
                <>
                    <ul className="max-h-60 overflow-y-auto divide-y divide-gray-200">
                        {cartItems.map((item) => (
                            <li key={item.id} className="flex p-4 items-center">
                                <img src={item.image} alt={item.name} className="h-12 w-12 rounded-md object-cover" />
                                <div className="ml-3 flex-1">
                                    <div className="flex justify-between text-base font-medium text-gray-900">
                                        <h3>{item.name}</h3>
                                        <p className="ml-4">${item.price.toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center justify-between text-sm mt-1">
                                        <div className="flex items-center space-x-2">
                                            <button onClick={() => dispatch(decreaseQuantity(item.id))} className="text-gray-500 hover:text-gray-700"><Minus size={16} /></button>
                                            <span className="text-gray-700">{item.quantity}</span>
                                            <button onClick={() => dispatch(increaseQuantity(item.id))} className="text-gray-500 hover:text-gray-700"><Plus size={16} /></button>
                                        </div>
                                        <button onClick={() => dispatch(removeItem(item.id))} className="text-red-500 hover:text-red-700">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="border-t p-4">
                        <div className="flex justify-between text-base font-medium text-gray-900">
                            <p>Subtotal</p>
                            <p>${totalCost.toFixed(2)}</p>
                        </div>
                        <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                        <div className="mt-4">
                            <button
                                onClick={handleCheckout}
                                className="w-full flex items-center justify-center rounded-md border border-transparent bg-red-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-red-700"
                            >
                                Checkout
                            </button>
                        </div>
                        <div className="mt-4 flex justify-center text-center text-sm text-gray-500">
                            <p>
                                or{' '}
                                <button
                                    onClick={() => { onClose(); navigate('/'); }}
                                    className="font-medium text-red-600 hover:text-red-500"
                                >
                                    Continue Shopping
                                </button>
                            </p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default CartDropdown;