import { NextRequest, NextResponse } from 'next/server';
import { generateOTP, sendTelegramOTP } from '@/lib/telegram';

// Временное хранилище OTP кодов (в продакшене использовать Redis)
const otpStore = new Map<string, { code: string; expiresAt: Date }>();

export async function POST(request: NextRequest) {
  try {
    const { phone } = await request.json();

    if (!phone) {
      return NextResponse.json(
        { error: 'Номер телефона обязателен' },
        { status: 400 }
      );
    }

    // Генерируем OTP код
    const code = generateOTP();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 минут

    // Сохраняем в временном хранилище
    otpStore.set(phone, { code, expiresAt });

    // Отправляем через Telegram
    const sent = await sendTelegramOTP(phone, code);

    if (!sent) {
      return NextResponse.json(
        { error: 'Ошибка отправки OTP' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'OTP код отправлен через Telegram'
    });

  } catch (error) {
    console.error('Ошибка отправки OTP:', error);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}
