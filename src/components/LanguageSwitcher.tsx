'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import { routing } from '@/i18n/routing';

type Locale = (typeof routing.locales)[number];

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('languages');

  const switchLanguage = (newLocale: Locale) => {
    // Убираем текущую локаль из пути
    const pathWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
    
    // Для русского языка убираем префикс, для остальных добавляем
    if (newLocale === 'ru') {
      router.push(pathWithoutLocale);
    } else {
      router.push(`/${newLocale}${pathWithoutLocale}`);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Globe className="h-4 w-4 text-gray-600" />
      <div className="flex gap-1">
        {routing.locales.map((loc) => (
          <Button
            key={loc}
            variant={locale === loc ? 'default' : 'ghost'}
            size="sm"
            onClick={() => switchLanguage(loc)}
            className={`px-2 py-1 text-xs ${
              locale === loc 
                ? 'bg-pink-500 text-white hover:bg-pink-600' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            {loc.toUpperCase()}
          </Button>
        ))}
      </div>
    </div>
  );
}
