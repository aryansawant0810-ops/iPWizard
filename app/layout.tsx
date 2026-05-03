import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Elegance 3D | Premium Experience',
  description: 'Premium 3D Landing Page with React Three Fiber',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="bg-[#0a0a0a] text-white font-sans antialiased selection:bg-[#00d2ff]/30" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
