// Catálogo de la tienda: categorías y combos.
// Las imágenes se importan como assets de Vite para que el `build` las
// procese y versione (antes eran strings y se rompían en producción).

import boxChickenBurger from '../../images/recursos/hmxT6KKDJ7Gu4vAvR-300-x-removebg-preview_upscayl_3x_upscayl-standard-4x.png';
import boxHotDogCompleto from '../../images/recursos/RTpvqEoKFjad8Sgbp-300-x-removebg-preview_upscayl_3x_upscayl-standard-4x.png';
import doggero1 from '../../images/recursos/umDmEesNCrAGBhyQe-300-x-removebg-preview_upscayl_3x_upscayl-standard-4x.png';
import boxHotDogItaliano from '../../images/recursos/NYLcjNo6Gst9rSdEc-300-x-removebg-preview_upscayl_3x_upscayl-standard-4x.png';
import comboChickenBurger from '../../images/recursos/pjvS4F4drwhfkc8tv-300-x-removebg-preview_upscayl_3x_upscayl-standard-4x.png';
import doggeroBoxWrap from '../../images/recursos/sz9JnEfJJmLozh2cB-300-x-removebg-preview_upscayl_3x_upscayl-standard-4x.png';

export interface Combo {
  id: number;
  name: string;
  price: string;
  image: string;
  description: string;
}

export const CATEGORIES = [
  'Hot Dog',
  'Snackear',
  'Compartir',
  'Chicken Burger',
  'Helados',
  'Chicken Wraps'
] as const;

export const COMBOS: Combo[] = [
  {
    id: 1,
    name: 'Box Chiken Burger',
    price: '$10.990',
    image: boxChickenBurger,
    description:
      '2 chicken burger italianas + 3 nuggets de pollo + 3 empanadas de queso + 2 papas fritas normal'
  },
  {
    id: 2,
    name: 'Box Hot Dog Completo',
    price: '$10.690',
    image: boxHotDogCompleto,
    description: '2 hot dogs completos + 3 nuggets + 3 empanadas + 2 papas tamaño normal'
  },
  {
    id: 3,
    name: 'Doggero 1',
    price: '$7.990',
    image: doggero1,
    description: '1 hot dog grande (sabor a elección) + papa frita normal + bebida en lata'
  },
  {
    id: 4,
    name: 'Box Hot Dog Italiano',
    price: '$10.990',
    image: boxHotDogItaliano,
    description:
      '2 hot dog italianos normal + 3 nuggets de pollo + 3 empanadas de queso + 2 papas fritas normal'
  },
  {
    id: 5,
    name: 'Combo Chicken Burger',
    price: '$12.990',
    image: comboChickenBurger,
    description: 'Chicken burger sabor a elección + papas tamaño normal + bebida en lata 350 ml'
  },
  {
    id: 6,
    name: 'Doggero Box 2 Chicken Wrap',
    price: '$15.090',
    image: doggeroBoxWrap,
    description:
      '2 wraps (sabor a elección) + 4 empanadas de queso + 1 caja de papas fritas + 2 bebidas en lata'
  }
];
