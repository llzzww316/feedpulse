import './globals.css';

export const metadata = {
  title: 'FeedPulse - AI-Powered User Feedback Analysis',
  description: 'Stop Guessing, Start Listening. AI-powered feedback analysis that tells you exactly what your users want.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white antialiased">{children}</body>
    </html>
  );
}
