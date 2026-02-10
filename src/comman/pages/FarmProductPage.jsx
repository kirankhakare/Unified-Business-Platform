// src/pages/FarmProductsPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaFilter, FaShoppingCart, FaLeaf, FaStar, FaTruck, FaSeedling, FaTag, FaSortAmountDown, FaFire } from 'react-icons/fa';
import { MdLocalOffer, MdVerified, MdOutlineRefresh } from 'react-icons/md';

const FarmProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Mock product data
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: 'Organic Tomatoes',
        category: 'Vegetables',
        subCategory: 'Fresh Vegetables',
        price: 120,
        originalPrice: 150,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400',
        rating: 4.5,
        reviews: 128,
        farmer: 'Green Valley Farms',
        location: 'Pune, Maharashtra',
        inStock: true,
        delivery: 'Free delivery',
        tags: ['Organic', 'Fresh', 'Local'],
        description: 'Fresh organic tomatoes grown without pesticides'
      },
      {
        id: 2,
        name: 'Alphonso Mangoes',
        category: 'Fruits',
        subCategory: 'Seasonal Fruits',
        price: 350,
        originalPrice: 400,
        unit: 'dozen',
        image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w-400',
        rating: 4.8,
        reviews: 256,
        farmer: 'Mango Orchards',
        location: 'Ratnagiri, Maharashtra',
        inStock: true,
        delivery: 'Free delivery',
        tags: ['Premium', 'Seasonal'],
        description: 'Premium Alphonso mangoes, also known as Hapus'
      },
      {
        id: 3,
        name: 'Basmati Rice',
        category: 'Grains',
        subCategory: 'Rice & Cereals',
        price: 85,
        originalPrice: 100,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
        rating: 4.3,
        reviews: 89,
        farmer: 'Paddy Fields',
        location: 'Dehradun, Uttarakhand',
        inStock: true,
        delivery: '₹30 delivery',
        tags: ['Premium', 'Aromatic'],
        description: 'Premium quality basmati rice with long grains'
      },
      {
        id: 4,
        name: 'Fresh Cow Milk',
        category: 'Dairy',
        subCategory: 'Milk Products',
        price: 60,
        originalPrice: 70,
        unit: 'liter',
        image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400',
        rating: 4.6,
        reviews: 342,
        farmer: 'Dairy Delight',
        location: 'Gurgaon, Haryana',
        inStock: true,
        delivery: 'Free delivery',
        tags: ['Fresh', 'Pasteurized'],
        description: 'Fresh cow milk, pasteurized and homogenized'
      },
      {
        id: 5,
        name: 'Broccoli',
        category: 'Vegetables',
        subCategory: 'Fresh Vegetables',
        price: 80,
        originalPrice: 100,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=400',
        rating: 4.2,
        reviews: 67,
        farmer: 'Organic Farms',
        location: 'Bengaluru, Karnataka',
        inStock: true,
        delivery: 'Free delivery',
        tags: ['Organic', 'Fresh'],
        description: 'Fresh broccoli, rich in nutrients and vitamins'
      },
      {
        id: 6,
        name: 'Strawberries',
        category: 'Fruits',
        subCategory: 'Berries',
        price: 250,
        originalPrice: 300,
        unit: 'box',
        image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400',
        rating: 4.7,
        reviews: 189,
        farmer: 'Berry Farms',
        location: 'Mahabaleshwar, Maharashtra',
        inStock: true,
        delivery: '₹50 delivery',
        tags: ['Fresh', 'Sweet'],
        description: 'Fresh strawberries, sweet and juicy'
      },
      {
        id: 7,
        name: 'Wheat Flour',
        category: 'Grains',
        subCategory: 'Flour',
        price: 45,
        originalPrice: 55,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1568559939536-ff1c55923900?w=400',
        rating: 4.1,
        reviews: 156,
        farmer: 'Grain Mills',
        location: 'Punjab',
        inStock: true,
        delivery: 'Free delivery',
        tags: ['Whole Wheat', 'Fresh'],
        description: 'Whole wheat flour, freshly milled'
      },
      {
        id: 8,
        name: 'Paneer',
        category: 'Dairy',
        subCategory: 'Cheese Products',
        price: 180,
        originalPrice: 220,
        unit: '250g',
        image: 'https://images.unsplash.com/photo-1562317305-58a17fe0c1e8?w=400',
        rating: 4.4,
        reviews: 234,
        farmer: 'Dairy Delight',
        location: 'Gurgaon, Haryana',
        inStock: true,
        delivery: 'Free delivery',
        tags: ['Fresh', 'Homemade'],
        description: 'Fresh homemade paneer, soft and creamy'
      },
      {
        id: 9,
        name: 'Carrots',
        category: 'Vegetables',
        subCategory: 'Root Vegetables',
        price: 60,
        originalPrice: 80,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1598170845058-78132dc47bda?w=400',
        rating: 4.0,
        reviews: 92,
        farmer: 'Root Farms',
        location: 'Himachal Pradesh',
        inStock: true,
        delivery: 'Free delivery',
        tags: ['Organic', 'Fresh'],
        description: 'Fresh organic carrots, rich in beta-carotene'
      },
      {
        id: 10,
        name: 'Bananas',
        category: 'Fruits',
        subCategory: 'Tropical Fruits',
        price: 40,
        originalPrice: 50,
        unit: 'dozen',
        image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400',
        rating: 4.3,
        reviews: 178,
        farmer: 'Tropical Farms',
        location: 'Kerala',
        inStock: true,
        delivery: 'Free delivery',
        tags: ['Ripe', 'Sweet'],
        description: 'Ripe and sweet bananas, perfect for daily consumption'
      },
      {
        id: 11,
        name: 'Lentils',
        category: 'Grains',
        subCategory: 'Pulses',
        price: 110,
        originalPrice: 130,
        unit: 'kg',
        image: 'https://images.unsplash.com/photo-1596040033221-a9885b3dc5de?w=400',
        rating: 4.2,
        reviews: 134,
        farmer: 'Pulse Producers',
        location: 'Madhya Pradesh',
        inStock: true,
        delivery: 'Free delivery',
        tags: ['Protein Rich', 'Healthy'],
        description: 'High protein lentils, great for Indian cuisine'
      },
      {
        id: 12,
        name: 'Ghee',
        category: 'Dairy',
        subCategory: 'Dairy Fats',
        price: 450,
        originalPrice: 500,
        unit: '500g',
        image: 'https://images.unsplash.com/photo-1589363460772-da8d8f6cbf6f?w=400',
        rating: 4.8,
        reviews: 312,
        farmer: 'Pure Ghee Co.',
        location: 'Rajasthan',
        inStock: true,
        delivery: 'Free delivery',
        tags: ['Pure', 'Aromatic'],
        description: 'Pure desi ghee, made from cow milk'
      }
    ];

    const uniqueCategories = ['all', ...new Set(mockProducts.map(p => p.category))];
    setCategories(uniqueCategories);
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
    setLoading(false);
  }, []);

  // Filter and sort products
  useEffect(() => {
    let result = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
      result = result.filter(product => product.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by price range
    result = result.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort products
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
      default:
        result.sort((a, b) => b.reviews - a.reviews);
    }

    setFilteredProducts(result);
  }, [selectedCategory, sortBy, priceRange, searchTerm, products]);

  const handleAddToCart = (productId) => {
    // Add to cart logic
    console.log(`Added product ${productId} to cart`);
  };

  const handleQuickView = (product) => {
    // Quick view logic
    console.log('Quick view:', product);
  };

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-green-200 transition-all duration-300 group">
      {/* Product Image */}
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Discount Badge */}
        {product.originalPrice > product.price && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-lg text-sm font-semibold">
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
          </div>
        )}
        
        {/* Organic Badge */}
        {product.tags.includes('Organic') && (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-lg text-sm font-semibold">
            <FaLeaf className="inline mr-1" /> Organic
          </div>
        )}
        
        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={() => handleQuickView(product)}
            className="px-4 py-2 bg-white text-gray-800 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Category & Farmer */}
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded">
            {product.category}
          </span>
          <span className="text-xs text-gray-500 flex items-center">
            <MdVerified className="text-blue-500 mr-1" />
            {product.farmer}
          </span>
        </div>

        {/* Product Name */}
        <h3 className="font-bold text-gray-900 mb-1 line-clamp-1 hover:text-green-600 transition-colors cursor-pointer">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex text-yellow-400 mr-2">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}
                size={14}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {product.rating} ({product.reviews} reviews)
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {product.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="ml-2 text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
              )}
            </div>
            <div className="text-sm text-gray-500">per {product.unit}</div>
          </div>

          <button
            onClick={() => handleAddToCart(product.id)}
            className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all flex items-center"
          >
            <FaShoppingCart className="mr-2" />
            Add
          </button>
        </div>

        {/* Delivery Info */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-sm text-gray-600">
          <FaTruck className="mr-2" />
          {product.delivery}
          <span className="mx-2">•</span>
          <span className="text-green-600 font-medium">{product.location}</span>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <MdOutlineRefresh className="animate-spin text-4xl text-green-600 mx-auto" />
          <p className="mt-4 text-gray-600">Loading farm products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <FaSeedling />
              <span className="text-sm font-medium">Fresh From Farms</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Farm Fresh Products
            </h1>
            <p className="text-xl text-green-100 mb-8">
              Direct from farmers to your table. Fresh vegetables, fruits, grains, and dairy products.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search for vegetables, fruits, grains, dairy..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
              {/* Categories */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                  <FaFilter className="mr-2" />
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                        selectedCategory === category
                          ? 'bg-green-50 text-green-700 border-l-4 border-green-500'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium capitalize">{category}</span>
                        <span className="text-sm text-gray-500">
                          {category === 'all' 
                            ? products.length 
                            : products.filter(p => p.category === category).length}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Price Range</h3>
                <div className="px-2">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-green-500"
                  />
                  <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Tags Filter */}
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {['Organic', 'Fresh', 'Local', 'Premium', 'Seasonal', 'Discount'].map((tag) => (
                    <button
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Special Offers */}
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center">
                  <FaFire className="text-orange-500 mr-2" />
                  Special Offers
                </h4>
                <p className="text-sm text-gray-600 mb-3">
                  Get 20% off on your first order! Use code: FARMFRESH20
                </p>
                <button className="w-full py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700">
                  Apply Code
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Filters Bar */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="text-gray-600">
                    Showing <span className="font-bold">{filteredProducts.length}</span> products
                  </span>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <FaSortAmountDown className="text-gray-500" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="popular">Most Popular</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                  </div>
                  
                  <div className="hidden md:flex items-center space-x-4">
                    <button className="px-4 py-2 border border-green-500 text-green-600 font-semibold rounded-lg hover:bg-green-50">
                      Clear Filters
                    </button>
                    <button className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 flex items-center">
                      <FaShoppingCart className="mr-2" />
                      View Cart (3)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <div className="text-gray-400 text-6xl mb-4">🍅</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchTerm('');
                    setPriceRange([0, 1000]);
                  }}
                  className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                {/* Category Tabs */}
                <div className="flex overflow-x-auto mb-6 pb-2">
                  {['Vegetables', 'Fruits', 'Grains', 'Dairy'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`flex-shrink-0 px-6 py-3 rounded-lg font-medium transition-all mr-3 ${
                        selectedCategory === cat
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {cat}
                      <span className="ml-2 text-sm opacity-80">
                        ({products.filter(p => p.category === cat).length})
                      </span>
                    </button>
                  ))}
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}

            {/* Pagination */}
            {filteredProducts.length > 0 && (
              <div className="mt-12 flex justify-center">
                <div className="flex items-center space-x-2">
                  <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">
                    &laquo;
                  </button>
                  {[1, 2, 3, 4, 5].map((page) => (
                    <button
                      key={page}
                      className={`w-10 h-10 flex items-center justify-center border rounded-lg ${
                        page === 1
                          ? 'border-green-500 bg-green-50 text-green-600'
                          : 'border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">
                    &raquo;
                  </button>
                </div>
              </div>
            )}

            {/* Features Banner */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <FaTruck className="text-green-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Fast Delivery</h4>
                    <p className="text-sm text-gray-600">Within 24 hours</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <MdVerified className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Verified Farmers</h4>
                    <p className="text-sm text-gray-600">Direct from source</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 border border-orange-200">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                    <FaLeaf className="text-orange-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">100% Organic</h4>
                    <p className="text-sm text-gray-600">No pesticides used</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Cart Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600">Total in cart</div>
            <div className="font-bold text-lg text-gray-900">₹1,250</div>
          </div>
          <button className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 flex items-center">
            <FaShoppingCart className="mr-2" />
            View Cart (3)
          </button>
        </div>
      </div>
    </div>
  );
};

export default FarmProductsPage;