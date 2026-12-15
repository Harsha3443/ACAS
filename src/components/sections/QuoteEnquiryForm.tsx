import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { BOOKABLE_SERVICES, COMPANY_INFO, CORE_SERVICES } from '../../data/siteContent';
import { QuoteEnquiryValues, quoteEnquirySchema } from '../../lib/validation';

const SERVICE_OPTIONS = Array.from(
  new Set([
    ...CORE_SERVICES.map((s) => s.title),
    ...BOOKABLE_SERVICES.map((s) => s.title),
    'Government Rebates & Eligibility Check',
    'General Electrical Quote',
  ]),
);

interface QuoteEnquiryFormProps {
  defaultService?: string;
  heading?: string;
  subheading?: string;
}

export function QuoteEnquiryForm({
  defaultService = 'Solar and Battery',
  heading = 'Request a Free Quote or Booking',
  subheading = 'Provide your details and project scope. Our Hallam-based licensed team will follow up directly.',
}: QuoteEnquiryFormProps) {
  const [submittedData, setSubmittedData] = useState<QuoteEnquiryValues | null>(null);

  const resolvedDefault = SERVICE_OPTIONS.includes(defaultService)
    ? defaultService
    : SERVICE_OPTIONS[0];

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteEnquiryValues>({
    resolver: zodResolver(quoteEnquirySchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      suburb: '',
      serviceInterest: resolvedDefault,
      preferredDate: '',
      message: '',
    },
  });

  useEffect(() => {
    if (defaultService) {
      setValue('serviceInterest', defaultService);
    }
  }, [defaultService, setValue]);

  const onSubmit = (values: QuoteEnquiryValues) => {
    setSubmittedData(values);
    reset({
      fullName: '',
      email: '',
      phone: '',
      suburb: '',
      serviceInterest: resolvedDefault,
      preferredDate: '',
      message: '',
    });
  };

  return (
    <div className="bg-white border border-[#242A27]/12 p-7 sm:p-10">
      <div className="space-y-2 pb-6 border-b border-[#242A27]/10">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#242A27]">{heading}</h2>
        <p className="text-sm text-[#242A27]/72">{subheading}</p>
      </div>

      {submittedData && (
        <div
          role="status"
          className="mt-6 p-5 bg-[#153C32] text-[#F5F3EB] space-y-2"
        >
          <div className="flex items-center gap-2.5 font-display text-lg font-semibold">
            <CheckCircle2 className="w-5 h-5 text-[#A7B58A] shrink-0" aria-hidden="true" />
            <span>Enquiry Prepared for {submittedData.fullName}</span>
          </div>
          <p className="text-sm text-[#F5F3EB]/85">
            Service: <strong>{submittedData.serviceInterest}</strong> · Suburb:{' '}
            <strong>{submittedData.suburb}</strong>
          </p>
          <p className="text-xs text-[#F5F3EB]/75 leading-relaxed">
            For immediate assistance, call {COMPANY_INFO.phones[0]} or {COMPANY_INFO.phones[1]}, or
            email {COMPANY_INFO.email}. (Frontend form validation verified; connect your preferred
            booking/email endpoint to dispatch submissions automatically.)
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="pt-6 space-y-5"
        aria-label="Quote and Booking Enquiry Form"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="quote-name" className="block text-xs font-medium text-[#242A27]">
              Full name
            </label>
            <input
              id="quote-name"
              type="text"
              autoComplete="name"
              {...register('fullName')}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'quote-name-err' : undefined}
              className="w-full px-3.5 py-2.5 text-sm bg-[#F5F3EB]/60 border border-[#242A27]/20 text-[#242A27] focus:border-[#153C32] focus:bg-white focus:outline-none min-h-[44px]"
            />
            {errors.fullName && (
              <p id="quote-name-err" role="alert" className="text-xs text-red-700">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="quote-email" className="block text-xs font-medium text-[#242A27]">
              Email address
            </label>
            <input
              id="quote-email"
              type="email"
              autoComplete="email"
              {...register('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'quote-email-err' : undefined}
              className="w-full px-3.5 py-2.5 text-sm bg-[#F5F3EB]/60 border border-[#242A27]/20 text-[#242A27] focus:border-[#153C32] focus:bg-white focus:outline-none min-h-[44px]"
            />
            {errors.email && (
              <p id="quote-email-err" role="alert" className="text-xs text-red-700">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="quote-phone" className="block text-xs font-medium text-[#242A27]">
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
              className="w-full px-3.5 py-2.5 text-sm bg-[#F5F3EB]/60 border border-[#242A27]/20 text-[#242A27] focus:border-[#153C32] focus:bg-white focus:outline-none min-h-[44px]"
            />
            {errors.phone && (
              <p id="quote-phone-err" role="alert" className="text-xs text-red-700">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="quote-suburb" className="block text-xs font-medium text-[#242A27]">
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
              className="w-full px-3.5 py-2.5 text-sm bg-[#F5F3EB]/60 border border-[#242A27]/20 text-[#242A27] focus:border-[#153C32] focus:bg-white focus:outline-none min-h-[44px]"
            />
            {errors.suburb && (
              <p id="quote-suburb-err" role="alert" className="text-xs text-red-700">
                {errors.suburb.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="quote-service" className="block text-xs font-medium text-[#242A27]">
              Service required
            </label>
            <select
              id="quote-service"
              {...register('serviceInterest')}
              aria-invalid={Boolean(errors.serviceInterest)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#F5F3EB]/60 border border-[#242A27]/20 text-[#242A27] focus:border-[#153C32] focus:bg-white focus:outline-none min-h-[44px]"
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.serviceInterest && (
              <p role="alert" className="text-xs text-red-700">
                {errors.serviceInterest.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="quote-date" className="block text-xs font-medium text-[#242A27]">
              Preferred date (optional)
            </label>
            <input
              id="quote-date"
              type="date"
              {...register('preferredDate')}
              className="w-full px-3.5 py-2.5 text-sm bg-[#F5F3EB]/60 border border-[#242A27]/20 text-[#242A27] focus:border-[#153C32] focus:bg-white focus:outline-none min-h-[44px]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="quote-message" className="block text-xs font-medium text-[#242A27]">
            Project details
          </label>
          <textarea
            id="quote-message"
            rows={4}
            {...register('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'quote-message-err' : undefined}
            placeholder="Tell us about your property, switchboard, solar/battery goals, or compliance check requirements..."
            className="w-full px-3.5 py-2.5 text-sm bg-[#F5F3EB]/60 border border-[#242A27]/20 text-[#242A27] focus:border-[#153C32] focus:bg-white focus:outline-none"
          />
          {errors.message && (
            <p id="quote-message-err" role="alert" className="text-xs text-red-700">
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold bg-[#153C32] text-[#F5F3EB] hover:bg-[#0E2922] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:opacity-60 transition-all duration-200 min-h-[44px]"
        >
          Send Enquiry
        </button>
      </form>
    </div>
  );
}
