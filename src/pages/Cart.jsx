import { useState } from 'react';
import { useCart } from '../state/CartContext';
import { Trash2, Plus, Minus, MessageCircle } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { buildWhatsAppMessage } from '../utils/buildWhatsAppMessage';
import { openWhatsApp } from '../utils/openWhatsApp';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

export default function Cart() {
  const { cart, removeItem, increment, decrement, clearCart } = useCart();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    fulfillment: 'Delivery',
    payment: 'COD',
    notes: '',
  });

  const deliveryCharge = customer.fulfillment === 'Delivery' ? 30 : 0;
  const packagingCharge = 10;
  // const grandTotal = cart.subtotal + deliveryCharge + packagingCharge;
  const grandTotal = cart.subtotal + packagingCharge;

  const validatePhone = (phone) => {
    return /^[6-9]\d{9}$/.test(phone.replace(/\D/g, ''));
  };

  const isValid = customer.name.trim().length >= 2 && validatePhone(customer.phone);

  const handleCheckout = () => {
    if (!isValid) return;

    const message = buildWhatsAppMessage({
      customer,
      cart,
      charges: {
        delivery: deliveryCharge,
        packaging: packagingCharge,
      },
    });

    openWhatsApp(message);
    
    // Save order to localStorage for success page
    localStorage.setItem('lastOrder', JSON.stringify({
      customer,
      cart,
      charges: { delivery: deliveryCharge, packaging: packagingCharge },
      grandTotal,
      timestamp: new Date().toISOString(),
    }));

    clearCart();
    navigate('/success');
  };

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-dark mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Add some delicious items to get started!</p>
            <Link
              to="/menu"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-semibold inline-block"
            >
              Browse Menu
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-dark mb-8">Your Cart</h1>

        {/* Cart Items */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-dark">Item</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-dark">Price</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-dark">Quantity</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-dark">Total</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-dark">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {cart.items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden">
                          <img
                            src={item.img}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold text-dark">{item.name}</h3>
                          <p className="text-sm text-gray-600">{item.desc}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="font-medium">{formatCurrency(item.price)}</span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => decrement(item.id)}
                          className="p-1 rounded hover:bg-gray-100 text-primary"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.qty}</span>
                        <button
                          onClick={() => increment(item.id)}
                          className="p-1 rounded hover:bg-gray-100 text-primary"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="font-semibold text-dark">
                        {formatCurrency(item.price * item.qty)}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700 p-2"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-dark mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatCurrency(cart.subtotal)}</span>
            </div>
            {/* <div className="flex justify-between text-gray-600">
              <span>Delivery</span>
              <span>
                {deliveryCharge > 0 ? formatCurrency(deliveryCharge) : 'N/A'}
              </span>
            </div> */}
            <div className="flex justify-between text-gray-600">
              <span>Serving</span>
              <span>{formatCurrency(packagingCharge)}</span>
            </div>
            <div className="border-t pt-2 flex justify-between text-lg font-bold text-dark">
              <span>Grand Total</span>
              <span className="text-primary">{formatCurrency(grandTotal)}</span>
            </div>
          </div>
        </div>

        {/* Customer Details Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-dark mb-4">Customer Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark mb-2">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={customer.name}
                onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark mb-2">
                Phone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="10-digit mobile number"
                required
              />
              {customer.phone && !validatePhone(customer.phone) && (
                <p className="text-red-500 text-sm mt-1">Please enter a valid 10-digit phone number</p>
              )}
            </div>
            {/* <div>
              <label className="block text-sm font-medium text-dark mb-2">
                Address / Landmark
              </label>
              <textarea
                value={customer.address}
                onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                rows="3"
                placeholder="Enter delivery address or landmark"
              />
            </div> */}
            {/* <div>
              <label className="block text-sm font-medium text-dark mb-2">Mode</label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="Delivery"
                    checked={customer.fulfillment === 'Delivery'}
                    onChange={(e) => setCustomer({ ...customer, fulfillment: e.target.value })}
                    className="mr-2"
                  />
                  Delivery
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="Pickup"
                    checked={customer.fulfillment === 'Pickup'}
                    onChange={(e) => setCustomer({ ...customer, fulfillment: e.target.value })}
                    className="mr-2"
                  />
                  Pickup
                </label>
              </div>
            </div> */}
            <div>
              <label className="block text-sm font-medium text-dark mb-2">Payment Method</label>
              <select
                value={customer.payment}
                onChange={(e) => setCustomer({ ...customer, payment: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="COD">Cash</option>
                <option value="UPI">UPI</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark mb-2">
                Special Notes (Optional)
              </label>
              <textarea
                value={customer.notes}
                onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                rows="2"
                placeholder="Any special instructions..."
              />
            </div>
          </div>
        </div>

        {/* Checkout Button */}
        <button
          onClick={handleCheckout}
          disabled={!isValid}
          className={`w-full py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 transition-colors ${
            isValid
              ? 'bg-primary hover:bg-primary/90 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <MessageCircle className="w-5 h-5" />
          Checkout on WhatsApp
        </button>
      </div>

      <Footer />
    </div>
  );
}

