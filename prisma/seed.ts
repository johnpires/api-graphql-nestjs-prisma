import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed...');

  const admin = await prisma.user.upsert({
    where: { email: 'admin@destinodev.com' },
    update: {},
    create: {
      name: 'Admin DestinoDev',
      email: 'admin@destinodev.com',
      password: await bcrypt.hash('senha123', 10),
      role: 'ADMIN',
    },
  });

  const user = await prisma.user.upsert({
    where: { email: 'joao@email.com' },
    update: {},
    create: {
      name: 'João Silva',
      email: 'joao@email.com',
      password: await bcrypt.hash('senha123', 10),
    },
  });

  const posts = [];
  for (let i = 1; i <= 10; i++) {
    const post = await prisma.post.create({
      data: {
        title: `Post de Exemplo ${i}: GraphQL com NestJS`,
        content: `Este é o conteúdo do post ${i}. Vamos explorar os recursos avançados do GraphQL com NestJS, Prisma e DataLoader para construir APIs production-ready.`,
        published: i <= 8,
        viewCount: Math.floor(Math.random() * 500),
        authorId: i % 3 === 0 ? admin.id : user.id,
      },
    });
    posts.push(post);
  }

  for (const post of posts.slice(0, 5)) {
    await prisma.comment.createMany({
      data: [
        { content: 'Excelente post! Muito didático.', authorId: admin.id, postId: post.id },
        { content: 'Aprendi muito, obrigado!', authorId: user.id, postId: post.id },
      ],
    });
  }

  console.log(`✅ Seed concluído:`);
  console.log(`   👤 Admin: ${admin.email}`);
  console.log(`   👤 User: ${user.email}`);
  console.log(`   📝 Posts: ${posts.length}`);
  console.log(`\n🔑 Credenciais de teste:`);
  console.log(`   Email: joao@email.com`);
  console.log(`   Senha: senha123`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
