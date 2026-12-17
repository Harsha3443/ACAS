import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BOOKABLE_SERVICES, COMPANY_INFO, CORE_SERVICES } from '../../data/siteContent';
import { QuoteEnquiryValues, quoteEnquirySchema } from '../../lib/validation';
import { MultiSelectDropdown, MultiSelectGroup } from '../ui/MultiSelectDropdown';

/** Grouped so the general services, fixed-price bookings and other enquiries read as distinct choices. */
const SERVICE_GROUPS: MultiSelectGroup[] = [
  {
    label: 'Services',
    options: CORE_SERVICES.map((s) => ({ value: s.title })),
  },
  {
    label: 'Fixed-price bookings',
    options: BOOKABLE_SERVICES.map((s) => ({ value: s.title, hint: s.priceDisplay })),
  },
  {
    label: 'Other enquiries',
    options: [{ value: 'Government Rebates & Eligibility Check' }, { value: 'General Electrical Quote' }],
  },
];

const SERVICE_OPTIONS = SERVICE_GROUPS.flatMap((g) => g.options.map((o) => o.value));

/** A request from elsewhere on the page to add a service; `id` changes on every request, even for the same title. */
export interface ServiceRequest {
  title: string;
  id: number;
}

interface QuoteEnquiryFormProps {
  /** Service ticked when the form first loads (e.g. on a service's own page). */
  defaultService?: string;
  /** Latest "Request Quote for …" / "Book Now" click on the page; its service is added to the selection. */
  serviceRequest?: ServiceRequest | null;
  heading?: string;
  subheading?: string;
  /** Visual tone of the surface the form sits on. */
  tone?: 'light' | 'dark';
}

