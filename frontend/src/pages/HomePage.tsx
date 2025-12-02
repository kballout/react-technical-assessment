export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Section */}
      <section className="bg-white py-20 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Welcome to the Marketplace Demo
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            A simple marketplace where you can browse products, view details,
            and manage your shopping cart.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href="/products"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
            >
              Browse Products
            </a>
            <a
              href="/login"
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition"
            >
              Login
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          What You Can Do
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">
              🔐 Login & Authentication
            </h3>
            <p className="text-gray-600 text-sm">
              Log in using test credentials, authenticate through the backend,
              and access protected features using JWT tokens.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">🛍️ View Products</h3>
            <p className="text-gray-600 text-sm">
              Browse all products from the API, view pricing, and explore
              product details.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">🛒 Shopping Cart</h3>
            <p className="text-gray-600 text-sm">
              Add items to your cart, adjust quantities, and prepare your
              selections for checkout.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Start / Demo Credentials */}
      <section className="bg-blue-50 border-t py-14">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Start</h2>
          <p className="text-gray-700 mb-6">
            Use the demo account below to log in and explore the marketplace.
          </p>

          <div className="inline-block bg-white p-5 rounded-lg shadow-md text-left">
            <p className="text-sm text-gray-700">
              <strong>Email:</strong> john.doe@example.com
            </p>
            <p className="text-sm text-gray-700">
              <strong>Password:</strong> password123
            </p>
          </div>

          <div className="mt-8">
            <a
              href="/login"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
            >
              Login to Get Started
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
