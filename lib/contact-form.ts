export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
  serviceType: string;
};

export const contactFormDefaults: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
  serviceType: "",
};
