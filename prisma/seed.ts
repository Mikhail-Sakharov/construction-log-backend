import 'dotenv/config';
import {PrismaClient} from "@prisma/client";
import {PrismaPg} from "@prisma/adapter-pg";
import pg from "pg";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({adapter});

async function main() {
  const workTypes = [
    {name: 'Устройство опалубки', unit: 'м3'},
    {name: 'Армирование', unit: 'м.п.'},
    {name: 'Заливка опалубки', unit: 'м3'},
    {name: 'Демонтаж опалубки', unit: 'м.п.'},
    {name: 'Кладка перегородок', unit: 'м2'},
    {name: 'Устройство стяжки пола', unit: 'м2'},
    {name: 'Штукатурка стен', unit: 'м2'},
    {name: 'Вывоз мусора', unit: 'м3'},
  ];

  for (const workType of workTypes) {
    await prisma.workType.upsert({
      where: {name: workType.name},
      update: {},
      create: {name: workType.name, unit: workType.unit},
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
