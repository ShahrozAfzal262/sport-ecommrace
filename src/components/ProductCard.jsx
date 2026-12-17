import { Heart, Star, Cart } from './Icons'

// Click the picture or the name to open the product details
export default function ProductCard({ product, liked, onLike, onAdd, onOpen, small }) {
  const open = () => onOpen?.(product.id)

  return (
    <div className={`product-card ${small ? 'small' : ''}`}>
      {product.tag && !small && <span className="product-tag">{product.tag}</span>}
      <button
        className={`like-btn ${liked ? 'liked' : ''}`}
        aria-label="Add to wishlist"
        onClick={() => onLike(product.id)}
      >
        <Heart filled={liked} width={16} height={16} />
      </button>

      <button
        className={`product-img ${product.fill ? 'fill' : ''}`}
        onClick={open}
        aria-label={`View ${product.name}`}
      >
        <img src={product.image} alt={product.name} loading="lazy" />
        {!small && <span className="quick-view">Quick View</span>}
      </button>

      {!small && (
        <div className="product-rating">
          <Star /> {product.rating}
          <span className="product-type">{product.type}</span>
        </div>
      )}

      <div className="product-bottom">
        <div>
          <h4 className="product-name" onClick={open}>{product.name}</h4>
          <p className="price">
            ${product.price.toFixed(2)}
            {product.oldPrice && !small && <s>${product.oldPrice.toFixed(2)}</s>}
          </p>
        </div>
        {!small && (
          <button className="add-btn" aria-label="Add to cart" onClick={() => onAdd(product.id)}>
            <Cart width={16} height={16} />
          </button>
        )}
      </div>
    </div>
  )
}
