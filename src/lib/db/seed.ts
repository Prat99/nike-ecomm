import { db } from './index';
import { products } from './schema';

const nikeShoes = [
  {
    name: 'Nike Air Max 270',
    description: 'The Nike Air Max 270 delivers visible Air cushioning from heel to toe with a sleek, modern design.',
    price: '150.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/air-max-270-mens-shoes-KkLcGR.png',
    category: 'Running',
    brand: 'Nike'
  },
  {
    name: 'Nike Air Force 1 \'07',
    description: 'The radiance lives on in the Nike Air Force 1, the basketball original that puts a fresh spin on what you know best.',
    price: '110.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/air-force-1-07-mens-shoes-jBrhbr.png',
    category: 'Lifestyle',
    brand: 'Nike'
  },
  {
    name: 'Nike Air Max 90',
    description: 'Nothing as fly, nothing as comfortable, nothing as proven. The Nike Air Max 90 stays true to its OG running roots.',
    price: '120.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/zwxes8uud05rkuei1mpt/air-max-90-mens-shoes-6n3vKB.png',
    category: 'Lifestyle',
    brand: 'Nike'
  },
  {
    name: 'Nike Dunk Low',
    description: 'Created for the hardwood but taken to the streets, the Nike Dunk Low returns with crisp overlays and original team colors.',
    price: '100.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b1bcbca4-e853-4df7-b329-5be3c61ee057/dunk-low-mens-shoes-DDLKHD.png',
    category: 'Lifestyle',
    brand: 'Nike'
  },
  {
    name: 'Nike React Infinity Run Flyknit 3',
    description: 'A comfortable ride that\'s designed to help reduce injury and keep you on the run. More foam means better cushioning.',
    price: '160.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/8439f823-86cf-4086-81d2-4f9ff6d5c0c5/react-infinity-run-flyknit-3-mens-road-running-shoes-ZQGpbG.png',
    category: 'Running',
    brand: 'Nike'
  },
  {
    name: 'Nike Blazer Mid \'77',
    description: 'Praised by the likes of George Gervin, the Nike Blazer Mid brings old-school basketball style to your everyday look.',
    price: '100.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/2b83c4b2-e0c4-4a57-ac96-dc2892efe8e2/blazer-mid-77-mens-shoes-nw30B2.png',
    category: 'Lifestyle',
    brand: 'Nike'
  },
  {
    name: 'Nike Air Max 97',
    description: 'Featuring the original ripple design inspired by Japanese bullet trains, the Nike Air Max 97 lets you push your style full-speed ahead.',
    price: '170.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/skwgyb8t1nlh0akt4fke/air-max-97-mens-shoes-Hbts62.png',
    category: 'Lifestyle',
    brand: 'Nike'
  },
  {
    name: 'Nike Pegasus 40',
    description: 'A springy ride for every run, the Peg\'s familiar, just-for-you feel returns to help you accomplish your goals.',
    price: '130.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/fb7eda3c-5ac8-4d05-a18f-1c2c5e82e36e/air-zoom-pegasus-40-mens-road-running-shoes-Cx0tTs.png',
    category: 'Running',
    brand: 'Nike'
  },
  {
    name: 'Nike Court Vision Low',
    description: 'Inspired by basketball shoes of the \'80s, the Nike Court Vision Low brings retro appeal to your everyday look.',
    price: '75.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/e2d4368b-201f-4c70-8d8a-ce85d8c5c1c1/court-vision-low-mens-shoes-VtF8nq.png',
    category: 'Lifestyle',
    brand: 'Nike'
  },
  {
    name: 'Nike Air Max Plus',
    description: 'The Nike Air Max Plus delivers a comfortable ride with bold details inspired by palm trees and whale tails.',
    price: '170.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/a8b47c4c-2b8a-4b4b-8b4b-4b4b4b4b4b4b/air-max-plus-mens-shoes-Zn6LzD.png',
    category: 'Lifestyle',
    brand: 'Nike'
  },
  {
    name: 'Nike Revolution 6',
    description: 'The Nike Revolution 6 continues to evolve this running favorite with a design that\'s comfortable, lightweight and breathable.',
    price: '65.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/a0a300da-2e16-4483-ba64-9815cf0598ac/revolution-6-mens-road-running-shoes-NC8h4b.png',
    category: 'Running',
    brand: 'Nike'
  },
  {
    name: 'Nike SB Dunk Low Pro',
    description: 'The Nike SB Dunk Low Pro has the classic look you want with a comfortable feel that can take your skating to the next level.',
    price: '100.00',
    image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/726ad50e-1b3c-4f38-af1b-6bb2965c4ade/sb-dunk-low-pro-skate-shoes-ZLqrXF.png',
    category: 'Skateboarding',
    brand: 'Nike'
  }
];

export async function seedProducts() {
  try {
    console.log('Seeding products...');
    
    // Insert products
    await db.insert(products).values(nikeShoes);
    
    console.log('Products seeded successfully!');
  } catch (error) {
    console.error('Error seeding products:', error);
    throw error;
  }
}

// Run seed if this file is executed directly
if (require.main === module) {
  seedProducts()
    .then(() => {
      console.log('Seed completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exit(1);
    });
}
