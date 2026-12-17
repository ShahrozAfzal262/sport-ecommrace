// All product and page data lives here, so text and prices are easy to change.
// Image paths point to files in public/images.

export const categories = [
  { name: 'Football', image: '/images/sp2.png', text: 'Boots, balls and training gear for every pitch.' },
  { name: 'Cricket', image: '/images/sp13.png', text: 'Helmets, pads, gloves and match balls.' },
  { name: 'Tennis', image: '/images/sp8.png', text: 'Rackets, apparel and court essentials.' },
  { name: 'Footwear', image: '/images/sn1.png', text: 'Running shoes and everyday sneakers.' },
]

export const filters = ['All', 'Helmet', 'Pads', 'Gloves', 'Balls', 'Shoes']

export const products = [
  { id: 1, name: 'Pro Speed Football Helmet', type: 'Helmet', price: 120, oldPrice: 150, rating: 4.8, image: '/images/sp9.png', tag: 'New' },
  { id: 2, name: 'Velocity Red Helmet', type: 'Helmet', price: 135, rating: 4.9, image: '/images/sp10.png', tag: 'Best seller' },
  { id: 3, name: 'Classic Cricket Helmet', type: 'Helmet', price: 85, rating: 4.7, image: '/images/sp14.png', fill: true },
  { id: 4, name: 'Elite Cricket Helmet', type: 'Helmet', price: 95, oldPrice: 110, rating: 4.6, image: '/images/sp16.png', tag: '-15%' },
  { id: 5, name: 'Navy Batting Pads', type: 'Pads', price: 60, rating: 4.5, image: '/images/sp17.png' },
  { id: 6, name: 'Red Batting Pads', type: 'Pads', price: 65, rating: 4.8, image: '/images/sp18.png', tag: 'New' },
  { id: 7, name: 'Thigh Guard Pads', type: 'Pads', price: 40, rating: 4.4, image: '/images/sp19.png' },
  { id: 8, name: 'Pro Batting Gloves', type: 'Gloves', price: 45, oldPrice: 55, rating: 4.7, image: '/images/sp15.png', tag: '-18%' },
  { id: 9, name: 'American Football', type: 'Balls', price: 30, rating: 4.6, image: '/images/sp11.png' },
  { id: 10, name: 'Match Soccer Ball', type: 'Balls', price: 28, rating: 4.8, image: '/images/sp12.png', tag: 'Best seller' },
  { id: 11, name: 'Leather Cricket Ball', type: 'Balls', price: 15, rating: 4.5, image: '/images/sp13.png', fill: true },
  { id: 12, name: 'Air Run Shoes', type: 'Shoes', price: 89, oldPrice: 99, rating: 4.9, image: '/images/sh16.png', tag: '-10%' },
  { id: 13, name: 'Street Sneakers', type: 'Shoes', price: 75, rating: 4.6, image: '/images/sn1.png', fill: true },
  { id: 14, name: 'Limited Edition Gloves', type: 'Gloves', price: 58, rating: 4.8, image: '/images/glove.png', fill: true, tag: 'Limited' },
  { id: 15, name: 'Cannon Batting Gloves', type: 'Gloves', price: 52, oldPrice: 60, rating: 4.7, image: '/images/glove2.png', tag: '-13%' },
  { id: 16, name: 'Green Gold Gloves', type: 'Gloves', price: 49, rating: 4.6, image: '/images/glove3.png', tag: 'New' },
  { id: 17, name: 'Keeper Leg Guards', type: 'Pads', price: 55, rating: 4.5, image: '/images/sp22.png' },
]

// Products shown in the small cards at the bottom of the hero
export const heroProducts = [2, 6, 8, 10]

export const testimonials = [
  { name: 'Sara Khan', role: 'Tennis player', image: '/images/sp8.png', text: 'Wow, this gear is way better than I expected! It feels super solid, comfy, and perfect for my workouts.' },
  { name: 'Ali Raza', role: 'Football coach', image: '/images/sp6.png', text: 'Ordered balls and boots for my whole team. Delivery was fast and the quality is top class.' },
  { name: 'Hamza Ahmed', role: 'Club cricketer', image: '/images/sp16.png', text: 'The helmet fits perfectly and the pads are light. I feel much more confident at the crease.' },
  { name: 'Ayesha Malik', role: 'Tennis coach', image: '/images/sp7.png', text: 'Great range of court essentials. My students love the shoes and the prices are fair.' },
  { name: 'Usman Tariq', role: 'Weekend runner', image: '/images/sh16.png', text: 'The running shoes are so comfortable. Easy returns and friendly support too.' },
]

// Details shown when a product is opened (same for every product of a type)
export const typeDetails = {
  Helmet: {
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'Lightweight shell with impact-absorbing foam lining and an adjustable fit system. Built to keep you protected and comfortable through every session.',
    features: ['Impact-absorbing inner padding', 'Ventilated for airflow', 'Adjustable chin strap'],
  },
  Pads: {
    sizes: ['Youth', 'Men', 'Large Men'],
    desc: 'High-density foam protection with a light, flexible build so you can move freely. Secure straps keep the pads in place all game long.',
    features: ['High-density foam', 'Lightweight and flexible', 'Secure velcro straps'],
  },
  Gloves: {
    sizes: ['S', 'M', 'L'],
    desc: 'Premium leather palm for a strong grip and finger protection with sectioned padding. Breathable mesh keeps hands cool under pressure.',
    features: ['Premium leather palm', 'Sectioned finger padding', 'Breathable mesh back'],
  },
  Balls: {
    sizes: [],
    desc: 'Match-quality construction with a durable outer cover and consistent shape, made for training and competitive play.',
    features: ['Match-quality build', 'Durable outer cover', 'Holds shape and bounce'],
  },
  Shoes: {
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    desc: 'Breathable upper with a cushioned midsole for all-day comfort. A grippy outsole gives you traction for training, running and everyday wear.',
    features: ['Breathable mesh upper', 'Cushioned midsole', 'High-grip outsole'],
  },
}
