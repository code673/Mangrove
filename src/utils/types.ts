export interface Review {
  id?: string
  name: string
  rating: number
  comment: string
  location: string
  timestamp?: number
  avatar?: string
}

export interface TouristSpot {
  id: string
  name: string
  description: string
  hours: string
  phone: string
  address: string
  services: string[]
  images: string[]
  nearbyAttractions: string[]
}