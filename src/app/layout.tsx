import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Next Remotion Lab',
  description: 'A local infrastructure for testing Remotion compositions in Next.js.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
