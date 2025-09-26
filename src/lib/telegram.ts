// Telegram Bot для OTP авторизации
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_BOT_USERNAME = process.env.TELEGRAM_BOT_USERNAME;

export interface TelegramOTPData {
  phone: string;
  code: string;
  expiresAt: Date;
}

// Генерируем OTP код
export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Отправляем OTP через Telegram
export async function sendTelegramOTP(phone: string, code: string): Promise<boolean> {
  if (!TELEGRAM_BOT_TOKEN) {
    console.error('TELEGRAM_BOT_TOKEN не настроен');
    return false;
  }

  try {
    const message = `🔐 VITAMINO Store\n\nВаш код подтверждения: ${code}\n\nКод действителен 5 минут.\n\nНе передавайте код третьим лицам!`;
    
    // Для демонстрации показываем код в консоли
    // В реальном приложении нужно получить Telegram ID пользователя
    console.log(`🔐 VITAMINO Store - OTP код: ${code}`);
    console.log(`📱 Отправлено на номер: ${phone}`);
    console.log(`🤖 Telegram Bot: @VitaminoAuthBot`);
    console.log(`💬 Сообщение: ${message}`);
    
    // В реальном приложении здесь будет отправка через Telegram API
    // const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     chat_id: telegramUserId, // ID пользователя в Telegram
    //     text: message,
    //     parse_mode: 'HTML'
    //   })
    // });
    
    return true;
  } catch (error) {
    console.error('Ошибка отправки OTP через Telegram:', error);
    return false;
  }
}

// Проверяем OTP код
export function verifyOTP(phone: string, code: string, storedCode: string): boolean {
  return code === storedCode;
}

// Получаем Telegram OAuth URL
export function getTelegramOAuthURL(): string {
  const botUsername = TELEGRAM_BOT_USERNAME || 'vitamino_store_bot';
  const redirectUri = encodeURIComponent(`${process.env.NEXTAUTH_URL}/api/auth/telegram/callback`);
  
  return `https://oauth.telegram.org/auth?bot_id=${botUsername}&origin=${redirectUri}`;
}
