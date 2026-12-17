import { CheckCircle2, PenLine, Star } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Product, Review } from '../types/shop';
import {
  computeReviewStats,
  ReviewErrors,
  validateReviewForm,
} from '../utils/commerce';

interface ReviewsSectionProps {
  reviews: Review[];
  products: Product[];
  onSubmitReview: (review: Review) => void;
}

export function ReviewsSection({
  reviews,
  products,
  onSubmitReview,
}: ReviewsSectionProps) {
  const [filterProductId, setFilterProductId] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [city, setCity] = useState('');
  const [productId, setProductId] = useState(products[0]?.id ?? '');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<ReviewErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const stats = computeReviewStats(reviews);

  const visibleReviews =
    filterProductId === 'all'
      ? reviews
      : reviews.filter((r) => r.productId === filterProductId);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateReviewForm({
      authorName,
      city,
      productId,
      rating,
      title,
      comment,
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const chosenProduct = products.find((p) => p.id === productId);
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId,
      productName: chosenProduct?.name ?? 'Shehzaadii Heirloom',
      authorName: authorName.trim(),
      city: city.trim() || 'India',
      rating,
      title: title.trim(),
      comment: comment.trim(),
      verifiedPurchase: true,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onSubmitReview(newReview);
    setAuthorName('');
    setCity('');
    setRating(5);
    setTitle('');
    setComment('');
    setErrors({});
    setShowForm(false);
    setSubmittedNotice(true);
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="mx-auto max-w-[1280px] scroll-mt-20 px-4 py-16 sm:px-8"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Summary & Rating Breakdown */}
        <div className="lg:col-span-4">
          <div className="rounded-lg border border-[#E4D9C8] bg-white p-6">
            <p className="text-xs font-medium tracking-[0.16em] text-[#8E6520] uppercase">
              Verified Patron Reviews
            </p>
            <h2
              id="reviews-heading"
              className="font-display mt-2 text-3xl font-semibold text-[#320911]"
            >
              Client Impressions
            </h2>

            <div className="mt-5 flex items-baseline gap-3 border-b border-[#F0E6D6] pb-5">
              <span
                className="font-display tabular-nums text-5xl font-semibold text-[#320911]"
                data-testid="average-rating"
              >
                {stats.average.toFixed(1)}
              </span>
              <div>
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${
                        star <= Math.round(stats.average)
                          ? 'fill-[#D4AF37] text-[#B6862C]'
                          : 'text-[#D8C7AE]'
                      }`}
                    />
                  ))}
                </div>
                <p
                  className="tabular-nums mt-1 text-xs text-[#6A5357]"
                  data-testid="total-reviews-count"
                >
                  Based on {stats.total} verified reviews
                </p>
              </div>
            </div>

            {/* 5 to 1 Distribution Bars */}
            <div className="mt-5 space-y-2.5">
              {stats.distribution.map((row) => (
                <div
                  key={row.stars}
                  className="flex items-center gap-3 text-xs text-[#4A121C]"
                >
                  <span className="tabular-nums w-12 shrink-0 font-medium">
                    {row.stars} stars
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F3ECE1]">
                    <div
                      className="h-full rounded-full bg-[#B6862C]"
                      style={{ width: `${row.percentage}%` }}
                    />
                  </div>
                  <span className="tabular-nums w-8 text-right text-[#6A5357]">
                    {row.count}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev);
                setSubmittedNotice(false);
              }}
              aria-expanded={showForm}
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#4A121C] px-4 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#5E1825]"
            >
              <PenLine className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>{showForm ? 'Close Review Form' : 'Write a Review'}</span>
            </button>

            {submittedNotice && (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 rounded-md border border-[#B6862C] bg-[#FAF6F0] p-3 text-xs font-medium text-[#320911]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8E6520]" aria-hidden="true" />
                <span>Thank you. Your verified review has been published.</span>
              </div>
            )}
          </div>
        </div>

        {/* Review Form + Reviews List */}
        <div className="lg:col-span-8">
          {showForm && (
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Submit a customer review"
              className="mb-8 rounded-lg border border-[#D8C7AE] bg-white p-6"
            >
              <h3 className="font-display text-2xl font-semibold text-[#320911]">
                Share Your Shehzaadii Experience
              </h3>
              <p className="mt-1 text-xs text-[#6A5357]">
                Tell fellow patrons about craftsmanship, ruby lustre, sizing, or delivery.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rev-name"
                    className="block text-xs font-semibold text-[#4A121C]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="rev-name"
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Nandini Verma"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] bg-[#FAF6F0]/40 px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                  />
                  {errors.authorName && (
                    <p className="mt-1 text-xs text-[#9E1C28]">{errors.authorName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rev-city"
                    className="block text-xs font-semibold text-[#4A121C]"
                  >
                    City
                  </label>
                  <input
                    id="rev-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Udaipur"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] bg-[#FAF6F0]/40 px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rev-product"
                    className="block text-xs font-semibold text-[#4A121C]"
                  >
                    Jewellery Piece *
                  </label>
                  <select
                    id="rev-product"
                    value={productId}
                    onChange={(e) => setProductId(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] bg-[#FAF6F0]/40 px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  {errors.productId && (
                    <p className="mt-1 text-xs text-[#9E1C28]">{errors.productId}</p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#4A121C]">
                    Rating *
                  </span>
                  <div className="mt-1.5 flex h-10 items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        aria-label={`Rate ${starValue} out of 5 stars`}
                        aria-pressed={rating === starValue}
                        className="rounded p-1 hover:bg-[#F3ECE1]"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            starValue <= rating
                              ? 'fill-[#D4AF37] text-[#B6862C]'
                              : 'text-[#D8C7AE]'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="tabular-nums ml-2 text-xs font-medium text-[#4A121C]">
                      {rating}.0 / 5
                    </span>
                  </div>
                  {errors.rating && (
                    <p className="mt-1 text-xs text-[#9E1C28]">{errors.rating}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="rev-title"
                    className="block text-xs font-semibold text-[#4A121C]"
                  >
                    Review Headline *
                  </label>
                  <input
                    id="rev-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Summarize your impression"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#D8C7AE] bg-[#FAF6F0]/40 px-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                  />
                  {errors.title && (
                    <p className="mt-1 text-xs text-[#9E1C28]">{errors.title}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="rev-comment"
                    className="block text-xs font-semibold text-[#4A121C]"
                  >
                    Your Review *
                  </label>
                  <textarea
                    id="rev-comment"
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share details on finish, stone radiance, comfort, and packaging..."
                    className="mt-1.5 w-full rounded-md border border-[#D8C7AE] bg-[#FAF6F0]/40 p-3 text-sm text-[#241316] focus:border-[#4A121C] focus:outline-none"
                  />
                  {errors.comment && (
                    <p className="mt-1 text-xs text-[#9E1C28]">{errors.comment}</p>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="h-10 rounded-md border border-[#D8C7AE] px-4 text-sm font-medium text-[#4A121C] hover:bg-[#F3ECE1]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-md bg-[#4A121C] px-5 text-sm font-medium text-[#FAF6F0] hover:bg-[#5E1825]"
                >
                  Publish Review
                </button>
              </div>
            </form>
          )}

          {/* Filter Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4D9C8] pb-4">
            <p className="text-sm font-medium text-[#4A121C]">
              Showing{' '}
              <span className="tabular-nums font-semibold">
                {visibleReviews.length}
              </span>{' '}
              verified customer {visibleReviews.length === 1 ? 'review' : 'reviews'}
            </p>
            <div>
              <label htmlFor="review-product-filter" className="sr-only">
                Filter reviews by jewellery piece
              </label>
              <select
                id="review-product-filter"
                value={filterProductId}
                onChange={(e) => setFilterProductId(e.target.value)}
                className="h-9 rounded-md border border-[#D8C7AE] bg-white px-3 text-xs font-medium text-[#320911] focus:border-[#4A121C] focus:outline-none"
              >
                <option value="all">All Pieces</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Review Cards */}
          <div className="mt-6 space-y-4" data-testid="reviews-list">
            {visibleReviews.length === 0 ? (
              <div className="rounded-lg border border-[#E4D9C8] bg-white p-8 text-center text-sm text-[#6A5357]">
                No reviews yet for this piece. Be the first patron to share your impression.
              </div>
            ) : (
              visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-lg border border-[#E4D9C8] bg-white p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-3.5 w-3.5 ${
                            star <= review.rating
                              ? 'fill-[#D4AF37] text-[#B6862C]'
                              : 'text-[#D8C7AE]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                      <span className="tabular-nums ml-1.5 text-xs font-semibold text-[#4A121C]">
                        {review.rating}.0
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A5357]">
                      <span>{review.productName}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={review.createdAt}>{review.createdAt}</time>
                    </div>
                  </div>

                  <h3 className="font-display mt-3 text-xl font-semibold text-[#320911]">
                    {review.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#463337]">
                    “{review.comment}”
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#6A5357]">
                    <span className="font-semibold text-[#320911]">
                      {review.authorName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{review.city}</span>
                    {review.verifiedPurchase && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#8E6520]">
                          Verified Patron
                        </span>
                      </>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
