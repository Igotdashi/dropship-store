import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';

export const metadata: Metadata = {
  title: 'PyQuest - Learn Python Through Interactive Challenges',
  description: 'Master Python programming with hands-on coding challenges, real-time feedback, and gamified progression. Write real code in your browser.',
  keywords: ['python', 'learn python', 'coding game', 'programming challenges', 'interactive coding'],
  openGraph: {
    title: 'PyQuest - Learn Python Through Interactive Challenges',
    description: 'Master Python with hands-on coding challenges and gamified learning.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-surface-50 antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
