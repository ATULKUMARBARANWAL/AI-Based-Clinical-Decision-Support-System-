import "@/styles/globals.css";
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'CarePulse | Clinical Decision Support',
  description: 'Clinical decision support prototype'
};
export default function RootLayout({ children }: {
  children: React.ReactNode;
}) {
  return <html lang="en-GB">
    <body>
      {children}
    </body>
  </html>;
}
