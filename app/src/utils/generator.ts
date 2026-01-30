export interface BusinessDetails {
  name: string;
  location: string;
  services: string[];
}

export interface ReviewDetails {
  reviewerName: string;
  reviewText: string;
  rating: number;
}

export interface ResponseOption {
  id: string;
  text: string;
  type: 'professional' | 'casual' | 'seo-focused';
}

export function generateResponses(
  business: BusinessDetails,
  review: ReviewDetails
): ResponseOption[] {
  const { name, location, services } = business;
  const { reviewerName, rating } = review;
  const service = services.length > 0 ? services[0] : 'our services';

  const greeting = reviewerName ? `Hi ${reviewerName},` : 'Hello,';

  if (rating >= 4) {
    return [
      {
        id: '1',
        type: 'professional',
        text: `${greeting} thank you for the wonderful review! We are thrilled to hear you enjoyed ${service} at ${name}. We strive to provide the best experience in ${location} and look forward to seeing you again soon!`
      },
      {
        id: '2',
        type: 'casual',
        text: `${greeting} thanks so much for the 5-star rating! The team at ${name} is so happy you had a great time. We love serving the ${location} community and can't wait to have you back for more ${service}!`
      },
      {
        id: '3',
        type: 'seo-focused',
        text: `${greeting} thank you for choosing ${name} for your ${service} needs in ${location}. We take pride in being a top-rated provider of ${services.join(', ')} and appreciate your support. If you need anything else in ${location}, we're here to help!`
      }
    ];
  } else if (rating === 3) {
    return [
      {
        id: '1',
        type: 'professional',
        text: `${greeting} thank you for your feedback. We're glad you visited ${name} in ${location}, but we'd love to know how we can make your next experience with ${service} a 5-star one. Please reach out to us directly.`
      },
      {
        id: '2',
        type: 'casual',
        text: `${greeting} thanks for stopping by! We appreciate the 3 stars. We're always looking to improve our ${service} here at ${name} in ${location}. Hope to see you again soon so we can earn those extra stars!`
      },
      {
        id: '3',
        type: 'seo-focused',
        text: `${greeting} thank you for the review. At ${name}, we aim to be the best choice for ${service} in ${location}. We've noted your comments and will use them to improve our ${services.join(', ')} for all our ${location} customers.`
      }
    ];
  } else {
    return [
      {
        id: '1',
        type: 'professional',
        text: `${greeting} thank you for bringing this to our attention. We apologize that your experience with ${service} at ${name} didn't meet your expectations. We'd like to make it right—please contact us at your convenience so we can discuss this further. We value our ${location} customers.`
      },
      {
        id: '2',
        type: 'casual',
        text: `${greeting} we're really sorry to hear about your experience. That's not how we do things at ${name}. We'd love another chance to show you the quality ${service} we're known for in ${location}. Please give us a shout so we can fix this.`
      },
      {
        id: '3',
        type: 'seo-focused',
        text: `${greeting} we apologize for any inconvenience caused during your visit to ${name} in ${location}. Providing high-quality ${service} is our top priority. We'd appreciate the opportunity to address your concerns regarding our ${services.join(', ')} and win back your trust.`
      }
    ];
  }
}
