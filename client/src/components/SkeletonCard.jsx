export default function SkeletonCard() {
  return (
    <article className="product-card skeleton">
      <div className="product-card__image skeleton-box" />
      <div className="product-card__content">
        <div className="skeleton-line" />
        <div className="skeleton-line skeleton-line--short" />
        <div className="skeleton-line skeleton-line--price" />
      </div>
    </article>
  );
}
