'use server';

import { z } from 'zod';
import { prisma } from '@/lib/db';
import { sanitizeFormData } from '@/lib/security';
import { createSession } from '@/lib/auth';
import bcrypt from 'bcryptjs';

const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
});

export async function loginAction(formData: FormData) {
  // 1. Sanitização XSS automática
  const sanitizedData = sanitizeFormData(formData);
  
  // 2. Validação de Schema com Zod
  const result = loginSchema.safeParse(sanitizedData);
  
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  const { email, password } = result.data;

  try {
    // 3. Busca o usuário (UUID automático no banco)
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return { error: 'Credenciais inválidas' };
    }

    // 4. Verificação de senha segura com bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return { error: 'Credenciais inválidas' };
    }

    // 5. Tokenização da Sessão (JWT + Cookie Seguro)
    await createSession(user.id);

    return { success: true };
  } catch (error) {
    console.error('Login error:', error);
    return { error: 'Ocorreu um erro no servidor' };
  }
}
