export interface ContactFormData {
  firstName: string;
  email: string;
  birthday: string; // ISO date, YYYY-MM-DD (native date input format)
}

export type ContactField = keyof ContactFormData;

export type ContactFormErrors = Partial<Record<ContactField, string>>;
