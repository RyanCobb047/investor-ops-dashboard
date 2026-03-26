import './globals.css';

export const metadata = {
  title: 'Investor Ops Dashboard Prototype',
  description: 'Local prototype for a real-estate investor operations dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
