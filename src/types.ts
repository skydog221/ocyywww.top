export interface Contact {
  id: string;
  label: string;
  value: string;
  icon: string;
  link?: string;
  isCopyable?: boolean;
  highlighted?: boolean;
}

export interface Hobby {
  id: string;
  title: string;
  description: string;
  icon: string;
  tags: string[];
}
