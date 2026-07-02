// Función generadora de SVGs premium para productos que no tienen imagen PNG generada.
// Genera contenedores (botes o frascos) en 3D con sombreados, brillos y etiquetas personalizadas.
const createPremiumSVG = (nombre, marca, categoria, gramos, colorPrimario, colorSecundario, tipo = 'tub') => {
  const esFrasco = tipo === 'bottle';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
    <defs>
      <!-- Gradiente de fondo -->
      <radialGradient id="bg-grad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#2a2e39"/>
        <stop offset="100%" stop-color="#0e1014"/>
      </radialGradient>
      
      <!-- Gradiente de la tapa -->
      <linearGradient id="lid-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#333333"/>
        <stop offset="15%" stop-color="#555555"/>
        <stop offset="30%" stop-color="#222222"/>
        <stop offset="70%" stop-color="#111111"/>
        <stop offset="90%" stop-color="#444444"/>
        <stop offset="100%" stop-color="#222222"/>
      </linearGradient>
      
      <linearGradient id="lid-highlight" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.3"/>
        <stop offset="50%" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0.5"/>
      </linearGradient>
      
      <!-- Gradiente del cuerpo del contenedor -->
      <linearGradient id="body-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#1f2128"/>
        <stop offset="20%" stop-color="#3c414f"/>
        <stop offset="40%" stop-color="#252832"/>
        <stop offset="80%" stop-color="#14161a"/>
        <stop offset="100%" stop-color="#1f2128"/>
      </linearGradient>
      
      <!-- Gradiente de la etiqueta -->
      <linearGradient id="label-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${colorPrimario}"/>
        <stop offset="100%" stop-color="${colorSecundario}"/>
      </linearGradient>
      
      <!-- Filtro de sombra proyectada -->
      <filter id="shadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="12" stdDeviation="8" flood-color="#000000" flood-opacity="0.7"/>
      </filter>
      
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    <!-- Fondo del recuadro del producto -->
    <rect width="400" height="400" fill="url(#bg-grad)"/>
    
    <!-- Sombra del producto en el suelo -->
    <ellipse cx="200" cy="340" rx="95" ry="14" fill="#000000" opacity="0.8" filter="blur(10px)"/>
    
    <!-- Grupo del Producto con sombra -->
    <g filter="url(#shadow)">
  ` + (esFrasco ? `
      <!-- CUERPO DEL FRASCO (Capsulas / Minerales) -->
      <rect x="130" y="125" width="140" height="195" rx="22" fill="url(#body-grad)" />
      
      <!-- ETIQUETA -->
      <rect x="134" y="155" width="132" height="135" fill="url(#label-grad)" />
      
      <!-- Reflejo brillante vertical sobre la etiqueta -->
      <rect x="134" y="155" width="28" height="135" fill="#ffffff" opacity="0.08" />
      
      <!-- Decoración de la etiqueta -->
      <path d="M 134 250 L 266 230 L 266 238 L 134 258 Z" fill="#ffffff" opacity="0.12" />
      
      <!-- Marca -->
      <text x="200" y="176" font-family="'Outfit', 'Inter', 'Helvetica', sans-serif" font-weight="900" font-size="9" fill="#ffffff" letter-spacing="1.5" text-anchor="middle" opacity="0.8">${marca.toUpperCase()}</text>
      
      <!-- Nombre del Producto -->
      <text x="200" y="202" font-family="'Outfit', 'Inter', 'Helvetica', sans-serif" font-weight="900" font-size="13" fill="#ffffff" text-anchor="middle">${nombre}</text>
      
      <!-- Categoría -->
      <rect x="147" y="215" width="106" height="16" rx="8" fill="#000000" opacity="0.4" />
      <text x="200" y="226" font-family="'Outfit', 'Inter', 'Helvetica', sans-serif" font-weight="700" font-size="8" fill="#ffdd55" text-anchor="middle" letter-spacing="0.5">${categoria.toUpperCase()}</text>
      
      <!-- Peso en Gramos -->
      <text x="200" y="265" font-family="'Outfit', 'Inter', 'Helvetica', sans-serif" font-weight="900" font-size="14" fill="#ffffff" text-anchor="middle">${gramos}</text>
      <text x="200" y="275" font-family="'Outfit', 'Inter', 'Helvetica', sans-serif" font-weight="500" font-size="7" fill="#ffffff" opacity="0.6" text-anchor="middle" letter-spacing="0.5">PESO NETO</text>

      <!-- Cuello del frasco -->
      <rect x="152" y="108" width="96" height="17" fill="#1e1e1e" />
      
      <!-- Tapa de rosca del frasco -->
      <rect x="144" y="82" width="112" height="28" rx="4" fill="url(#lid-grad)" />
      <rect x="144" y="82" width="112" height="28" rx="4" fill="url(#lid-highlight)" />
      
      <!-- Líneas de rosca en la tapa -->
      <line x1="154" y1="84" x2="154" y2="108" stroke="#111" stroke-width="1.5"/>
      <line x1="164" y1="84" x2="164" y2="108" stroke="#111" stroke-width="1.5"/>
      <line x1="174" y1="84" x2="174" y2="108" stroke="#111" stroke-width="1.5"/>
      <line x1="184" y1="84" x2="184" y2="108" stroke="#111" stroke-width="1.5"/>
      <line x1="194" y1="84" x2="194" y2="108" stroke="#111" stroke-width="1.5"/>
      <line x1="204" y1="84" x2="204" y2="108" stroke="#111" stroke-width="1.5"/>
      <line x1="214" y1="84" x2="214" y2="108" stroke="#111" stroke-width="1.5"/>
      <line x1="224" y1="84" x2="224" y2="108" stroke="#111" stroke-width="1.5"/>
      <line x1="234" y1="84" x2="234" y2="108" stroke="#111" stroke-width="1.5"/>
      <line x1="244" y1="84" x2="244" y2="108" stroke="#111" stroke-width="1.5"/>
  ` : `
      <!-- CUERPO DEL BOTE (Polvo) -->
      <rect x="110" y="115" width="180" height="205" rx="18" fill="url(#body-grad)" />
      
      <!-- ETIQUETA -->
      <rect x="114" y="145" width="172" height="145" fill="url(#label-grad)" />
      
      <!-- Reflejo brillante vertical sobre la etiqueta -->
      <rect x="114" y="145" width="35" height="145" fill="#ffffff" opacity="0.08" />
      
      <!-- Decoración de la etiqueta -->
      <path d="M 114 255 L 286 225 L 286 233 L 114 263 Z" fill="#ffffff" opacity="0.12" />
      
      <!-- Marca -->
      <text x="200" y="168" font-family="'Outfit', 'Inter', 'Helvetica', sans-serif" font-weight="900" font-size="10" fill="#ffffff" letter-spacing="2" text-anchor="middle" opacity="0.8">${marca.toUpperCase()}</text>
      
      <!-- Nombre del Producto -->
      <text x="200" y="196" font-family="'Outfit', 'Inter', 'Helvetica', sans-serif" font-weight="900" font-size="16" fill="#ffffff" text-anchor="middle">${nombre}</text>
      
      <!-- Categoría -->
      <rect x="145" y="210" width="110" height="18" rx="9" fill="#000000" opacity="0.4" />
      <text x="200" y="222" font-family="'Outfit', 'Inter', 'Helvetica', sans-serif" font-weight="700" font-size="8" fill="#ffdd55" text-anchor="middle" letter-spacing="1">${categoria.toUpperCase()}</text>
      
      <!-- Peso en Gramos -->
      <text x="200" y="258" font-family="'Outfit', 'Inter', 'Helvetica', sans-serif" font-weight="900" font-size="16" fill="#ffffff" text-anchor="middle">${gramos}</text>
      <text x="200" y="270" font-family="'Outfit', 'Inter', 'Helvetica', sans-serif" font-weight="500" font-size="7" fill="#ffffff" opacity="0.6" text-anchor="middle" letter-spacing="0.5">PESO NETO</text>

      <!-- Tapa de rosca del bote -->
      <rect x="125" y="85" width="150" height="32" rx="5" fill="url(#lid-grad)" />
      <rect x="125" y="85" width="150" height="32" rx="5" fill="url(#lid-highlight)" />
      
      <!-- Líneas de rosca en la tapa -->
      <line x1="135" y1="87" x2="135" y2="115" stroke="#111" stroke-width="2"/>
      <line x1="155" y1="87" x2="155" y2="115" stroke="#111" stroke-width="2"/>
      <line x1="175" y1="87" x2="175" y2="115" stroke="#111" stroke-width="2"/>
      <line x1="195" y1="87" x2="195" y2="115" stroke="#111" stroke-width="2"/>
      <line x1="215" y1="87" x2="215" y2="115" stroke="#111" stroke-width="2"/>
      <line x1="235" y1="87" x2="235" y2="115" stroke="#111" stroke-width="2"/>
      <line x1="255" y1="87" x2="255" y2="115" stroke="#111" stroke-width="2"/>
      
      <!-- Base de la tapa -->
      <rect x="120" y="112" width="160" height="6" rx="2" fill="#111" />
  `) + `
    </g>
    
    <!-- Reflejo curvo superior -->
    <path d="M 120 125 Q 200 90 280 125" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.1" filter="url(#glow)"/>
  </svg>`;

  // Convertimos a Data URL seguro sin caracteres problemáticos
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim().replace(/\s+/g, ' '))}`;
};

const products = [
  {
    id: 'gold-standard-whey',
    nombre: 'Gold Standard Whey',
    marca: 'Optimum Nutrition',
    categoria: 'Proteína',
    descripcion: 'Proteína de suero ultrafiltrada para recuperación muscular rápida.',
    precio: 45000,
    stock: 32,
    imagen: '/Imagenes/gold-standard-whey.png',
    sabor: 'Vainilla',
    peso: '2 lb',
    gramos: '907 g',
    rating: 4.8
  },
  {
    id: 'nitrotech-whey-gold',
    nombre: 'NitroTech Whey Gold',
    marca: 'MuscleTech',
    categoria: 'Proteína',
    descripcion: 'Fórmula avanzada con péptidos para absorción rápida.',
    precio: 52000,
    stock: 24,
    imagen: '/Imagenes/nitrotech-whey-gold.png',
    sabor: 'Chocolate',
    peso: '2.2 lb',
    gramos: '1000 g',
    rating: 4.7
  },
  {
    id: 'iso100-dymatize',
    nombre: 'ISO100 Dymatize',
    marca: 'Dymatize',
    categoria: 'Proteína aislada',
    descripcion: 'Aislado de suero ultra puro con digestión rápida.',
    precio: 68000,
    stock: 18,
    imagen: '/Imagenes/iso100-dymatize.png',
    sabor: 'Fresa',
    peso: '2 lb',
    gramos: '900 g',
    rating: 4.9
  },
  {
    id: 'creatina-monohidratada',
    nombre: 'Creatina Monohidratada',
    marca: 'Universal Nutrition',
    categoria: 'Creatina',
    descripcion: 'Creatina pura para fuerza y volumen muscular.',
    precio: 15000,
    stock: 40,
    imagen: '/Imagenes/creatina-monohidratada.png',
    sabor: 'Sin sabor',
    peso: '300 g',
    gramos: '300 g',
    rating: 4.6
  },
  {
    id: 'bcaa-2-1-1',
    nombre: 'BCAA 2:1:1',
    marca: 'Scivation',
    categoria: 'Aminoácidos',
    descripcion: 'Aminoácidos para recuperación y reducción de fatiga.',
    precio: 28000,
    stock: 30,
    imagen: '/Imagenes/bcaa-2-1-1.png',
    sabor: 'Limón',
    peso: '240 g',
    gramos: '240 g',
    rating: 4.5
  },
  {
    id: 'pre-gold',
    nombre: 'Pre Gold',
    marca: 'Gold Nutrition',
    categoria: 'Pre-entreno',
    descripcion: 'Energía y concentración para entrenamientos intensos.',
    precio: 35000,
    stock: 25,
    imagen: '/Imagenes/pre-gold.png',
    sabor: 'Frutos rojos',
    peso: '300 g',
    gramos: '300 g',
    rating: 4.4
  },
  {
    id: 'c4-original',
    nombre: 'C4 Original',
    marca: 'Cellucor',
    categoria: 'Pre-entreno',
    descripcion: 'Fórmula clásica para energía explosiva en cada sesión.',
    precio: 36000,
    stock: 28,
    imagen: '/Imagenes/c4-original.png',
    sabor: 'Naranja',
    peso: '195 g',
    gramos: '195 g',
    rating: 4.3
  },
  {
    id: 'animal-pak',
    nombre: 'Animal Pak',
    marca: 'Universal Nutrition',
    categoria: 'Multivitamínico',
    descripcion: 'Complejo vitamínico diseñado para atletas de alto rendimiento.',
    precio: 39000,
    stock: 22,
    imagen: createPremiumSVG('Animal Pak', 'Universal Nutrition', 'Multivitamínico', '320 g', '#1e251c', '#111111', 'bottle'),
    sabor: 'Sin sabor',
    peso: '44 serv',
    gramos: '320 g',
    rating: 4.6
  },
  {
    id: 'serious-mass',
    nombre: 'Serious Mass',
    marca: 'Optimum Nutrition',
    categoria: 'Mass Gainer',
    descripcion: 'Ganador de masa con calorías y carbohidratos para volumen.',
    precio: 62000,
    stock: 15,
    imagen: createPremiumSVG('Serious Mass', 'Optimum Nutrition', 'Mass Gainer', '5440 g', '#11c211', '#0d520d', 'tub'),
    sabor: 'Chocolate',
    peso: '12 lb',
    gramos: '5440 g',
    rating: 4.2
  },
  {
    id: 'caseina',
    nombre: 'Caseína',
    marca: 'Dymatize',
    categoria: 'Proteína',
    descripcion: 'Proteína de liberación lenta para recuperación nocturna.',
    precio: 48000,
    stock: 20,
    imagen: createPremiumSVG('Caseína', 'Dymatize', 'Proteína', '907 g', '#0055ff', '#0011aa', 'tub'),
    sabor: 'Vainilla',
    peso: '2 lb',
    gramos: '907 g',
    rating: 4.7
  },
  {
    id: 'glutamina',
    nombre: 'Glutamina',
    marca: 'MusclePharm',
    categoria: 'Aminoácidos',
    descripcion: 'Suplemento para recuperación y soporte inmunológico.',
    precio: 22000,
    stock: 35,
    imagen: createPremiumSVG('Glutamina', 'MusclePharm', 'Aminoácidos', '300 g', '#7cd32b', '#4b8513', 'tub'),
    sabor: 'Sin sabor',
    peso: '300 g',
    gramos: '300 g',
    rating: 4.4
  },
  {
    id: 'omega-3',
    nombre: 'Omega 3',
    marca: 'Now Foods',
    categoria: 'Ácidos grasos',
    descripcion: 'Suplemento de EPA y DHA para salud cardiovascular.',
    precio: 28000,
    stock: 26,
    imagen: createPremiumSVG('Omega 3', 'Now Foods', 'Ácidos Grasos', '150 g', '#ff8800', '#cc3300', 'bottle'),
    sabor: 'Sin sabor',
    peso: '90 caps',
    gramos: '150 g',
    rating: 4.6
  },
  {
    id: 'multivitaminico',
    nombre: 'Multivitamínico',
    marca: 'GNC',
    categoria: 'Multivitamínico',
    descripcion: 'Fórmula diaria completa para energía y bienestar.',
    precio: 25000,
    stock: 40,
    imagen: createPremiumSVG('Multivitamínico', 'GNC', 'Multivitaminas', '120 g', '#e60000', '#800000', 'bottle'),
    sabor: 'Sin sabor',
    peso: '60 caps',
    gramos: '120 g',
    rating: 4.3
  },
  {
    id: 'zinc',
    nombre: 'Zinc',
    marca: 'Now Foods',
    categoria: 'Minerales',
    descripcion: 'Suplemento de zinc para soporte inmune y recuperación.',
    precio: 12000,
    stock: 45,
    imagen: createPremiumSVG('Zinc', 'Now Foods', 'Minerales', '80 g', '#ffaa00', '#bb5500', 'bottle'),
    sabor: 'Sin sabor',
    peso: '100 caps',
    gramos: '80 g',
    rating: 4.4
  },
  {
    id: 'magnesio',
    nombre: 'Magnesio',
    marca: 'Solgar',
    categoria: 'Minerales',
    descripcion: 'Magnesio para relajación muscular y sueño saludable.',
    precio: 14000,
    stock: 38,
    imagen: createPremiumSVG('Magnesio', 'Solgar', 'Minerales', '150 g', '#e6c300', '#998000', 'bottle'),
    sabor: 'Sin sabor',
    peso: '120 caps',
    gramos: '150 g',
    rating: 4.5
  },
  {
    id: 'ashwagandha',
    nombre: 'Ashwagandha',
    marca: 'KSM-66',
    categoria: 'Adaptógeno',
    descripcion: 'Extracto de ashwagandha para estrés y energía natural.',
    precio: 26000,
    stock: 30,
    imagen: createPremiumSVG('Ashwagandha', 'KSM-66', 'Adaptógeno', '100 g', '#8e44ad', '#2c3e50', 'bottle'),
    sabor: 'Sin sabor',
    peso: '60 caps',
    gramos: '100 g',
    rating: 4.5
  },
  {
    id: 'l-carnitina',
    nombre: 'L-Carnitina',
    marca: 'MuscleTech',
    categoria: 'Termogénico',
    descripcion: 'Aminoácido para energía y metabolismo de grasas.',
    precio: 23000,
    stock: 33,
    imagen: createPremiumSVG('L-Carnitina', 'MuscleTech', 'Termogénico', '180 g', '#e74c3c', '#c0392b', 'bottle'),
    sabor: 'Limón',
    peso: '120 caps',
    gramos: '180 g',
    rating: 4.3
  },
  {
    id: 'mass-gainer',
    nombre: 'Mass Gainer',
    marca: 'Mutant',
    categoria: 'Mass Gainer',
    descripcion: 'Ganador de masa con carbohidratos y proteínas para calorías extra.',
    precio: 58000,
    stock: 16,
    imagen: createPremiumSVG('Mass Gainer', 'Mutant', 'Mass Gainer', '2720 g', '#f39c12', '#d35400', 'tub'),
    sabor: 'Chocolate',
    peso: '6 lb',
    gramos: '2720 g',
    rating: 4.2
  },
  {
    id: 'whey-isolate',
    nombre: 'Whey Isolate',
    marca: 'Isopure',
    categoria: 'Proteína aislada',
    descripcion: 'Aislado de suero sin carbohidratos para recuperación magra.',
    precio: 64000,
    stock: 19,
    imagen: createPremiumSVG('Whey Isolate', 'Isopure', 'Aislado de Suero', '1360 g', '#7f8c8d', '#2c3e50', 'tub'),
    sabor: 'Cookies & Cream',
    peso: '3 lb',
    gramos: '1360 g',
    rating: 4.7
  },
  {
    id: 'hydro-whey',
    nombre: 'Hydro Whey',
    marca: 'JYM Supplement Science',
    categoria: 'Proteína hidrolizada',
    descripcion: 'Proteína hidrolizada para absorción muy rápida y máxima recuperación.',
    precio: 72000,
    stock: 12,
    imagen: createPremiumSVG('Hydro Whey', 'JYM Science', 'Proteína Hidro', '900 g', '#111111', '#e74c3c', 'tub'),
    sabor: 'Chocolate',
    peso: '2 lb',
    gramos: '900 g',
    rating: 4.8
  }
]

export default products.map(item => ({
  ...item,
  image: item.image || item.imagen || '/Imagenes/default-product.svg',
  gramos: item.gramos || '100 g'
}))
