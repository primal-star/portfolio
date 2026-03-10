export interface ContactInfo {
  phone: string;
  email: string;
  location: string;
  address?: string;
  socials?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export const contact: ContactInfo = {
  phone: "+229 01 58 79 02 32",
  email: "santoscerenic@kondoverse.com",
  location: "Abomey-Calavi, Benin",
};
