import { Job } from '@/types'; // Assume a Job type exists

export function generateJobPostingSchema(job: Job) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    identifier: { '@type': 'PropertyValue', propertyID: 'Job ID', value: job.id },
    datePosted: job.created_at,
    validThrough: job.updated_at,
    hiringOrganization: {
      '@type': 'Organization',
      name: job.employer_name,
      sameAs: job.employer_website,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location,
      },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: job.currency,
      value: {
        '@type': 'QuantitativeValue',
        minValue: job.salary_min,
        maxValue: job.salary_max,
        unitText: job.pay_period,
      },
    },
    employmentType: job.pay_period,
    jobBenefits: job.benefits || [],
  };
  return schema;
}