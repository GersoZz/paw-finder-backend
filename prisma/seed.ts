import { prisma } from '../src/config/prisma.js';

async function main() {
  await prisma.organization.createMany({
    data: [
      {
        name: 'Huellitas Felices',
        species: 'dog',
        breed: 'Labrador',
        description: 'Cachorro Labrador en busca de un hogar responsable.',
        contact: 'huellitasfelices@example.com',
      },
      {
        name: 'Refugio Patitas',
        species: 'cat',
        breed: undefined,
        description: 'Gatos adultos esterilizados y vacunados, disponibles para adopción.',
        contact: '+51 999 111 222',
      },
      {
        name: 'Adopta Perú',
        species: 'dog',
        breed: undefined,
        description: 'Perros rescatados de la calle, evaluados y listos para adoptar.',
        contact: 'adoptaperu@example.com',
      },
    ],
  });

  console.log('Seed completed: organizations created');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
