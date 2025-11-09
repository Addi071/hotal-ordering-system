import { Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft, Download, Printer } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import Footer from '../components/Footer';
import { useEffect, useState } from 'react';
import { downloadBill, printBill } from '../utils/generateBill';

export default function Success() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem('lastOrder');
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    }
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-dark mb-4">No order found</h2>
          <Link
            to="/menu"
            className="text-primary hover:text-primary/80 font-semibold"
          >
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="mb-6">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
          </div>
          <h1 className="text-3xl font-bold text-dark mb-4">Order Placed Successfully!</h1>
          <p className="text-gray-600 mb-8">
            Thank you for your order. We've sent your order details to WhatsApp.
            Our team will confirm your order shortly.
          </p>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
            <h2 className="text-xl font-semibold text-dark mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4">
              <p><span className="font-medium">Customer:</span> {order.customer.name}</p>
              <p><span className="font-medium">Phone:</span> {order.customer.phone}</p>
              {/* {order.customer.address && (
                <p><span className="font-medium">Address:</span> {order.customer.address}</p>
              )}
              {order.customer.fulfillment && (
                <p><span className="font-medium">Mode:</span> {order.customer.fulfillment}</p>
              )} */}
              <p><span className="font-medium">Payment:</span> {order.customer.payment}</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="font-semibold mb-2">Items:</h3>
              <ul className="space-y-1 mb-4">
                {order.cart.items.map((item, idx) => (
                  <li key={item.id} className="text-sm">
                    {idx + 1}) {item.name} x{item.qty} — {formatCurrency(item.price * item.qty)}
                  </li>
                ))}
              </ul>
              <div className="border-t pt-2">
                <p className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(order.cart.subtotal)}</span>
                </p>
                {order.charges.delivery > 0 && (
                  <p className="flex justify-between">
                    <span>Delivery:</span>
                    <span>{formatCurrency(order.charges.delivery)}</span>
                  </p>
                )}
                {order.charges.packaging > 0 && (
                  <p className="flex justify-between">
                    <span>Serving:</span>
                    <span>{formatCurrency(order.charges.packaging)}</span>
                  </p>
                )}
                <p className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>{formatCurrency(order.grandTotal)}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => downloadBill(order)}
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              <Download className="w-5 h-5" />
              Download Bill
            </button>
            <button
              onClick={() => printBill(order)}
              className="inline-flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              <Printer className="w-5 h-5" />
              Print Bill
            </button>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Menu
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

