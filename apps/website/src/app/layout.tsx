import './global.css';
import Providers from './providers';
import 'swiper/css/bundle';

export const metadata = {
  title: 'CorpCare – Financial Wellness',
  icons: {
    icon: '/images/favicon.png',
  },
  description:
    'Explore financial services with CorpCare – empowering your financial journey.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
