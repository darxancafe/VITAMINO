'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, Phone } from 'lucide-react';
import { TelegramAuth } from '@/components/TelegramAuth';

export default function TelegramTestPage() {
  const [otpMethod, setOtpMethod] = useState<'telegram' | 'email'>('telegram');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string>('');

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult('');

    try {
      const response = await fetch('/api/auth/telegram/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone: phoneNumber }),
      });

      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setResult(`Ошибка: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-center">
            Тест Telegram OTP
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <TelegramAuth />
          
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-3">Тест OTP (старый способ)</h4>
            
            {/* Выбор метода OTP */}
            <div className="space-y-3">
              <Label>Способ получения кода</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant={otpMethod === 'telegram' ? 'default' : 'outline'}
                  className="flex items-center gap-2"
                  onClick={() => setOtpMethod('telegram')}
                >
                  <MessageCircle className="h-4 w-4" />
                  Telegram
                </Button>
                <Button
                  type="button"
                  variant={otpMethod === 'email' ? 'default' : 'outline'}
                  className="flex items-center gap-2"
                  onClick={() => setOtpMethod('email')}
                >
                  <Phone className="h-4 w-4" />
                  SMS
                </Button>
              </div>
            </div>

            <form onSubmit={handleSendOTP} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Номер телефона</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Отправка...' : `Отправить код через ${otpMethod === 'telegram' ? 'Telegram' : 'SMS'}`}
              </Button>
            </form>

            {result && (
              <div className="mt-4">
                <Label>Результат:</Label>
                <pre className="bg-gray-100 p-3 rounded text-xs overflow-auto">
                  {result}
                </pre>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
