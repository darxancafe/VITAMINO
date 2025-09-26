import { NextRequest, NextResponse } from 'next/server';
import { verifyOTP } from '@/lib/telegram';

// Временное хранилище OTP кодов (в продакшене использовать Redis)
const otpStore = new Map<string, { code: string; expiresAt: Date }>();

export async function POST(request: NextRequest) {
  try {
    const { phone, code } = await request.json();

    if (!phone || !code) {
      return NextResponse.json(
        { error: 'Номер телефона и код обязательны' },
        { status: 400 }
      );
    }

    // Получаем сохраненный OTP
    const storedOTP = otpStore.get(phone);

    if (!storedOTP) {
      return NextResponse.json(
        { error: 'OTP код не найден или истек' },
        { status: 400 }
      );
    }

    // Проверяем срок действия
    if (new Date() > storedOTP.expiresAt) {
      otpStore.delete(phone);
      return NextResponse.json(
        { error: 'OTP код истек' },
        { status: 400 }
      );
    }

    // Проверяем код
    const isValid = verifyOTP(phone, code, storedOTP.code);

    if (!isValid) {
      return NextResponse.json(
        { error: 'Неверный OTP код' },
        { status: 400 }
      );
    }

    // Удаляем использованный OTP
    otpStore.delete(phone);

    return NextResponse.json({
      success: true,
      message: 'OTP код подтвержден'
    });

  } catch (error) {
    console.error('Ошибка проверки OTP:', error);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера' },
      { status: 500 }
    );
  }
}
