export const contact = {
  email: "dulajperera34senura@gmail.com",
  phone: "+94 77 168 7613",
  phoneHref: "tel:+94771687613",
  whatsapp: "https://wa.me/94771687613",
  location: "Colombo, Sri Lanka",
};

export const navLinks = [
  { label: "Home", href: "/" },
  // { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Blog", href: "/blog" },
];

export const socialLinks = [
  { service: "github", label: "GitHub", href: "https://github.com/senu02" },
  {
    service: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/senura-perera-21b26b33a/",
  },
  {
    service: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/dulaj.perera.355",
  },
  { service: "whatsapp", label: "WhatsApp", href: contact.whatsapp },
] as const;
