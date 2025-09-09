import { db } from "./index";
import { products } from "./schema";

export async function truncateProducts() {
  try {
    console.log('Truncating products...');
    
    // Truncate products
    // await db.delete(products);
    await db.delete(products);
    
    console.log('Products truncated successfully!');
  } catch (error) {
    console.error('Error truncating products:', error);
    throw error;
  }
}

// Run truncate if this file is executed directly
if (require.main === module) {
  truncateProducts()
    .then(() => {
      console.log('Truncate completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Truncate failed:', error);
      process.exit(1);
    });
}