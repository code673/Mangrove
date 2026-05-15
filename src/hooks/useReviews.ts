import { useState, useEffect } from 'react'
import { Review } from '@/utils/types'

// Real reviews from Google (Panabo Mangrove Forest)
const mockReviews: Review[] = [
  {
    id: '1',
    name: 'Jonas Julius Abendan',
    rating: 5,
    comment:
      'This mangrove forest park is a remarkable natural site, featuring a thick mangrove forest with many straight-growing mangroves from different species. The area is rich in wildlife, and seeing so many giant mudskippers up close is truly amazing!',
    location: 'Mangrove Forest Park',
    timestamp: Date.now() - 86400000 * 90,
  },
  {
    id: '2',
    name: 'louiscris Ortega',
    rating: 5,
    comment:
      'Nice clear to relax i smell fresh air with mod😅 & the nature/scenery vibes are so great someday more develop more than 5yrs that\'s all',
    location: 'Mangrove Forest Park',
    timestamp: Date.now() - 86400000 * 90,
  },
  {
    id: '3',
    name: 'Acid Pink',
    rating: 5,
    comment:
      'I visited the place twice, the last time I did was late in the afternoon. High tide, very nice place. Make sure to put anti mosquito lotion, just to be safe.',
    location: 'Mangrove Forest Park',
    timestamp: Date.now() - 86400000 * 365,
  },
  {
    id: '4',
    name: 'Elizabeth Gallo',
    rating: 5,
    comment:
      'The place is very nice for nature study for kids. Observing the forest about its flora and fauna. The path way is really clean. It\'s a bit eery because there\'s no guard roaming the area.',
    location: 'Mangrove Forest Park',
    timestamp: Date.now() - 86400000 * 1095,
  },
  {
    id: '5',
    name: 'Nobilee Joy Sumakote',
    rating: 5,
    comment:
      'It\'s free and safe, perfect place to relax. Just a minute travel from the downtown area.',
    location: 'Mangrove Forest Park',
    timestamp: Date.now() - 86400000 * 330,
  },
  {
    id: '6',
    name: 'Cheizelyn Escobal',
    rating: 5,
    comment:
      'This place renders peace and tranquility. It\'s not so crowded thus, you can really enjoy it. Further, it\'s free, so you can visit anytime.',
    location: 'Mangrove Forest Park',
    timestamp: Date.now() - 86400000 * 365,
  },
  {
    id: '7',
    name: 'Zhing Cabasag',
    rating: 5,
    comment:
      'It\'s public place maintained by LGU and everyone is welcome to visit. Consider this place when you visit Panabo City.',
    location: 'Mangrove Forest Park',
    timestamp: Date.now() - 86400000 * 210,
  },
  {
    id: '8',
    name: 'Gerald Jay Lagarto',
    rating: 5,
    comment:
      'Although very far or at the very edge of the city. The place was really nice, especially in early morning. No people around just you and the nature. I think this is the best place to meditate.',
    location: 'Mangrove Forest Park',
    timestamp: Date.now() - 86400000 * 2190,
  },
  {
    id: '9',
    name: 'Earvin Ross Cabunoc',
    rating: 5,
    comment:
      'A Good tourist spot in panabo city. It is a plain walk under the mangrove park. It picturesque and instagrammable. No canteen nor resto inside so bring your picnic food.',
    location: 'Mangrove Forest Park',
    timestamp: Date.now() - 86400000 * 2190,
  },
  {
    id: '10',
    name: 'Eana',
    rating: 5,
    comment:
      'The place is scenic and serene great for walking and jogging. Overall a great tourist spot.',
    location: 'Mangrove Forest Park',
    timestamp: Date.now() - 86400000 * 1095,
  },
]

export const useReviews = (location: string) => {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Fetch reviews from Firebase or mock data
    const fetchReviews = async () => {
      try {
        setLoading(true)
        // Mock data for now - replace with Firebase call later
        const filteredReviews = mockReviews.filter(
          (review) => review.location === location
        )
        setReviews(filteredReviews)
        setError(null)
      } catch (err) {
        setError('Failed to load reviews')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [location])

  const addReview = async (review: Omit<Review, 'id' | 'timestamp'>) => {
    try {
      // Mock adding review - replace with Firebase call later
      const newReview: Review = {
        ...review,
        id: Date.now().toString(),
        timestamp: Date.now(),
      }
      setReviews((prev) => [newReview, ...prev])
      return newReview
    } catch (err) {
      setError('Failed to add review')
      throw err
    }
  }

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0

  return {
    reviews,
    loading,
    error,
    addReview,
    averageRating,
    totalReviews: reviews.length,
  }
}