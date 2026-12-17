import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2, Star } from 'lucide-react';
import { COMPANY_INFO, CustomerReview, INITIAL_REVIEWS } from '../../data/siteContent';
import { ReviewFormValues, reviewFormSchema } from '../../lib/validation';
import { useSectionReveal } from '../../hooks/useSectionReveal';

function Stars({ rating, size = 'h-3.5 w-3.5' }: { rating: number; size?: string }) {
  return (
    <div className="flex items-center gap-1 text-charcoal" aria-label={`${rating} out of 5 stars`} role="img">
      {Array.from({ length: rating }).map((_, idx) => (
        <Star key={idx} className={`${size} fill-current`} strokeWidth={0} aria-hidden="true" />
      ))}
    </div>
  );
}

function ReviewMeta({ review }: { review: CustomerReview }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-charcoal/60">
      <span className="font-semibold text-charcoal">{review.author}</span>
      <span aria-hidden="true">·</span>
      <span>{review.service}</span>
      <span aria-hidden="true">·</span>
      <span>{review.suburb}</span>
    </p>
  );
}

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [reviews, setReviews] = useState<CustomerReview[]>(INITIAL_REVIEWS);
  const [showAll, setShowAll] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  useSectionReveal(sectionRef);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      rating: 5,
      comment: '',
    },
  });

  const selectedRating = watch('rating');
  const visibleReviews = showAll ? reviews : reviews.slice(0, 6);
  const [featured, ...rest] = visibleReviews;

  const onSubmit = (data: ReviewFormValues) => {
    const newReview: CustomerReview = {
      id: `rev-user-${Date.now()}`,
      author: `${data.firstName} ${data.lastName}`,
      service: 'Customer Review',
      suburb: 'Victoria',
      dateLabel: 'Just now',
      rating: data.rating,
      comment: data.comment,
    };

    setReviews((prev) => [newReview, ...prev]);
    setSubmittedNotice(
      `Thank you, ${data.firstName}. Your ${data.rating}-star review has been added below.`,
    );
    reset({
      firstName: '',
      lastName: '',
      rating: 5,
      comment: '',
    });
  };

  return (
    <section
      id="reviews"
      ref={sectionRef}
      aria-labelledby="reviews-heading"
      className="scroll-mt-20 bg-stone text-charcoal py-24 lg:py-36"
    >
      <div className="shell">

        {/* Track record header */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end" data-reveal-group>
          <h2
            id="reviews-heading"
            data-reveal
            className="lg:col-span-8 font-serif text-[clamp(2.75rem,6.6vw,6.75rem)] leading-[0.95] tracking-[-0.03em]"
          >
            <span className="italic font-light">5.0</span> Rating Across 127 Reviews
          </h2>
          <ul data-reveal className="lg:col-span-4 space-y-2">
            {COMPANY_INFO.awards.map((award) => (
              <li key={award} className="text-sm leading-snug text-charcoal/75">
                {award}
              </li>
            ))}
          </ul>
        </div>

        {/* Featured testimonial */}
        {featured && (
          <figure className="mt-20 lg:mt-28 grid grid-cols-1 gap-8 lg:grid-cols-12" data-reveal-group>
            <div className="lg:col-span-10">
              <blockquote
                data-reveal
                className="font-serif text-[clamp(1.875rem,3.6vw,3.5rem)] leading-[1.15] tracking-[-0.01em] text-charcoal [text-wrap:pretty]"
              >
                {featured.comment}
              </blockquote>
              <figcaption data-reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Stars rating={featured.rating} />
                <ReviewMeta review={featured} />
                <span className="text-xs tabular-nums text-charcoal/50">{featured.dateLabel}</span>
              </figcaption>
            </div>
          </figure>
        )}

        {/* Review index */}
        <div className="mt-20 lg:mt-28 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between gap-6 py-8"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <Stars rating={review.rating} size="h-3 w-3" />
                  <span className="text-xs tabular-nums text-charcoal/50">{review.dateLabel}</span>
                </div>
                <p className="font-serif text-[1.375rem] leading-snug text-charcoal">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>
              <ReviewMeta review={review} />
            </article>
          ))}
        </div>

        {reviews.length > 6 && (
          <div className="mt-10">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="btn btn-outline-dark"
            >
              {showAll ? 'Show fewer reviews' : `Show all ${reviews.length} reviews`}
            </button>
          </div>
        )}

        {/* Leave a review */}
        <div className="mt-24 lg:mt-32 grid grid-cols-1 gap-12 bg-ivory p-7 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-16">
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[0.98]">
              Leave us a review!!
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-charcoal/65">
              Worked with ACAS Green Energy Technology? Share your feedback below.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="lg:col-span-7 lg:col-start-6 space-y-8"
            aria-label="Leave us a review"
          >
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="review-first-name" className="field-label text-charcoal/70">
                  First name
                </label>
                <input
                  id="review-first-name"
                  type="text"
                  autoComplete="given-name"
                  {...register('firstName')}
                  aria-invalid={Boolean(errors.firstName)}
                  aria-describedby={errors.firstName ? 'review-first-name-err' : undefined}
                  className="field"
                />
                {errors.firstName && (
                  <p id="review-first-name-err" role="alert" className="field-error">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="review-last-name" className="field-label text-charcoal/70">
                  Last name
                </label>
                <input
                  id="review-last-name"
                  type="text"
                  autoComplete="family-name"
                  {...register('lastName')}
                  aria-invalid={Boolean(errors.lastName)}
                  aria-describedby={errors.lastName ? 'review-last-name-err' : undefined}
                  className="field"
                />
                {errors.lastName && (
                  <p id="review-last-name-err" role="alert" className="field-error">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/* Star rating */}
            <fieldset>
              <legend className="field-label text-charcoal/70">Star rating</legend>
              <div className="mt-2 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((value) => {
                  const active = value <= selectedRating;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setValue('rating', value, { shouldValidate: true })}
                      aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                      aria-pressed={selectedRating === value}
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ${
                        active
                          ? 'border-charcoal bg-charcoal text-ivory'
                          : 'border-charcoal/20 text-charcoal/40 hover:border-charcoal hover:text-charcoal'
                      }`}
                    >
                      <Star className={`h-4 w-4 ${active ? 'fill-current' : ''}`} aria-hidden="true" />
                    </button>
                  );
                })}
                <span className="ml-3 text-sm tabular-nums text-charcoal/60">{selectedRating} / 5</span>
              </div>
              {errors.rating && (
                <p role="alert" className="field-error">
                  {errors.rating.message}
                </p>
              )}
            </fieldset>

            <div>
              <label htmlFor="review-comment" className="field-label text-charcoal/70">
                Short answer
              </label>
              <textarea
                id="review-comment"
                rows={3}
                {...register('comment')}
                aria-invalid={Boolean(errors.comment)}
                aria-describedby={errors.comment ? 'review-comment-err' : undefined}
                placeholder="Share how our electrical or green energy team helped you..."
                className="field"
              />
              {errors.comment && (
                <p id="review-comment-err" role="alert" className="field-error">
                  {errors.comment.message}
                </p>
              )}
            </div>

            {submittedNotice && (
              <div
                role="status"
                className="flex items-start gap-3 bg-stone/50 p-4 text-sm text-charcoal"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-olive-deep" aria-hidden="true" />
                <span>{submittedNotice}</span>
              </div>
            )}

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" disabled={isSubmitting} className="btn btn-dark">
                Submit
                <span className="btn-icon">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
              <p className="max-w-xs text-xs leading-relaxed text-charcoal/55">
                Reviews submitted here preview locally in the page session. Connect a backend review
                webhook when deploying live persistence.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
