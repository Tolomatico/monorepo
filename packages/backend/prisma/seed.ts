import { PrismaClient, OrderStatus } from '@prisma/client';

const prisma = new PrismaClient();

const nombresClientes = [
  'Juan Pérez',
  'María García',
  'Carlos Rodríguez',
  'Ana Martínez',
  'Luis López',
  'Laura Sánchez',
  'Pedro González',
  'Carmen Fernández',
  'Miguel Torres',
  'Isabel Ramírez',
  'Francisco Jiménez',
  'Lucía Martín',
  'Antonio Moreno',
  'Elena Díaz',
  'Roberto Ruiz',
  'Patricia Hernández',
  'Javier Gómez',
  'Sofía Vargas',
  'Manuel Castro',
  'Teresa Romero',
  'José Ángel Navarro',
  'Cristina Morales',
  'Ángel Delgado',
  'Mónica Ortiz',
  'Rafael Serrano',
  'Beatriz Molina',
  'Alberto Gutiérrez',
  'Natalia Alonso',
  'Fernando Blanco',
  'Adriana Méndez'
];

const productos = [
  'Laptop Dell XPS 15',
  'iPhone 15 Pro',
  'Samsung Galaxy S24',
  'iPad Pro 12.9"',
  'MacBook Pro M3',
  'Monitor LG 27" 4K',
  'Teclado Mecánico Logitech',
  'Mouse Inalámbrico Razer',
  'Auriculares Sony WH-1000XM5',
  'Cámara Canon EOS R5',
  'Tablet Samsung Galaxy Tab',
  'Smartwatch Apple Watch',
  'Auriculares AirPods Pro',
  'Monitor Asus ROG',
  'SSD Samsung 1TB',
  'GPU NVIDIA RTX 4090',
  'Procesador Intel i9',
  'Placa Base ASUS ROG',
  'Memoria RAM 32GB DDR5',
  'Fuente de Poder 850W',
  'Cascos Gaming SteelSeries',
  'Webcam Logitech C920',
  'Micrófono Blue Yeti',
  'Stream Deck Elgato',
  'Router WiFi 6',
  'Disco Duro Externo 2TB',
  'Cargador Inalámbrico',
  'Cable USB-C',
  'Hub USB-C 7 en 1',
  'Soporte para Monitor'
];

const estados: OrderStatus[] = ['pending', 'completed', 'cancelled'];

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function main() {

  await prisma.order.deleteMany();
  const totalOrders = 100; 
  const orders = [];

  for (let i = 0; i < totalOrders; i++) {
    orders.push({
      customer_name: getRandomElement(nombresClientes),
      item: getRandomElement(productos),
      quantity: getRandomNumber(1, 10),
      status: getRandomElement(estados)
    });
  }

  const batchSize = 100;
  let inserted = 0;

  for (let i = 0; i < orders.length; i += batchSize) {
    const batch = orders.slice(i, i + batchSize);
    await prisma.order.createMany({
      data: batch
    });
    inserted += batch.length;
    console.log(`✅ Insertadas ${inserted}/${totalOrders} órdenes...`);
  }

  console.log(`\n🎉 Seed completado! ${totalOrders} órdenes creadas.`);

}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
