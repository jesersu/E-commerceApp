export interface Invitation {
  id: string;
  image: string;
  title: string;
  artist: string;
  colors: string[];
  alt: string;
  category: string;
  description: string;
  features: string[];
  images: string[];
}

export interface CategoryItem {
  images: string[];
  editable: string[];
  title: string;
  precio: string;
}

export interface CategoryData {
  [key: string]: {
    images: string[];
    editable: string[];
    title: string;
    precio: string;
  }[];
}

export const categoryMockData: CategoryData = {
  "matrimonios": [
    {
      "images": [
        "https://racncvvjrwcizwvrniba.supabase.co/storage/v1/object/sign/wedding/wedding-elegante-1.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81MzkyMjE2MS0wY2IxLTRjZjItODQ5OS0yZDJjNDY1OTU0ZWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ3ZWRkaW5nL3dlZGRpbmctZWxlZ2FudGUtMS5qcGVnIiwiaWF0IjoxNzU5OTcyMjg1LCJleHAiOjE3OTE1MDgyODV9.LAOped8oAiejqC0wcQPHKXc46AokB6vzDC_rO5FHNLM",
        "https://racncvvjrwcizwvrniba.supabase.co/storage/v1/object/sign/wedding/wedding-elegante-2.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81MzkyMjE2MS0wY2IxLTRjZjItODQ5OS0yZDJjNDY1OTU0ZWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ3ZWRkaW5nL3dlZGRpbmctZWxlZ2FudGUtMi5qcGVnIiwiaWF0IjoxNzU5OTcyMzcyLCJleHAiOjE3OTE1MDgzNzJ9.iu727AlRbQ6s73rR7m15i9dr4PFbEzT3Ec_8M53Kt0g",
        "https://racncvvjrwcizwvrniba.supabase.co/storage/v1/object/sign/wedding/wedding-elegante-3.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81MzkyMjE2MS0wY2IxLTRjZjItODQ5OS0yZDJjNDY1OTU0ZWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ3ZWRkaW5nL3dlZGRpbmctZWxlZ2FudGUtMy5qcGVnIiwiaWF0IjoxNzU5OTcyNDEyLCJleHAiOjE3OTE1MDg0MTJ9.Y2UVDXnj4X3RDJ7PFf-DKPPUdYbeIJeeDuvydMyjdz0",
        "https://racncvvjrwcizwvrniba.supabase.co/storage/v1/object/sign/wedding/wedding-elegante-4.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81MzkyMjE2MS0wY2IxLTRjZjItODQ5OS0yZDJjNDY1OTU0ZWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ3ZWRkaW5nL3dlZGRpbmctZWxlZ2FudGUtNC5qcGVnIiwiaWF0IjoxNzU5OTcyNDI3LCJleHAiOjE3OTE1MDg0Mjd9.DyRNQ1LHyuOJy9U5RN2FVVic_zDKhBoFgw4kilQehq0",
        "https://racncvvjrwcizwvrniba.supabase.co/storage/v1/object/sign/wedding/wedding-elegante-5.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81MzkyMjE2MS0wY2IxLTRjZjItODQ5OS0yZDJjNDY1OTU0ZWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ3ZWRkaW5nL3dlZGRpbmctZWxlZ2FudGUtNS5qcGVnIiwiaWF0IjoxNzU5OTcyNDM5LCJleHAiOjE3OTE1MDg0Mzl9.DAOiI-65rFPLpk9nVDWhZuR8jroSHaWDUE01zfcPmsw",
        "https://racncvvjrwcizwvrniba.supabase.co/storage/v1/object/sign/wedding/wedding-elegante-6.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81MzkyMjE2MS0wY2IxLTRjZjItODQ5OS0yZDJjNDY1OTU0ZWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ3ZWRkaW5nL3dlZGRpbmctZWxlZ2FudGUtNi5qcGVnIiwiaWF0IjoxNzU5OTcyNDQ4LCJleHAiOjE3OTE1MDg0NDh9.S2H2qSsiWzRSXF6Zr7AcFv1ONp15BJ23mtj0-9tV9gs",
        "https://racncvvjrwcizwvrniba.supabase.co/storage/v1/object/sign/wedding/wedding-elegante-7.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81MzkyMjE2MS0wY2IxLTRjZjItODQ5OS0yZDJjNDY1OTU0ZWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ3ZWRkaW5nL3dlZGRpbmctZWxlZ2FudGUtNy5qcGVnIiwiaWF0IjoxNzU5OTcyNDU4LCJleHAiOjE3OTE1MDg0NTh9.nayTGrD07wmctxqtiErxSIcnzw2YNzXGIYsLPxRL3eE",
        "https://racncvvjrwcizwvrniba.supabase.co/storage/v1/object/sign/wedding/wedding-elegante-8.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81MzkyMjE2MS0wY2IxLTRjZjItODQ5OS0yZDJjNDY1OTU0ZWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ3ZWRkaW5nL3dlZGRpbmctZWxlZ2FudGUtOC5qcGVnIiwiaWF0IjoxNzU5OTcyNDc5LCJleHAiOjE3OTE1MDg0Nzl9.LU1Gyp7QubGy8f4J8T882FUwmbnjaoKCeff5X4COo9M",
        "https://racncvvjrwcizwvrniba.supabase.co/storage/v1/object/sign/wedding/wedding-elegante-9.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81MzkyMjE2MS0wY2IxLTRjZjItODQ5OS0yZDJjNDY1OTU0ZWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ3ZWRkaW5nL3dlZGRpbmctZWxlZ2FudGUtOS5qcGVnIiwiaWF0IjoxNzU5OTcyNDg3LCJleHAiOjE3OTE1MDg0ODd9.9ynJFVDFVSu6x82pg2-aDvM947yJJFqFPvmxOcbKvfs",
        "https://racncvvjrwcizwvrniba.supabase.co/storage/v1/object/sign/wedding/wedding-elegante-10.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV81MzkyMjE2MS0wY2IxLTRjZjItODQ5OS0yZDJjNDY1OTU0ZWYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ3ZWRkaW5nL3dlZGRpbmctZWxlZ2FudGUtMTAuanBlZyIsImlhdCI6MTc1OTk3MjQ5NywiZXhwIjoxNzkxNTA4NDk3fQ.5MipSB3ClWIkh5htqEe5c1WIQwalKTVe3Gz2BtEi1hw"
      ],
      "editable": [
        "Hasta 5 fotos",
        "Ubicación de la boda Religiosa en Google maps",
        "Ubicación de la boda Civil en Google maps",
        "Secciones editables",
        "1 canción"
      ],
      "title": "Sofisticado",
      "precio": "S/. 100"
    },
    {
      "images": [
        "https://images.unsplash.com/photo-1712686421179-7ba1eb583d06?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxlbGVnYW50JTIwaW52aXRhdGlvbiUyMGdvbGQlMjBmcmFtZSUyMG9ybmF0ZXxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1656055450481-e47bc720e687?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxlbGVnYW50JTIwaW52aXRhdGlvbiUyMGdvbGQlMjBmcmFtZSUyMG9ybmF0ZXxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85"
      ],
      "editable": [
        "Hasta 5 fotos",
        "Theme-Color",
        "WhatsApp",
        "1 video",
        "1 canción"
      ],
      "title": "Achorado",
      "precio": "S/. 100"
    },
    {
      "images": [
        "https://images.unsplash.com/photo-1582547761271-aceb4f029b99?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw3fHxtb2Rlcm4lMjBpbnZpdGF0aW9uJTIwZ29sZCUyMGZvaWwlMjBicnVzaHxlbnwwfDF8fGJsYWNrX2FuZF93aGl0ZXwxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1592234582427-279a79433f1e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw2fHxtb2Rlcm4lMjBpbnZpdGF0aW9uJTIwZ29sZCUyMGZvaWwlMjBicnVzaHxlbnwwfDF8fGJsYWNrX2FuZF93aGl0ZXwxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85"
      ],
      "editable": [
        "Hasta 5 fotos",
        "Theme-Color",
        "WhatsApp",
        "1 video",
        "1 canción"
      ],
      "title": "Elegante",
      "precio": "S/. 100"
    },
    {
      "images": [
        "https://images.unsplash.com/photo-1464207687429-7505649dae38?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxidXJ0aGRheSUyMGNlbGVicmF0aW9uJTIwY29sb3JmdWwlMjBwYXJ0eXxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxidXJ0aGRheSUyMGNlbGVicmF0aW9uJTIwY29sb3JmdWwlMjBwYXJ0eXxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85"
      ],
      "editable": [
        "Hasta 5 fotos",
        "Theme-Color",
        "WhatsApp",
        "1 video",
        "1 canción"
      ],
      "title": "Arequipeño",
      "precio": "S/. 100"
    }
  ],
  "business": [
    {
      "images": [
        "https://images.unsplash.com/photo-1712686421179-7ba1eb583d06?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxlbGVnYW50JTIwaW52aXRhdGlvbiUyMGdvbGQlMjBmcmFtZSUyMG9ybmF0ZXxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1656055450481-e47bc720e687?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxlbGVnYW50JTIwaW52aXRhdGlvbiUyMGdvbGQlMjBmcmFtZSUyMG9ybmF0ZXxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85"
      ],
      "editable": [
        "Logo empresarial",
        "Colores corporativos",
        "Información de contacto",
        "Ubicación del evento",
        "Agenda del evento"
      ],
      "title": "Corporativo Premium",
      "precio": "S/. 150"
    },
    {
      "images": [
        "https://images.unsplash.com/photo-1701003787018-6e5ca53814e5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw4fHxlbGVnYW50JTIwaW52aXRhdGlvbiUyMGdvbGQlMjBmcmFtZSUyMG9ybmF0ZXxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1581985673473-0784a7a44e39?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwaW52aXRhdGlvbiUyMGJsdWUlMjBwaW5rJTIwYWJzdHJhY3R8ZW58MHwxfHxibHVlfDE3NTk3NjY2MzJ8MA&ixlib=rb-4.1.0&q=85"
      ],
      "editable": [
        "Logo empresarial",
        "Colores corporativos",
        "Información de contacto",
        "Ubicación del evento",
        "Agenda del evento"
      ],
      "title": "Ejecutivo Moderno",
      "precio": "S/. 120"
    }
  ],
  "birthday": [
    {
      "images": [
        "https://images.unsplash.com/photo-1464207687429-7505649dae38?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxidXJ0aGRheSUyMGNlbGVicmF0aW9uJTIwY29sb3JmdWwlMjBwYXJ0eXxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxidXJ0aGRheSUyMGNlbGVicmF0aW9uJTIwY29sb3JmdWwlMjBwYXJ0eXxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85"
      ],
      "editable": [
        "Hasta 10 fotos",
        "Tema de cumpleaños",
        "Edad del celebrante",
        "Lista de invitados",
        "Música personalizada"
      ],
      "title": "Fiesta Loca",
      "precio": "S/. 80"
    },
    {
      "images": [
        "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxidXJ0aGRheSUyMGJhYnk2MjBzaG93ZXIlMjBjdXRlJTIwaW52aXRhdGlvbnxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxidXJ0aGRheSUyMGJhYnk2MjBzaG93ZXIlMjBjdXRlJTIwaW52aXRhdGlvbnxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85"
      ],
      "editable": [
        "Hasta 10 fotos",
        "Tema de cumpleaños",
        "Edad del celebrante",
        "Lista de invitados",
        "Música personalizada"
      ],
      "title": "Colorido Divertido",
      "precio": "S/. 90"
    }
  ],
  "christmas": [
    {
      "images": [
        "https://images.unsplash.com/photo-1542382257-80dedb725088?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxjaHJpc3RtYXMlMjBpbnZpdGF0aW9uJTIwY2VsZWJyYXRpb24lMjBqb3lmdWwlMjBnb2xkfGVufDB8MXx8eWVsbG93fDE3NTk3NjY2MzV8MA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxjaHJpc3RtYXMlMjBpbnZpdGF0aW9uJTIwY2VsZWJyYXRpb24lMjBqb3lmdWwlMjBnb2xkfGVufDB8MXx8eWVsbG93fDE3NTk3NjY2MzV8MA&ixlib=rb-4.1.0&q=85"
      ],
      "editable": [
        "Mensaje navideño",
        "Colores festivos",
        "Lista de regalos",
        "Ubicación de la fiesta",
        "Música navideña"
      ],
      "title": "Navidad Mágica",
      "precio": "S/. 70"
    }
  ],
  "other": [
    {
      "images": [
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwYW5uaXZlcnNhcnklMjByb21hbnRpYyUyMGNlbGVicmF0aW9ufGVufDB8MXx8eWVsbG93fDE3NTk3NjY2MzV8MA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHx3ZWRkaW5nJTIwYW5uaXZlcnNhcnklMjByb21hbnRpYyUyMGNlbGVicmF0aW9ufGVufDB8MXx8eWVsbG93fDE3NTk3NjY2MzV8MA&ixlib=rb-4.1.0&q=85"
      ],
      "editable": [
        "Hasta 8 fotos",
        "Tema personalizado",
        "Colores del evento",
        "Información del evento",
        "Música de fondo"
      ],
      "title": "Evento Especial",
      "precio": "S/. 85"
    },
    {
      "images": [
        "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHxidXJ0aGRheSUyMGJhYnk2MjBzaG93ZXIlMjBjdXRlJTIwaW52aXRhdGlvbnxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxidXJ0aGRheSUyMGJhYnk2MjBzaG93ZXIlMjBjdXRlJTIwaW52aXRhdGlvbnxlbnwwfDF8fHllbGxvd3wxNzU5NzY2NjM1fDA&ixlib=rb-4.1.0&q=85"
      ],
      "editable": [
        "Hasta 8 fotos",
        "Tema personalizado",
        "Colores del evento",
        "Información del evento",
        "Música de fondo"
      ],
      "title": "Celebración Única",
      "precio": "S/. 95"
    }
  ]
};

