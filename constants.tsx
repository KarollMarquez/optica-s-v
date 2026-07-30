
import { Frame, Service, Testimonial } from './types';

export const WHATSAPP_NUMBER = "+573205511096";
export const OWNER_EMAIL = "vistamaroptica2014@hotmail.com";
export const OPTICA_ADDRESS = "Éxito Murillo, Barranquilla, Colombia";
export const INSTAGRAM_URL = "https://www.instagram.com/vistamar_optica/";
export const FACEBOOK_URL = "https://www.facebook.com/VISTAMAROPTICA1/";

export const INITIAL_FRAMES: Frame[] = [
  {
    id: 'frame-1',
    name: 'Modelo Clásico',
    category: 'Casual',
    material: 'Acetato Premium',
    imageUrl: '/images/Gemini_Generated_Image_4t07d64t07d64t07-removebg-preview.png',
    price: '$250.000',
    description: 'Montura casual de alta calidad para uso diario.',
    color: 'Negro'
  },
  {
    id: 'frame-2',
    name: 'Modelo Moderno',
    category: 'Deportivo',
    material: 'Metal Ligero',
    imageUrl: '/images/Gemini_Generated_Image_ikt88nikt88nikt8-removebg-preview.png',
    price: '$280.000',
    description: 'Diseño deportivo con materiales ultraligeros.',
    color: 'Plateado'
  },
  {
    id: 'frame-3',
    name: 'Modelo Elegante',
    category: 'Ejecutivo',
    material: 'Titanio',
    imageUrl: '/images/Gemini_Generated_Image_lgnzazlgnzazlgnz-removebg-preview.png',
    price: '$320.000',
    description: 'Montura ejecutiva de máxima elegancia.',
    color: 'Dorado'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Examen Visual Digital',
    description: 'Análisis computarizado de alta precisión para tu salud ocular.',
    icon: 'eye'
  },
  {
    id: 's2',
    title: 'Filtro Luz Azul',
    description: 'Protección esencial para profesionales frente a pantallas.',
    icon: 'zap'
  },
  {
    id: 's3',
    title: 'Lentes de Contacto',
    description: 'Adaptación personalizada y marcas de última generación.',
    icon: 'circle'
  },
  {
    id: 's4',
    title: 'Lentes Progresivos',
    description: 'Tecnología multifocal con garantía total de adaptación.',
    icon: 'layers'
  },
  {
    id: 's5',
    title: 'Monturas de Diseño',
    description: 'Exclusividad y tendencia para todos los rostros.',
    icon: 'palette'
  },
  {
    id: 's6',
    title: 'Asesoría de Estilo',
    description: 'Te ayudamos a encontrar el marco que resalte tu belleza natural.',
    icon: 'sparkles'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Andrés Felipe',
    neighborhood: 'El Prado, Barranquilla',
    rating: 5,
    text: 'Increíble la rapidez del examen y las gafas Blue Block me quitaron el dolor de cabeza. Muy profesionales.',
    avatar: 'https://picsum.photos/seed/andres/100/100'
  },
  {
    id: 't2',
    name: 'Valentina Rios',
    neighborhood: 'Boston, Barranquilla',
    rating: 5,
    text: 'Amé la asesoría de imagen. No sabía qué marco me quedaba bien y me ayudaron a elegir uno que me encanta.',
    avatar: 'https://picsum.photos/seed/valentina/100/100'
  },
  {
    id: 't3',
    name: 'Clara de Guzman',
    neighborhood: 'Murillo, Barranquilla',
    rating: 5,
    text: 'Tenía miedo de los progresivos pero aquí me explicaron todo con mucha paciencia. Veo perfecto.',
    avatar: 'https://picsum.photos/seed/clara/100/100'
  }
];
