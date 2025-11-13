import { Providers } from '@/components/providers'
import type { Metadata } from 'next'
import { Noto_Serif_Bengali, Roboto } from 'next/font/google'
import './globals.css'

const notoSerifBengali = Noto_Serif_Bengali({ 
  subsets: ['latin', 'bengali'],
  weight: ['400', '600', '700'],
  variable: '--font-bengali'
})

const roboto = Roboto({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto'
})

export const metadata: Metadata = {
  title: 'UTA BSO — বাংলাদেশের সংস্কৃতি এখানে: A Home Away from Home',
  description: 'Celebrate Bangladesh culture at UTA: Pohela Boishakh, Victory Day, rivers, rickshaws, and heritage',
  keywords: ['BSO', 'UTA', 'Bangladesh', 'Bengali Culture', 'Arlington', 'Pohela Boishakh', 'Victory Day'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${notoSerifBengali.variable} ${roboto.variable}`}>
      <body className={roboto.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
