const DEMO_NEGOCIO = {
  id: 1,
  nombre: 'Barbería MiTurno',
  slug: 'barberia-demo',
  descripcion: 'Barbería de ejemplo para probar MiTurno.',
  direccion: 'Av. Siempre Viva 742',
  zona_horaria: 'America/Argentina/Buenos_Aires',
  email_notificaciones: 'admin@barberiademo.local',
  logo: '',
  icono: 'barberia',
  calificacion_promedio: 4.8,
  redes: 'https://instagram.com/miturno,https://wa.me/5491112345678',
  categorias: [
    { id: 1, nombre: 'Cabello' },
    { id: 2, nombre: 'Barba' },
  ],
  servicios: [
    {
      id: 1,
      categoria_id: 1,
      nombre: 'Corte de cabello',
      descripcion: 'Corte clásico o moderno.',
      duracion_min: 30,
      buffer_min: 5,
      precio: 5000,
      activo: true,
      badge: 'popular',
    },
    {
      id: 2,
      categoria_id: 2,
      nombre: 'Arreglo de barba',
      descripcion: 'Perfilado y arreglo de barba.',
      duracion_min: 20,
      buffer_min: 5,
      precio: 3500,
      activo: true,
      badge: 'recomendado',
    },
    {
      id: 3,
      categoria_id: 1,
      nombre: 'Coloración',
      descripcion: 'Coloración completa.',
      duracion_min: 60,
      buffer_min: 10,
      precio: 12000,
      activo: true,
      badge: 'nuevo',
    },
  ],
};

const DEMO_RESEÑAS = [
  {
    id: 1,
    nombre: 'María',
    puntuacion: 5,
    comentario: 'Muy buena atención y horarios claros.',
    creado_en: '2026-01-15T10:00:00Z',
  },
  {
    id: 2,
    nombre: 'Lucía',
    puntuacion: 4,
    comentario: 'El servicio fue rápido y profesional.',
    creado_en: '2026-01-20T10:00:00Z',
  },
];

const DEMO_PORTAFOLIO = [
  { id: 1, url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80' },
  { id: 2, url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80' },
];

const DEMO_FRANJAS = {
  manana: [
    { profesional_id: 1, inicio: '2026-08-08T10:00:00-03:00', fin: '2026-08-08T10:30:00-03:00' },
    { profesional_id: 1, inicio: '2026-08-08T10:30:00-03:00', fin: '2026-08-08T11:00:00-03:00' },
  ],
  tarde: [
    { profesional_id: 1, inicio: '2026-08-08T16:00:00-03:00', fin: '2026-08-08T16:30:00-03:00' },
  ],
  noche: [],
};

export function getDemoResponse(path, options = {}) {
  const method = options.method ?? 'GET';

  if (path.startsWith('/negocios/') && method === 'GET') {
    return { ...DEMO_NEGOCIO, slug: path.split('/').filter(Boolean).pop() };
  }

  if (path.startsWith('/negocios/') && path.endsWith('/resenas') && method === 'GET') {
    return DEMO_RESEÑAS;
  }

  if (path.startsWith('/negocios/') && path.endsWith('/portafolio') && method === 'GET') {
    return DEMO_PORTAFOLIO;
  }

  if (path === '/disponibilidad' && method === 'GET') {
    return DEMO_FRANJAS;
  }

  if (path === '/reservas' && method === 'POST') {
    return {
      id: 'demo-reserva-1',
      estado: 'confirmada',
      mensaje: 'Reserva demo creada correctamente.',
    };
  }

  return null;
}
