import { z } from 'zod';

export const reviewFormSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'Please enter your first name.')
    .max(60, 'First name must be 60 characters or fewer.'),
  lastName: z
    .string()
    .trim()
    .min(1, 'Please enter your last name.')
    .max(60, 'Last name must be 60 characters or fewer.'),
  rating: z
    .number({ message: 'Please select a star rating from 1 to 5.' })
    .int()
    .min(1, 'Please select at least 1 star.')
    .max(5, 'Maximum rating is 5 stars.'),
  comment: z
    .string()
    .trim()
    .min(6, 'Please share a short note about your experience (at least 6 characters).')
    .max(600, 'Review must be 600 characters or fewer.'),
});

export type ReviewFormValues = z.infer<typeof reviewFormSchema>;

export const quoteEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(8, 'Please enter a valid Australian contact number.')
    .max(24, 'Phone number is too long.')
    .regex(/^[0-9+\s()-]+$/, 'Phone number may only contain digits, spaces, +, or parentheses.'),
  suburb: z
    .string()
    .trim()
    .min(2, 'Please enter your Melbourne / Victoria suburb or postcode.')
    .max(80, 'Suburb must be 80 characters or fewer.'),
  serviceInterest: z
    .array(z.string().trim().min(1))
    .min(1, 'Please select at least one service or enquiry type.'),
  preferredDate: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Please describe your project or enquiry (at least 10 characters).')
    .max(1200, 'Project details must be 1,200 characters or fewer.'),
});

export type QuoteEnquiryValues = z.infer<typeof quoteEnquirySchema>;
