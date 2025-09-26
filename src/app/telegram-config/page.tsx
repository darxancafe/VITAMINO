'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export default function TelegramConfigPage() {
  const appId = process.env.NEXT_PUBLIC_TELEGRAM_APP_ID;
  const appHash = process.env.TELEGRAM_APP_HASH;
  
  const isAppIdConfigured = appId && appId !== 'your_telegram_app_id_here';
  const isAppHashConfigured = appHash && appHash !== 'your_telegram_app_hash_here';
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-center">
            Настройка Telegram OAuth
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          
          {/* Статус конфигурации */}
          <div className="space-y-4">
            <h3 className="font-semibold">Статус конфигурации:</h3>
            
            <div className="flex items-center gap-3">
              {isAppIdConfigured ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500" />
              )}
              <span>App ID: {isAppIdConfigured ? 'Настроен' : 'Не настроен'}</span>
              {isAppIdConfigured && (
                <Badge variant="secondary">{appId}</Badge>
              )}
            </div>
            
            <div className="flex items-center gap-3">
              {isAppHashConfigured ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500" />
              )}
              <span>App Hash: {isAppHashConfigured ? 'Настроен' : 'Не настроен'}</span>
              {isAppHashConfigured && (
                <Badge variant="secondary">••••••••</Badge>
              )}
            </div>
          </div>

          {/* Инструкции */}
          <div className="space-y-4">
            <h3 className="font-semibold">Инструкции по настройке:</h3>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                <div className="space-y-2">
                  <p className="font-medium text-blue-900">1. Создайте Telegram App:</p>
                  <ol className="text-sm text-blue-800 space-y-1 ml-4">
                    <li>• Откройте @BotFather в Telegram</li>
                    <li>• Отправьте команду /newapp</li>
                    <li>• Выберите бота @VitaminoAuthBot</li>
                    <li>• Введите название: VITAMINO Store</li>
                    <li>• Введите описание: Онлайн магазин витаминов</li>
                    <li>• Введите URL: http://localhost:3002</li>
                    <li>• Скопируйте App ID и App Hash</li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                <div className="space-y-2">
                  <p className="font-medium text-green-900">2. Обновите .env.local:</p>
                  <pre className="text-sm text-green-800 bg-green-100 p-2 rounded">
{`NEXT_PUBLIC_TELEGRAM_APP_ID=ваш_app_id_здесь
TELEGRAM_APP_HASH=ваш_app_hash_здесь`}
                  </pre>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                <div className="space-y-2">
                  <p className="font-medium text-yellow-900">3. Перезапустите сервер:</p>
                  <p className="text-sm text-yellow-800">
                    После обновления .env.local перезапустите dev сервер командой:
                  </p>
                  <pre className="text-sm text-yellow-800 bg-yellow-100 p-2 rounded">
                    pnpm dev --port 3002
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Тестирование */}
          {isAppIdConfigured && isAppHashConfigured && (
            <div className="space-y-4">
              <h3 className="font-semibold">Готово к тестированию!</h3>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800">
                  ✅ Все настройки выполнены! Теперь вы можете протестировать авторизацию через Telegram.
                </p>
              </div>
            </div>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
