import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Juan Pablo Lovera Romero | IA aplicada, automatización y operación crítica',
  description:
    'Consultor senior en soporte L3, observabilidad, automatización e IA aplicada. Perfil orientado a continuidad operativa, troubleshooting complejo y ejecución real.',
  openGraph: {
    title: 'Juan Pablo Lovera Romero | Perfil profesional',
    description:
      'Consultor senior en soporte L3, observabilidad, automatización e IA aplicada.',
    type: 'website',
    locale: 'es_CL'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
