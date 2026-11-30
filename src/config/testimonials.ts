export type CustomerTestimonial = {
  name: string;
  quote: string;
  role?: string;
};

// Publish only real customer statements supplied and authorized by the client.
// No ratings, customer counts or results are inferred when this list is empty.
export const customerTestimonials: CustomerTestimonial[] = [];