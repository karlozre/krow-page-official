export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Feature {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface DocCard {
  id: string;
  title: string;
  description: string;
  badge?: string;
  tag?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
