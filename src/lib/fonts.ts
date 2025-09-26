import localFont from 'next/font/local'

export const ttNeoris = localFont({
  src: [
    {
      path: '../app/fonts/TT-Neoris-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../app/fonts/TT-Neoris-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../app/fonts/TT-Neoris-DemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  display: 'swap',
})