export function QuoteEnquiryForm({
  defaultService,
  serviceRequest,
  heading = 'Request a Free Quote or Booking',
  subheading = 'Provide your details and project scope. Our Hallam-based licensed team will follow up directly.',
  tone = 'light',
}: QuoteEnquiryFormProps) {
  const [submittedData, setSubmittedData] = useState<QuoteEnquiryValues | null>(null);
  const dark = tone === 'dark';

  const initialServices: string[] =
    defaultService && SERVICE_OPTIONS.includes(defaultService) ? [defaultService] : [];

  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteEnquiryValues>({
    resolver: zodResolver(quoteEnquirySchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      suburb: '',
      serviceInterest: initialServices,
      preferredDate: '',
      message: '',
    },
  });

  // A service requested elsewhere on the page is added to the selection — every click, even a repeat.
  useEffect(() => {
    if (!serviceRequest || !SERVICE_OPTIONS.includes(serviceRequest.title)) return;
    const current = getValues('serviceInterest') ?? [];
    if (!current.includes(serviceRequest.title)) {
      setValue('serviceInterest', [...current, serviceRequest.title], {
        shouldDirty: true,
        shouldValidate: Boolean(errors.serviceInterest),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceRequest?.id]);

  const onSubmit = (values: QuoteEnquiryValues) => {
    setSubmittedData(values);
    reset({
      fullName: '',
      email: '',
      phone: '',
      suburb: '',
      serviceInterest: initialServices,
      preferredDate: '',
      message: '',
    });
  };

  const labelClass = `field-label ${dark ? 'text-ivory/60' : 'text-charcoal/65'}`;

  return (
    <div className={dark ? 'tone-dark text-ivory' : 'text-charcoal'}>
      <div className="space-y-3">
        <h2 className="font-serif text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.02] tracking-[-0.02em]">
          {heading}
        </h2>
        <p className={`max-w-xl text-sm leading-relaxed ${dark ? 'text-ivory/65' : 'text-charcoal/65'}`}>
          {subheading}
        </p>
      </div>

      {submittedData && (
        <div
          role="status"
          className={`mt-8 space-y-2 p-5 ${
            dark ? 'bg-ivory/[0.06] text-ivory' : 'bg-charcoal text-ivory'
          }`}
        >
          <div className="flex items-center gap-2.5 font-serif text-2xl">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
            <span>Enquiry Prepared for {submittedData.fullName}</span>
          </div>
          <p className="text-sm text-ivory/85">
            {submittedData.serviceInterest.length > 1 ? 'Services' : 'Service'}:{' '}
            <strong className="font-semibold">{submittedData.serviceInterest.join(', ')}</strong> · Suburb:{' '}
            <strong className="font-semibold">{submittedData.suburb}</strong>
          </p>
          <p className="text-xs leading-relaxed text-ivory/70">
            For immediate assistance, call {COMPANY_INFO.phones[0]} or {COMPANY_INFO.phones[1]}, or
            email {COMPANY_INFO.email}. (Frontend form validation verified; connect your preferred
            booking/email endpoint to dispatch submissions automatically.)
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="pt-10 space-y-9"
        aria-label="Quote and Booking Enquiry Form"
      >
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-x-10">
          <div>
            <label htmlFor="quote-name" className={labelClass}>
              Full name
            </label>
            <input
              id="quote-name"
              type="text"
              autoComplete="name"
              {...register('fullName')}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'quote-name-err' : undefined}
              className="field"
            />
            {errors.fullName && (
              <p id="quote-name-err" role="alert" className="field-error">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-email" className={labelClass}>
              Email address
            </label>
            <input
              id="quote-email"
              type="email"
              autoComplete="email"
              {...register('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'quote-email-err' : undefined}
              className="field"
            />
            {errors.email && (
              <p id="quote-email-err" role="alert" className="field-error">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-phone" className={labelClass}>
              Phone number
            </label>
            <input
              id="quote-phone"
              type="tel"
              autoComplete="tel"
              {...register('phone')}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'quote-phone-err' : undefined}
              placeholder="e.g. 0414 555 144"
              className="field"
            />
            {errors.phone && (
              <p id="quote-phone-err" role="alert" className="field-error">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-suburb" className={labelClass}>
              Suburb / Postcode (VIC)
            </label>
            <input
              id="quote-suburb"
              type="text"
              autoComplete="address-level2"
              {...register('suburb')}
              aria-invalid={Boolean(errors.suburb)}
              aria-describedby={errors.suburb ? 'quote-suburb-err' : undefined}
              placeholder="e.g. Hallam VIC 3803"
              className="field"
            />
            {errors.suburb && (
              <p id="quote-suburb-err" role="alert" className="field-error">
                {errors.suburb.message}
              </p>
            )}
          </div>

          <div>
            <Controller
              control={control}
              name="serviceInterest"
              render={({ field }) => (
                <MultiSelectDropdown
                  id="quote-service"
                  label="Services required"
                  groups={SERVICE_GROUPS}
                  value={field.value ?? []}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  tone={tone}
                  invalid={Boolean(errors.serviceInterest)}
                  describedBy={errors.serviceInterest ? 'quote-service-err' : undefined}
                />
              )}
            />
            {errors.serviceInterest && (
              <p id="quote-service-err" role="alert" className="field-error">
                {errors.serviceInterest.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="quote-date" className={labelClass}>
              Preferred date (optional)
            </label>
            <input id="quote-date" type="date" {...register('preferredDate')} className="field" />
          </div>
        </div>

        <div>
          <label htmlFor="quote-message" className={labelClass}>
            Project details
          </label>
          <textarea
            id="quote-message"
            rows={4}
            {...register('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'quote-message-err' : undefined}
            placeholder="Tell us about your property, switchboard, solar/battery goals, or compliance check requirements..."
            className="field"
          />
          {errors.message && (
            <p id="quote-message-err" role="alert" className="field-error">
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`btn w-full shrink-0 sm:w-auto ${dark ? 'btn-ivory' : 'btn-dark'}`}
          >
            Send Enquiry
            <span className="btn-icon">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
          <p className={`max-w-sm text-xs leading-relaxed ${dark ? 'text-ivory/55' : 'text-charcoal/55'}`}>
            By sending this enquiry you agree to our{' '}
            <Link to="/privacy-policy" className={`underline underline-offset-2 ${dark ? 'hover:text-ivory' : 'hover:text-charcoal'}`}>
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </form>
    </div>
  );
}
