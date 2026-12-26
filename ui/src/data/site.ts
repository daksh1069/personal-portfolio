export const site = {
  name: "Daksh Kumar",
  role: "Quant Finance — Research & Trading",
  tagline:
    "Building volatility models, backtesting engines, and ML systems — from options desks to production recommendation engines.",
  location: "Raleigh, NC",
  email: "dakshdhull@gmail.com",
  links: {
    linkedin: "https://linkedin.com/in/daksh1069",
    github: "https://github.com/daksh1069",
    resume: "/Kumar_Daksh_Resume.pdf",
    ncsuProfile: "https://financialmath.sciences.ncsu.edu/people/2386/",
  },
} as const;

/** Public origin, used for the sitemap and social preview URLs. Vercel sets
 * VERCEL_PROJECT_PRODUCTION_URL to the project's production domain. */
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://personal-portfolio-daksh19.vercel.app";
