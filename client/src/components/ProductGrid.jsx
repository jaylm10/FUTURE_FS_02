import { useCart } from '../context/CartContext';

const ProductGrid = ({ products }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300" data-testid={`card-product-${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-48 object-cover"
            data-testid={`img-product-${product.id}`}
          />
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2" data-testid={`text-product-name-${product.id}`}>
              {product.name}
            </h3>
            <p className="text-sm text-gray-600 mb-3" data-testid={`text-product-description-${product.id}`}>
              {product.description}
            </p>
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
                ${product.price}
              </span>
              <button 
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                onClick={() => handleAddToCart(product)}
                data-testid={`button-add-cart-${product.id}`}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;