import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function createAdmin() {
  const email = 'fmdigitalagency.job@gmail.com';
  const password = '807522';
  
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = await prisma.user.upsert({
      where: { email },
      update: {
        passwordHash: hashedPassword,
        role: 'ADMIN',
      },
      create: {
        email,
        passwordHash: hashedPassword,
        name: 'Admin PharmaTrust',
        role: 'ADMIN',
      },
    });

    console.log('✅ Usuário Admin criado com sucesso!');
    console.log('ID (UUID):', user.id);
    console.log('E-mail:', user.email);
  } catch (error) {
    console.error('❌ Erro ao criar usuário:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();
