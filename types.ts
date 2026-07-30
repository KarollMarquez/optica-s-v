
// Add 'Diseño IA' to the allowed categories for frames
export interface Frame {
  id: string;
  name: string;
  category: 'Moderno' | 'Estilo' | 'Clásico' | 'Diseño IA' | 'Casual' | 'Deportivo' | 'Ejecutivo';
  material: string;
  imageUrl: string;
  price: string;
  description: string;
  color: string;
}

export interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
}

export interface Testimonial {
  id: string;
  name: string;
  neighborhood: string;
  rating: number;
  text: string;
  avatar: string;
}

export interface FaceLandmarks {
  leftEye: { x: number; y: number };
  rightEye: { x: number; y: number };
  imageWidth: number;
  imageHeight: number;
}

export interface GlassesPosition {
  top: string;
  left: string;
  width: string;
  transform: string;
  aspectRatio: number; // width / height
  debug?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}
