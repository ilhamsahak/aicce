import './globals.css';

export const metadata = {
  title: "AICCE'26 | AWAM International Conference on Civil Engineering",
  description:
    "The AWAM International Conference on Civil Engineering (AICCE'26) — Civil Engineering Excellence for a Resilient and Sustainable Tomorrow. Hosted by the School of Civil Engineering, Universiti Sains Malaysia.",
  keywords: [
    "AICCE",
    "civil engineering conference",
    "USM",
    "Universiti Sains Malaysia",
    "Penang",
    "sustainability",
    "AWAM",
  ],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
