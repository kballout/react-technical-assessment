import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import PageHeading from "../components/PageHeading";
import type { ErrorType, Product, Category } from "../types";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsRes, categoriesRes] = await Promise.all([
          axiosInstance.get("/products"),
          axiosInstance.get("/categories"),
        ]);
        if (productsRes.data.success) {
          setProducts(productsRes.data.data.products || []);
        }
        if (categoriesRes.data.success) {
          setCategories(categoriesRes.data.data || []);
        }
      } catch (err: unknown) {
        const error = err as ErrorType;
        setError(
          error.response?.data?.message ||
            "Failed to load products and categories"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Extract unique tags and categories from products
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    products.forEach(p => p.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags).sort();
  }, [products]);

  // Filter products based on search query and selected filters
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.some(tag => product.tags.includes(tag));

      const matchesCategories =
        selectedCategories.length === 0 ||
        selectedCategories.find(c => c.id === product.categoryId);

      return matchesSearch && matchesTags && matchesCategories;
    });
  }, [products, searchQuery, selectedTags, selectedCategories]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const toggleCategory = (category: Category) => {
    setSelectedCategories(prev =>
      prev.find((c) => c.id === category.id)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedTags([]);
    setSelectedCategories([]);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl text-gray-600">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md">
          <p className="text-red-600 text-center">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <PageHeading
          title="Products"
          description={`Browse our collection of products`}
        />

        {/* Search and Filter Section */}
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-8">
          {/* Search Bar */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Search Products
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search by product name or description..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Filters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tags Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Filter by Tags
              </h3>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {allTags.length > 0 ? (
                  allTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-2 rounded-full text-sm font-medium transition duration-200 ${
                        selectedTags.includes(tag)
                          ? "bg-blue-600 text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      {tag}
                    </button>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">No tags available</p>
                )}
              </div>
            </div>

            {/* Categories Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Filter by Category
              </h3>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {categories.length > 0 ? (
                  categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => toggleCategory(category)}
                      className={`px-3 py-2 rounded-full text-sm font-medium transition duration-200 ${
                        selectedCategories.find(c => c.id === category.id)
                          ? "bg-green-600 text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                      title={category.description}
                    >
                      {category.name}
                    </button>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">
                    No categories available
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Active Filters and Clear Button */}
          {(searchQuery ||
            selectedTags.length > 0 ||
            selectedCategories.length > 0) && (
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {searchQuery && (
                  <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    Search: "{searchQuery}"
                    <button
                      onClick={() => setSearchQuery("")}
                      className="ml-1 font-bold hover:text-blue-600"
                    >
                      ✕
                    </button>
                  </span>
                )}
                {selectedTags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {tag}
                    <button
                      onClick={() => toggleTag(tag)}
                      className="ml-1 font-bold hover:text-blue-600"
                    >
                      ✕
                    </button>
                  </span>
                ))}
                {selectedCategories.map(cat => (
                  <span
                    key={cat.id}
                    className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                  >
                    {cat.name}
                    <button
                      onClick={() => toggleCategory(cat)}
                      className="ml-1 font-bold hover:text-green-600"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
              <button
                onClick={clearFilters}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition duration-200 whitespace-nowrap"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-4 text-gray-600 font-medium">
          Showing {filteredProducts.length} of {products.length} product
          {products.length !== 1 ? "s" : ""}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            {products.length === 0 ? (
              <p className="text-gray-600 text-lg">No products found</p>
            ) : (
              <>
                <p className="text-gray-600 text-lg mb-4">
                  No products match your search or filters
                </p>
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200"
                >
                  Clear Filters
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 cursor-pointer"
                onClick={() => navigate(`/products/${product.id}`)}
              >
                {/* Product Image */}
                <div className="relative pb-64 bg-gray-200 overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover absolute inset-0 hover:scale-105 transition duration-300"
                  />
                  {product.featured && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mt-1">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center mt-3">
                    <div className="flex text-yellow-400">
                      {"★".repeat(Math.floor(product.rating))}
                      {"☆".repeat(5 - Math.floor(product.rating))}
                    </div>
                    <span className="text-sm text-gray-600 ml-2">
                      ({product.reviewCount})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mt-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-gray-900">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.compareAtPrice > product.price && (
                        <span className="text-lg text-gray-500 line-through">
                          ${product.compareAtPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    {product.compareAtPrice > product.price && (
                      <p className="text-sm text-green-600 mt-1">
                        Save $
                        {(product.compareAtPrice - product.price).toFixed(2)}
                      </p>
                    )}
                  </div>

                  {/* Stock Status */}
                  <div className="mt-4">
                    {product.stock > 0 ? (
                      <span className="text-sm text-green-600 font-semibold">
                        In Stock ({product.stock})
                      </span>
                    ) : (
                      <span className="text-sm text-red-600 font-semibold">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  {/* View Details Button */}
                  <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
