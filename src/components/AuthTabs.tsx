'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  User, 
  Phone, 
  CheckCircle,
  MessageCircle
} from 'lucide-react';
import { TelegramAuth } from './TelegramAuth';

interface AuthTabsProps {
  onClose: () => void;
}

export function AuthTabs({ onClose }: AuthTabsProps) {
  const [activeTab, setActiveTab] = useState('telegram');
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [name, setName] = useState('');
  const [otpMethod, setOtpMethod] = useState<'telegram' | 'email'>('telegram');

  const handleOtpLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/auth/telegram/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone: phoneNumber }),
      });

      const data = await response.json();
      
      if (data.success) {
        setOtpSent(true);
      } else {
        alert(data.error || 'Ошибка отправки OTP');
      }
    } catch (error) {
      console.error('Ошибка отправки OTP:', error);
      alert('Ошибка отправки OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/auth/telegram/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone: phoneNumber, code: otpCode }),
      });

      const data = await response.json();
      
      if (data.success) {
        onClose();
        // Здесь можно добавить логику входа в систему
      } else {
        alert(data.error || 'Ошибка проверки OTP');
      }
    } catch (error) {
      console.error('Ошибка проверки OTP:', error);
      alert('Ошибка проверки OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Здесь будет логика регистрации
    setTimeout(() => {
      setIsLoading(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="telegram">Telegram</TabsTrigger>
          <TabsTrigger value="otp">OTP</TabsTrigger>
          <TabsTrigger value="register">Регистрация</TabsTrigger>
        </TabsList>

        {/* Telegram OAuth */}
        <TabsContent value="telegram" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <TelegramAuth onClose={onClose} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Регистрация */}
        <TabsContent value="register" className="space-y-4">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <User className="h-5 w-5" />
                Создать аккаунт
              </CardTitle>
              <CardDescription>
                Зарегистрируйтесь для получения персональных предложений
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="register-name">Имя</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="register-name"
                      type="text"
                      placeholder="Введите ваше имя"
                      className="pl-10"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="register-phone">Номер телефона</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="register-phone"
                      type="tel"
                      placeholder="+998 90 123 45 67"
                      className="pl-10"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <input type="checkbox" className="mt-1 rounded" required />
                  <span className="text-sm text-gray-600">
                    Я согласен с{' '}
                    <Button variant="link" className="p-0 h-auto text-sm">
                      условиями использования
                    </Button>{' '}
                    и{' '}
                    <Button variant="link" className="p-0 h-auto text-sm">
                      политикой конфиденциальности
                    </Button>
                  </span>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* OTP */}
        <TabsContent value="otp" className="space-y-4">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                {otpMethod === 'telegram' ? (
                  <MessageCircle className="h-5 w-5 text-blue-500" />
                ) : (
                  <Phone className="h-5 w-5" />
                )}
                {otpSent ? 'Подтверждение OTP' : 'Вход по OTP'}
              </CardTitle>
              <CardDescription>
                {otpSent 
                  ? `Введите код подтверждения, отправленный через ${otpMethod === 'telegram' ? 'Telegram' : 'SMS'}`
                  : 'Выберите способ получения кода подтверждения'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!otpSent ? (
                <form onSubmit={handleOtpLogin} className="space-y-4">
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
                    
                    {otpMethod === 'telegram' && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <p className="text-sm text-blue-800">
                          <strong>Важно:</strong> Сначала напишите боту @VitaminoAuthBot в Telegram, 
                          чтобы он мог отправлять вам коды подтверждения.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="otp-phone">Номер телефона</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="otp-phone"
                        type="tel"
                        placeholder="+998 90 123 45 67"
                        className="pl-10"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Отправка...' : `Отправить код через ${otpMethod === 'telegram' ? 'Telegram' : 'SMS'}`}
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleOtpVerify} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="otp-code">Код подтверждения</Label>
                    <div className="relative">
                      <CheckCircle className="absolute left-3 top-3 h-4 w-4 text-green-500" />
                      <Input
                        id="otp-code"
                        type="text"
                        placeholder="Введите 6-значный код"
                        className="pl-10 text-center text-lg tracking-widest"
                        maxLength={6}
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        required
                      />
                    </div>
                    <p className="text-sm text-gray-500 text-center">
                      Код отправлен на {phoneNumber} через {otpMethod === 'telegram' ? 'Telegram' : 'SMS'}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setOtpSent(false)}
                    >
                      Изменить номер
                    </Button>
                    <Button type="submit" className="flex-1" disabled={isLoading || otpCode.length !== 6}>
                      {isLoading ? 'Проверка...' : 'Подтвердить'}
                    </Button>
                  </div>

                  <div className="text-center">
                    <Button variant="link" className="p-0 h-auto text-sm">
                      Отправить код повторно (59)
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