// Legacy data (keeping for backward compatibility)
export const invitationsData: Invitation[] = [
  {
    id: 'seaside-wedding',
    image: 'https://images.unsplash.com/photo-1581985673473-0784a7a44e39?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwaW52aXRhdGlvbiUyMGJsdWUlMjBwaW5rJTIwYWJzdHJhY3R8ZW58MHwxfHxibHVlfDE3NTk3NjY2MzJ8MA&ixlib=rb-4.1.0&q=85',
    title: 'Seaside',
    artist: 'LNZart',
    colors: ['#B8D4E8'],
    alt: 'Pawel Czerwinski on Unsplash',
    category: 'Wedding',
    description: 'Una hermosa invitación de acuarela con formas abstractas serenas en azul y rosa que recuerdan paisajes costeros. Perfecta para bodas en la playa o celebraciones costeras.',
    features: [
      'Texto y colores personalizables',
      'Subir tus propias fotos',
      'Agregar ubicación con Google Maps',
      'Temporizador de cuenta regresiva del evento',
      'Seguimiento RSVP incluido',
      'Sobre y forro digital',
    ],
    images: [
      'https://images.unsplash.com/photo-1581985673473-0784a7a44e39?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwaW52aXRhdGlvbiUyMGJsdWUlMjBwaW5rJTIwYWJzdHJhY3R8ZW58MHwxfHxibHVlfDE3NTk3NjY2MzJ8MA&ixlib=rb-4.1.0&q=85',
      'https://images.unsplash.com/photo-1570475805513-cc33faf86223?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw4fHx3YXRlcmNvbG9yJTIwaW52aXRhdGlvbiUyMGJsdWUlMjBwaW5rJTIwYWJzdHJhY3R8ZW58MHwxfHxibHVlfDE3NTk3NjY2MzJ8MA&ixlib=rb-4.1.0&q=85',
    ],
  }
];