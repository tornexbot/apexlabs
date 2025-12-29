export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface InfoBlock {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaLink: string;
  reverse?: boolean;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}