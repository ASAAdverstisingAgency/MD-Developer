export const siteUrl = "https://www.mddevelopers.co";

export const site = {
  name: "MD Developers",
  tagline: "Land to Landmark",
  description:
    "MD Developers creates landmark commercial destinations in Raipur — from considered planning to finished addresses with lasting presence.",
  phone: "0788 784 4444",
  phoneHref: "tel:+917887844444",
  whatsappHref: "https://wa.me/917887844444",
  email: "info@crownbusinesscentre.com",
  address:
    "Kh. No. 424/20, Saddu, opposite Bihan Hospital, Vidhan Sabha Road, Raipur, Chhattisgarh 492014",
  mapsUrl:
    "https://maps.google.com/?q=Kh.+No.+424/20,+Saddu,+Vidhan+Sabha+Road,+Raipur",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1314.4855434414521!2d81.68882458349196!3d21.274374187582566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28e7b5db218fc5%3A0xbd70ecb92ba53bbd!2sCrown%20Business%20Centre!5e0!3m2!1sen!2sin!4v1798183045674!5m2!1sen!2sin",
  projectName: "Crown Business Centre",
  projectUrl: "https://crownbusinesscentre.com",
  aboutUrl: "https://crownbusinesscentre.com/about-us",
  rera: "PCGRERA261126002190",
  gst: "22ACAFM2929E1ZO",
  reraUrl: "https://rera.cgstate.gov.in/",
} as const;

export const socialLinks = {
  md: {
    instagram: "https://www.instagram.com/md.developers/",
    facebook: "https://www.facebook.com/people/MD-Developers/61596146518082/",
    linkedin: "https://www.linkedin.com/company/md-developers-raipur",
    website: "https://www.mddevelopers.co/",
  },
  crown: {
    instagram: "https://www.instagram.com/crownbusinesscentre/",
    facebook: "https://www.facebook.com/people/Crown-business-center/61596245022954/",
    linkedin: "https://www.linkedin.com/company/crown-business-centre/",
    website: "https://crownbusinesscentre.com/",
  },
} as const;

export type SocialLinks = (typeof socialLinks)[keyof typeof socialLinks];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About Us", href: "#mission" },
  { label: "Project", href: "#overview" },
  { label: "Contact Us", href: "#callback" },
] as const;
