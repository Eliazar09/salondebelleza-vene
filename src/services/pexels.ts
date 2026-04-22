const PEXELS_API_KEY =
  process.env.NEXT_PUBLIC_PEXELS_API_KEY ||
  "HX6lpZGO3pQmUX3XKKiI7DYLHvnu0JUSjWlIgIHe6bMiZunPISPD1l4Q"
const BASE_URL = "https://api.pexels.com/v1"
const VIDEOS_URL = "https://api.pexels.com/videos"

export interface PexelsVideo {
  id: number
  width: number
  height: number
  url: string
  image: string
  duration: number
  user: {
    id: number
    name: string
    url: string
  }
  video_files: {
    id: number
    quality: string
    file_type: string
    width: number
    height: number
    link: string
  }[]
  video_pictures: {
    id: number
    picture: string
    nr: number
  }[]
}

export interface PexelsVideoResponse {
  total_results: number
  page: number
  per_page: number
  videos: PexelsVideo[]
}

export async function searchVideos(
  query: string,
  perPage: number = 5,
  page: number = 1
): Promise<PexelsVideoResponse> {
  const response = await fetch(
    `${VIDEOS_URL}/search?query=${encodeURIComponent(query)}&per_page=${perPage}&page=${page}`,
    {
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    }
  )

  if (!response.ok) {
    throw new Error(`Pexels Video API error: ${response.status}`)
  }

  return response.json()
}

export interface PexelsPhoto {
  id: number
  width: number
  height: number
  url: string
  photographer: string
  photographer_url: string
  src: {
    original: string
    large2x: string
    large: string
    medium: string
    small: string
    portrait: string
    landscape: string
    tiny: string
  }
  alt: string
}

export interface PexelsResponse {
  total_results: number
  page: number
  per_page: number
  photos: PexelsPhoto[]
  next_page?: string
}

export async function searchPhotos(
  query: string,
  perPage: number = 15,
  page: number = 1
): Promise<PexelsResponse> {
  const response = await fetch(
    `${BASE_URL}/search?query=${encodeURIComponent(query)}&per_page=${perPage}&page=${page}`,
    {
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    }
  )

  if (!response.ok) {
    throw new Error(`Pexels API error: ${response.status}`)
  }

  return response.json()
}

export async function getCuratedPhotos(
  perPage: number = 15,
  page: number = 1
): Promise<PexelsResponse> {
  const response = await fetch(
    `${BASE_URL}/curated?per_page=${perPage}&page=${page}`,
    {
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    }
  )

  if (!response.ok) {
    throw new Error(`Pexels API error: ${response.status}`)
  }

  return response.json()
}

// Pre-fetched beauty images/videos for the website (Pexels CDN)
export const beautyImages = {
  // Gallery images (Instagram-like, modern)
  gallery: [
    {
      id: 1,
      src: "https://images.pexels.com/photos/3738339/pexels-photo-3738339.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/3738339/pexels-photo-3738339.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Liso com brilho",
      category: "Alisamento",
      photographer: "Pexels",
    },
    {
      id: 2,
      src: "https://images.pexels.com/photos/5128268/pexels-photo-5128268.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/5128268/pexels-photo-5128268.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Cílios fio a fio",
      category: "Extensão de cílios",
      photographer: "Pexels",
    },
    {
      id: 3,
      src: "https://images.pexels.com/photos/5178001/pexels-photo-5178001.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/5178001/pexels-photo-5178001.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Sobrancelhas definidas",
      category: "Design de sobrancelhas",
      photographer: "Pexels",
    },
    {
      id: 4,
      src: "https://images.pexels.com/photos/3738359/pexels-photo-3738359.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/3738359/pexels-photo-3738359.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Antes e depois",
      category: "Transformação",
      photographer: "Pexels",
    },
    {
      id: 5,
      src: "https://images.pexels.com/photos/5128235/pexels-photo-5128235.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/5128235/pexels-photo-5128235.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Olhar marcante",
      category: "Cílios",
      photographer: "Pexels",
    },
    {
      id: 6,
      src: "https://images.pexels.com/photos/8826403/pexels-photo-8826403.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/8826403/pexels-photo-8826403.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Finalização perfeita",
      category: "Sobrancelhas",
      photographer: "Pexels",
    },
    {
      id: 7,
      src: "https://images.pexels.com/photos/8467969/pexels-photo-8467969.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/8467969/pexels-photo-8467969.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Resultado natural",
      category: "Alisamento",
      photographer: "Pexels",
    },
    {
      id: 8,
      src: "https://images.pexels.com/photos/5128220/pexels-photo-5128220.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/5128220/pexels-photo-5128220.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Volume e leveza",
      category: "Extensão de cílios",
      photographer: "Pexels",
    },
    {
      id: 9,
      src: "https://images.pexels.com/photos/15046690/pexels-photo-15046690.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/15046690/pexels-photo-15046690.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Design com simetria",
      category: "Sobrancelhas",
      photographer: "Pexels",
    },
    {
      id: 10,
      src: "https://images.pexels.com/photos/3738341/pexels-photo-3738341.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/3738341/pexels-photo-3738341.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Controle de frizz",
      category: "Alisamento",
      photographer: "Pexels",
    },
    {
      id: 11,
      src: "https://images.pexels.com/photos/7755680/pexels-photo-7755680.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/7755680/pexels-photo-7755680.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Studio beauty",
      category: "Salão",
      photographer: "Pexels",
    },
    {
      id: 12,
      src: "https://images.pexels.com/photos/7750115/pexels-photo-7750115.jpeg?auto=compress&cs=tinysrgb&w=800",
      srcLarge: "https://images.pexels.com/photos/7750115/pexels-photo-7750115.jpeg?auto=compress&cs=tinysrgb&w=1200",
      title: "Detalhes que importam",
      category: "Beleza",
      photographer: "Pexels",
    },
  ],

  hero: {
    fallback:
      "https://images.pexels.com/photos/7755680/pexels-photo-7755680.jpeg?auto=compress&cs=tinysrgb&w=1920",
  },

  // Videos (Pexels CDN)
  videos: {
    // Hero video: eyelash extension
    hero: "https://videos.pexels.com/video-files/7424019/7424019-uhd_2160_3840_30fps.mp4",
    // Booking/CTA video: hair straightening in salon
    booking: "https://videos.pexels.com/video-files/3741671/3741671-hd_1920_1080_25fps.mp4",
    // Alternative HD versions for fallback
    heroHD: "https://videos.pexels.com/video-files/7754495/7754495-hd_1920_1080_30fps.mp4",
    bookingHD: "https://videos.pexels.com/video-files/3741664/3741664-hd_1920_1080_25fps.mp4",
  },

  // Gallery preview images
  preview: [
    {
      id: 1,
      src: "https://images.pexels.com/photos/3738339/pexels-photo-3738339.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Alisamento capilar",
      category: "Alisamento",
    },
    {
      id: 2,
      src: "https://images.pexels.com/photos/5128268/pexels-photo-5128268.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Extensão de cílios",
      category: "Cílios",
    },
    {
      id: 3,
      src: "https://images.pexels.com/photos/5178001/pexels-photo-5178001.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Design de sobrancelhas",
      category: "Sobrancelhas",
    },
    {
      id: 4,
      src: "https://images.pexels.com/photos/3738359/pexels-photo-3738359.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Antes e depois",
      category: "Transformação",
    },
  ],
}
