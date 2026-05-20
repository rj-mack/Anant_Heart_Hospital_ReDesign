export interface Doctor {
  id: string;
  name: string;
  designation: string;
  qualifications: string;
  specialty: string;
  experience: string;
  avatar: string;
  bio: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  details: string;
  icon: string;
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  icon: string;
  feature: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  location: string;
  text: string;
  relationship: string;
}
