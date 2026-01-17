// /* eslint-disable prettier/prettier */
// /* eslint-disable @typescript-eslint/no-unsafe-return */
// /* eslint-disable @typescript-eslint/no-unsafe-member-access */
// /* eslint-disable @typescript-eslint/no-unsafe-call */
// /* eslint-disable @typescript-eslint/no-unsafe-assignment */
// import { PrismaClient } from '@prisma/client';
// import { PrismaPg } from '@prisma/adapter-pg';

// const adapter = new PrismaPg({
//   connectionString:
//     'postgresql://postgres:password@localhost:5432/inventory_db?schema=public',
// });
// const prisma = new PrismaClient({ adapter: adapter });

// async function main() {
//   // 1. Create a Warehouse
//   // const mumbai = await prisma.warehouse.create({
//   //   data: { name: 'Mumbai Central', "location":'Mumbai', "capacity": 2000 },
//   // });

//   // 2. Create a Product
//   const laptop = await prisma.product.create({
//     data: {
//       sku: 'LAP-DELL-XPS-15',
//       name: 'Dell XPS 15',
//       price: 150000,
//     },
//   });

//   // 3. Initialize Balance
//   await prisma.inventoryBalance.create({
//     data: {
//       productId: laptop.id,
//       warehouseId: mumbai.id,
//       quantity: 50,
//     },
//   });

//   console.log('Seed data created successfully! 🌱');
// }

// main()
//   .catch((e) => console.error(e))
//   .finally(async () => await prisma.$disconnect());
