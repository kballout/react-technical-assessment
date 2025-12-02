import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import { useCart } from "../context/CartContext";
import type { ErrorType, Product } from "../types";

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartSuccess, setCartSuccess] = useState(false);
  const navigate = useNavigate();
  const { addToCart, error: cartError } = useCart();
  const isLoggedIn = !!localStorage.getItem('token');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get(`/products/${id}`);
        
        if (response.data.success) {
          setProduct(response.data.data);
        }
      } catch (err: unknown) {
        const error = err as ErrorType
        setError(error.response?.data?.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl text-gray-600">Loading product...</p>
      </div>
    );
  }
  
  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md">
          <p className="text-red-600 text-center mb-4">
            {error || "Product not found"}
          </p>
          <button
            onClick={() => navigate("/products")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const discount = product.compareAtPrice - product.price;
  const discountPercentage = (
    (discount / product.compareAtPrice) *
    100
  ).toFixed(0);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/products")}
          className="text-blue-600 hover:text-blue-800 font-semibold mb-6"
        >
          ← Back to Products
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-lg shadow-lg p-6">
          {/* Image Section */}
          <div className="flex flex-col">
            {/* Main Image */}
            <div className="relative pb-full bg-gray-200 rounded-lg overflow-hidden mb-4 h-96 flex items-center justify-center">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Image Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2 flex-wrap">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg border-2 overflow-hidden transition ${
                      selectedImage === index
                        ? "border-blue-600"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info Section */}
          <div className="flex flex-col justify-between">
            {/* Title and Rating */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-yellow-400 text-2xl">
                  {"★".repeat(Math.floor(product.rating))}
                  {"☆".repeat(5 - Math.floor(product.rating))}
                </div>
                <span className="text-gray-600">
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price Section */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>
                  {discount > 0 && (
                    <>
                      <span className="text-xl text-gray-500 line-through">
                        ${product.compareAtPrice.toFixed(2)}
                      </span>
                      <span className="text-lg font-bold text-green-600">
                        Save {discountPercentage}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* SKU */}
              <p className="text-gray-600 text-sm mb-6">
                <span className="font-semibold">SKU:</span> {product.sku}
              </p>

              {/* Tags */}
              {product.tags && product.tags.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map(tag => (
                      <span
                        key={tag}
                        className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Stock and Add to Cart Section */}
            <div className="border-t pt-6">
              {/* Stock Status */}
              <div className="mb-6">
                {product.stock > 0 ? (
                  <div>
                    <span className="text-green-600 font-semibold text-lg">
                      ✓ In Stock
                    </span>
                    <p className="text-gray-600 text-sm mt-1">
                      {product.stock} units available
                    </p>
                  </div>
                ) : (
                  <span className="text-red-600 font-semibold text-lg">
                    Out of Stock
                  </span>
                )}
              </div>

              {/* Error Message */}
              {(error || cartError) && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                  {error || cartError}
                </div>
              )}

              {/* Success Message */}
              {cartSuccess && (
                <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded flex justify-between items-center">
                  <span>Item added to cart!</span>
                  <button
                    onClick={() => navigate('/cart')}
                    className="text-green-800 hover:text-green-900 font-semibold underline"
                  >
                    View Cart
                  </button>
                </div>
              )}

              {/* Quantity Selector and Add to Cart */}
              {product.stock > 0 && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity}
                      onChange={e =>
                        setQuantity(
                          Math.min(product.stock, parseInt(e.target.value) || 1)
                        )
                      }
                      className="w-16 text-center border-0 focus:ring-0"
                    />
                    <button
                      onClick={() =>
                        setQuantity(Math.min(product.stock, quantity + 1))
                      }
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>

                  {isLoggedIn ? (
                    <button
                      onClick={async () => {
                        setAddingToCart(true);
                        await addToCart(product.id, quantity);
                        setCartSuccess(true);
                        setTimeout(() => setCartSuccess(false), 4000);
                        setAddingToCart(false);
                      }}
                      disabled={addingToCart}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition duration-200"
                    >
                      {addingToCart ? 'Adding to Cart...' : 'Add to Cart'}
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate('/login')}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
                    >
                      Login to Add to Cart
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Specifications Section */}
        {product.specifications &&
          Object.keys(product.specifications).length > 0 && (
            <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Specifications
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="border-b pb-4">
                    <h3 className="font-semibold text-gray-900 capitalize mb-2">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </h3>
                    <p className="text-gray-700">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
