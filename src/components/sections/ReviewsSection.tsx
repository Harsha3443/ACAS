import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Award, CheckCircle2, Star } from 'lucide-react';
import { COMPANY_INFO, CustomerReview, INITIAL_REVIEWS } from '../../data/siteContent';
import { ReviewFormValues, reviewFormSchema } from '../../lib/validation';

export function ReviewsSection() {
  const [reviews, setReviews] = useState<CustomerReview[]>(INITIAL_REVIEWS);
  const [showAll, setShowAll] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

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
      className="scroll-mt-20 bg-[#F5F3EB] text-[#242A27] py-20 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Track Record Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-4">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#242A27]">
              5.0 Rating Across 127 Reviews
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 lg:justify-end">
            {COMPANY_INFO.awards.map((award) => (
              <div
                key={award}
                className="flex items-start gap-3 bg-white border border-[#242A27]/12 px-4 py-3.5"
              >
                <Award className="w-4 h-4 text-[#153C32] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-xs font-medium leading-snug text-[#242A27]">{award}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Split: Verified Reviews Grid + Leave a Review Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 7 columns: Authentic Verbatim Reviews */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-white border border-[#242A27]/10 p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-[#153C32]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#242A27]/55">
                        {review.dateLabel}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#242A27]/85">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#242A27]/10 text-xs text-[#242A27]/65 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span className="font-semibold text-[#242A27]">{review.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{review.service}</span>
                    <span aria-hidden="true">·</span>
                    <span>{review.suburb}</span>
                  </div>
                </article>
              ))}
            </div>

            {reviews.length > 6 && (
              <div>
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-5 py-3 text-sm font-medium border border-[#242A27]/25 bg-white text-[#242A27] hover:bg-[#153C32] hover:text-[#F5F3EB] hover:border-[#153C32] hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 transition-all duration-200 min-h-[44px]"
                >
                  {showAll
                    ? 'Show fewer reviews'
                    : `Show all ${reviews.length} reviews`}
                </button>
              </div>
            )}
          </div>

          {/* Right 5 columns: Leave us a review!! Form (React Hook Form + Zod) */}
          <div className="lg:col-span-5 bg-white border border-[#242A27]/12 p-7 sm:p-9">
            <div className="space-y-2 pb-6 border-b border-[#242A27]/10">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#242A27]">
                Leave us a review!!
              </h3>
              <p className="text-sm text-[#242A27]/70">
                Worked with ACAS Green Energy Technology? Share your feedback below.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="pt-6 space-y-5"
              aria-label="Leave us a review"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="review-first-name"
                    className="block text-xs font-medium text-[#242A27]"
                  >
                    First name
                  </label>
                  <input
                    id="review-first-name"
                    type="text"
                    autoComplete="given-name"
                    {...register('firstName')}
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby={errors.firstName ? 'review-first-name-err' : undefined}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F3EB]/60 border border-[#242A27]/20 text-[#242A27] focus:border-[#153C32] focus:bg-white focus:outline-none min-h-[44px]"
                  />
                  {errors.firstName && (
                    <p id="review-first-name-err" role="alert" className="text-xs text-red-700">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="review-last-name"
                    className="block text-xs font-medium text-[#242A27]"
                  >
                    Last name
                  </label>
                  <input
                    id="review-last-name"
                    type="text"
                    autoComplete="family-name"
                    {...register('lastName')}
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby={errors.lastName ? 'review-last-name-err' : undefined}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F3EB]/60 border border-[#242A27]/20 text-[#242A27] focus:border-[#153C32] focus:bg-white focus:outline-none min-h-[44px]"
                  />
                  {errors.lastName && (
                    <p id="review-last-name-err" role="alert" className="text-xs text-red-700">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Star Rating */}
              <fieldset className="space-y-2">
                <legend className="text-xs font-medium text-[#242A27]">Star rating</legend>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((value) => {
                    const active = value <= selectedRating;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setValue('rating', value, { shouldValidate: true })}
                        aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                        aria-pressed={selectedRating === value}
                        className={`w-11 h-11 inline-flex items-center justify-center border transition-all duration-150 hover:-translate-y-0.5 ${
                          active
                            ? 'bg-[#153C32] border-[#153C32] text-[#F5F3EB]'
                            : 'bg-[#F5F3EB]/60 border-[#242A27]/20 text-[#242A27]/45 hover:text-[#242A27] hover:border-[#153C32]/50'
                        }`}
                      >
                        <Star
                          className={`w-4 h-4 ${active ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-mono tabular-nums text-[#242A27]/70">
                    {selectedRating} / 5
                  </span>
                </div>
                {errors.rating && (
                  <p role="alert" className="text-xs text-red-700">
                    {errors.rating.message}
                  </p>
                )}
              </fieldset>

              {/* Short Answer */}
              <div className="space-y-1.5">
                <label
                  htmlFor="review-comment"
                  className="block text-xs font-medium text-[#242A27]"
                >
                  Short answer
                </label>
                <textarea
                  id="review-comment"
                  rows={4}
                  {...register('comment')}
                  aria-invalid={Boolean(errors.comment)}
                  aria-describedby={errors.comment ? 'review-comment-err' : undefined}
                  placeholder="Share how our electrical or green energy team helped you..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F3EB]/60 border border-[#242A27]/20 text-[#242A27] focus:border-[#153C32] focus:bg-white focus:outline-none"
                />
                {errors.comment && (
                  <p id="review-comment-err" role="alert" className="text-xs text-red-700">
                    {errors.comment.message}
                  </p>
                )}
              </div>

              {submittedNotice && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3.5 bg-[#153C32]/10 border border-[#153C32]/25 text-xs text-[#153C32]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submittedNotice}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3.5 text-sm font-semibold bg-[#153C32] text-[#F5F3EB] hover:bg-[#0E2922] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:opacity-60 transition-all duration-200 min-h-[44px]"
              >
                Submit
              </button>

              <p className="text-[11px] leading-relaxed text-[#242A27]/55">
                Reviews submitted here preview locally in the page session. Connect a backend review
                webhook when deploying live persistence.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
