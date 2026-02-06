
export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  links: string[];
  icon: string;
  features: string[];
  checkoutLink: string;
}

export type TabType = 'home' | string;
