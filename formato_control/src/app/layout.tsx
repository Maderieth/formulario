'use client'
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Carga las fuentes Geist Sans y Geist Mono
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Crea un tema oscuro de MUI
const theme = createTheme({
  palette: {
    mode: 'dark',
  },
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Proveedor de caché para el enrutador de la aplicación Next.js 13+ */}
        <AppRouterCacheProvider>
          {/* Proveedor de tema de MUI */}
          <ThemeProvider theme={theme}>
            {/* Resetea los estilos CSS para unificar la apariencia en todos los navegadores */}
            <CssBaseline />
            {/* Renderiza los componentes hijos */}
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
