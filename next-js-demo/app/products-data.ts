export type Money = {
  currency: string
  amount: number
  listPrice?: number
  discountPercent?: number
}

export type Variant = {
  id: string
  sku?: string
  color?: string
  size?: string
  price?: Money
  images?: string[]
  stock?: number
}

export type Seller = {
  id: string
  name: string
  rating?: number
  dispatchFrom?: string
}

export type Shipping = {
  weightKg?: number
  dimensionsCm?: { w: number; h: number; d: number }
  estDeliveryDays?: [number, number]
  freeShipping?: boolean
  fastDelivery?: boolean
}

export type Product = {
  id: string
  sku?: string
  title: string
  shortDescription: string
  description?: string
  brand?: string
  category: string
  subcategory?: string
  tags?: string[]
  images: string[]
  price: Money
  rating?: number
  reviewCount?: number
  features?: string[]
  specifications?: Record<string, string>
  available: boolean
  stock?: number
  seller?: Seller
  shipping?: Shipping
  badges?: string[]
  variants?: Variant[]
  createdAt?: string
  updatedAt?: string
}

/**
 * Programmatically generate 50 sample products for demo/UI.
 * Replace placeholder images/values as needed.
 */
const BRANDS = [
  'Orion', 'Anchor', 'Nimbus', 'Tuneo', 'KitchenPro', 'Haven', 'Vertex', 'Luna', 'Astra', 'Pulse'
]

const CATEGORIES = [
  { category: 'Electronics', sub: 'Smartphones' },
  { category: 'Electronics', sub: 'Audio' },
  { category: 'Computers', sub: 'Laptops' },
  { category: 'Home Appliances', sub: 'Kitchen' },
  { category: 'Footwear', sub: 'Sports Shoes' },
  { category: 'Accessories', sub: 'Watches' },
  { category: 'Home & Living', sub: 'Furniture' },
  { category: 'Beauty', sub: 'Skincare' },
  { category: 'Toys', sub: 'Kids' },
  { category: 'Fitness', sub: 'Gear' }
]

const SELLERS = [
  { id: 'seller-1', name: 'Official Store', dispatchFrom: 'Mumbai', rating: 4.6 },
  { id: 'seller-2', name: 'TopSeller', dispatchFrom: 'Delhi', rating: 4.4 },
  { id: 'seller-3', name: 'QuickShip', dispatchFrom: 'Bengaluru', rating: 4.2 },
  { id: 'seller-4', name: 'HomeStore', dispatchFrom: 'Chennai', rating: 4.3 },
  { id: 'seller-5', name: 'GadgetHub', dispatchFrom: 'Hyderabad', rating: 4.5 }
]

const now = new Date().toISOString()

function makePrice(idx: number) {
  // Deterministic price generation
  const base = 799 + (idx % 10) * 250 + Math.floor(idx / 10) * 500
  const listPrice = Math.round(base * (1 + (5 + (idx % 6)) / 100))
  const discount = Math.round(((listPrice - base) / listPrice) * 100)
  return { currency: 'INR', amount: base, listPrice, discountPercent: discount }
}

function makeImages(title: string, idx: number) {
  const encoded = encodeURIComponent(title.replace(/\s+/g, '+'))
  return [
    `https://via.placeholder.com/600x600?text=${encoded}+${idx}+1`,
    `https://via.placeholder.com/600x600?text=${encoded}+${idx}+2`
  ]
}

export const PRODUCTS: Product[] = Array.from({ length: 50 }, (_, i) => {
  const index = i + 1
  const brand = BRANDS[i % BRANDS.length]
  const cat = CATEGORIES[i % CATEGORIES.length]
  const seller = SELLERS[i % SELLERS.length]
  const id = `prod-${1000 + index}`
  const model = `${brand}-${(Math.floor(Math.random() * 900) + 100)}` // small random-like model
  const title = `${brand} ${cat.sub} ${model}`
  const price = makePrice(index)
  const rating = +(3.8 + (i % 5) * 0.2).toFixed(1)
  const reviewCount = 20 + (index * 7) % 1200
  const stock = 10 + ((index * 13) % 500)
  const tags = [cat.sub.toLowerCase(), brand.toLowerCase()]
  const shortDescription = `Sample ${cat.sub} by ${brand} — model ${model}`
  const features =
    cat.category === 'Electronics'
      ? ['High performance', 'Compact design', '1 year warranty']
      : cat.category === 'Computers'
      ? ['Fast storage', 'Lightweight', 'Long battery life']
      : cat.category === 'Footwear'
      ? ['Breathable', 'Cushioned sole', 'Durable outsole']
      : ['Quality build', 'Value for money']

  const variants: Variant[] | undefined =
    index % 4 === 0
      ? [
          {
            id: `${id}-v1`,
            sku: `${model}-STD`,
            color: 'Black',
            price: { ...price },
            images: makeImages(title, index),
            stock: Math.max(0, Math.floor(stock * 0.6))
          },
          {
            id: `${id}-v2`,
            sku: `${model}-PLUS`,
            color: 'Blue',
            price: { ...price, amount: price.amount + 500 },
            images: makeImages(title, index),
            stock: Math.max(0, Math.floor(stock * 0.4))
          }
        ]
      : undefined

  return {
    id,
    sku: `${model}-${index}`,
    title,
    shortDescription,
    description: `${title} is a demo product used for UI and testing. It belongs to ${cat.category} > ${cat.sub}.`,
    brand,
    category: cat.category,
    subcategory: cat.sub,
    tags,
    images: makeImages(title, index),
    price,
    rating,
    reviewCount,
    features,
    specifications: {
      Model: model,
      Color: index % 3 === 0 ? 'Multiple' : 'Black',
      Warranty: '1 year',
      'Made in': 'India'
    },
    available: stock > 0,
    stock,
    seller: { id: seller.id, name: seller.name, rating: seller.rating, dispatchFrom: seller.dispatchFrom },
    shipping: {
      weightKg: +(0.1 + (index % 10) * 0.15).toFixed(2),
      estDeliveryDays: [2 + (index % 3), 5 + (index % 4)],
      freeShipping: index % 5 === 0,
      fastDelivery: index % 7 === 0
    },
    badges: index % 10 === 0 ? ['Bestseller'] : index % 6 === 0 ? ['Deal'] : undefined,
    variants,
    createdAt: now,
    updatedAt: now
  }
})

export default PRODUCTS