import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import PageHeading from '../components/PageHeading';

export default function CartPage() {
  const navigate = useNavigate();
  const { cartItems, subtotal, error, updateCartItem, removeFromCart, clearCart } = useCart();
  const [isClearing, setIsClearing] = useState(false);

  const tax = subtotal * 0.08; // 8% tax
  const shipping = cartItems.length > 0 ? 10.99 : 0;
  const total = subtotal + tax + shipping;

  const handleQuantityChange = async (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    await updateCartItem(productId, newQuantity);
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      setIsClearing(true);
      await clearCart();
      setIsClearing(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <PageHeading
            title="Shopping Cart"
            description="Your cart is empty"
          />

          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg mb-6">
              Looks like you haven't added any items to your cart yet.
            </p>
            <button
              onClick={() => navigate('/products')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <PageHeading
          title="Shopping Cart"
          description={`${cartItems.length} item${cartItems.length !== 1 ? 's' : ''} in your cart`}
        />

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {cartItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`border-b last:border-b-0 ${index === 0 ? '' : 'border-t'}`}
                >
                  <div className="p-6">
                    {item.product ? (
                      <div className="flex flex-col sm:flex-row gap-4">
                        {/* Product Image */}
                        <button
                          onClick={() => navigate(`/products/${item.productId}`)}
                          className="shrink-0 w-full sm:w-24 h-24 bg-gray-200 rounded-lg overflow-hidden hover:opacity-80 transition"
                        >
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover cursor-pointer"
                          />
                        </button>

                        {/* Product Details */}
                        <div className="grow">
                          <button
                            onClick={() => navigate(`/products/${item.productId}`)}
                            className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition text-left"
                          >
                            {item.product.name}
                          </button>
                          <p className="text-gray-600 text-sm mt-1">
                            Price: ${item.product.price.toFixed(2)}
                          </p>
                          <p className="text-gray-600 text-sm">
                            Stock Available: {item.product.stock}
                          </p>

                          {/* Quantity Controls */}
                          <div className="mt-4 flex items-center gap-3">
                            <span className="text-sm text-gray-600">Quantity:</span>
                            <div className="flex items-center border border-gray-300 rounded-lg">
                              <button
                                onClick={() =>
                                  handleQuantityChange(item.productId, item.quantity - 1)
                                }
                                className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                              >
                                −
                              </button>
                              <input
                                type="number"
                                min="1"
                                max={item.product.stock}
                                value={item.quantity}
                                onChange={(e) =>
                                  handleQuantityChange(
                                    item.productId,
                                    parseInt(e.target.value) || 1
                                  )
                                }
                                className="w-12 text-center border-0 focus:ring-0"
                              />
                              <button
                                onClick={() =>
                                  handleQuantityChange(item.productId, item.quantity + 1)
                                }
                                disabled={item.quantity >= item.product.stock}
                                className="px-3 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Price and Remove */}
                        <div className="flex flex-col sm:items-end justify-between">
                          <div>
                            <p className="text-xl font-bold text-gray-900">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </p>
                            <p className="text-sm text-gray-600">
                              ${item.product.price.toFixed(2)} each
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.productId)}
                            className="mt-4 sm:mt-0 text-red-600 hover:text-red-800 font-semibold transition"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-600">Product information unavailable</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping Button */}
            <button
              onClick={() => navigate('/products')}
              className="mt-4 text-blue-600 hover:text-blue-800 font-semibold"
            >
              ← Continue Shopping
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4 border-b pb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-4 mb-6">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition mb-3">
                Proceed to Checkout
              </button>

              <button
                onClick={handleClearCart}
                disabled={isClearing}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
              >
                {isClearing ? 'Clearing...' : 'Clear Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
