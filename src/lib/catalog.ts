export type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  compareAt?: number;
  unit: string;
  origin: string;
  producer: string;
  rating: number;
  reviews: number;
  badge?: string;
};

export const categories = [
  {
    name: "Pickles & chutneys",
    detail: "Small-batch, family recipes",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Fresh fruits",
    detail: "Picked at their seasonal best",
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Vegetables",
    detail: "Fresh from nearby farms",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Grains & pulses",
    detail: "Everyday staples, thoughtfully grown",
    image:
      "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Spices & masalas",
    detail: "Fragrant, freshly ground",
    image:
      "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Northeast finds",
    detail: "Treasures from India's East",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=85",
  },
];
export const products: Product[] = [
  {
    id: "mango-pickle",
    name: "Grandma's mango pickle",
    category: "Pickles & chutneys",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
    price: 249,
    compareAt: 299,
    unit: "250 g",
    origin: "Nagaon, Assam",
    producer: "Bora Family Kitchen",
    rating: 4.9,
    reviews: 128,
    badge: "Bestseller",
  },
  {
    id: "assam-lemon",
    name: "Assam lemon pickle",
    category: "Pickles & chutneys",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
    price: 229,
    unit: "250 g",
    origin: "Jorhat, Assam",
    producer: "Mising Hearth",
    rating: 4.8,
    reviews: 86,
    badge: "From Assam",
  },
  {
    id: "wild-honey",
    name: "Hillside wildflower honey",
    category: "Traditional foods",
    image:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=900&q=85",
    price: 395,
    compareAt: 450,
    unit: "500 g",
    origin: "Karbi Anglong, Assam",
    producer: "Hillside Harvest Co.",
    rating: 4.9,
    reviews: 74,
    badge: "Small batch",
  },
  {
    id: "lakadong-turmeric",
    name: "Lakadong turmeric powder",
    category: "Spices & masalas",
    image:
      "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=900&q=85",
    price: 185,
    unit: "100 g",
    origin: "West Jaintia Hills, Meghalaya",
    producer: "Ieng Women's Collective",
    rating: 4.8,
    reviews: 63,
    badge: "From Meghalaya",
  },
  {
    id: "seasonal-mango",
    name: "Farm-picked Kesar mangoes",
    category: "Fresh fruits",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=85",
    price: 320,
    unit: "1 kg",
    origin: "Gir, Gujarat",
    producer: "Patel Orchard",
    rating: 4.7,
    reviews: 51,
    badge: "In season",
  },
  {
    id: "farm-greens",
    name: "Today's garden greens",
    category: "Vegetables",
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=85",
    price: 65,
    unit: "250 g",
    origin: "Sonapur, Assam",
    producer: "Brahmaputra Valley Growers",
    rating: 4.8,
    reviews: 39,
    badge: "Picked today",
  },
  {
    id: "red-rice",
    name: "Joha aromatic rice",
    category: "Grains & pulses",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85",
    price: 210,
    unit: "1 kg",
    origin: "Sivasagar, Assam",
    producer: "Aideo Farmer Collective",
    rating: 4.9,
    reviews: 92,
    badge: "From Assam",
  },
  {
    id: "black-pepper",
    name: "Whole black pepper",
    category: "Spices & masalas",
    image:
      "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=900&q=85",
    price: 145,
    unit: "100 g",
    origin: "Idukki, Kerala",
    producer: "Malabar Spice House",
    rating: 4.7,
    reviews: 44,
  },
];
