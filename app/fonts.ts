import { Plus_Jakarta_Sans } from 'next/font/google';
// import localFont from 'next/font/local';

// Main font family of the site (replaces the earlier Gelasio interim and the planned Nyte Book).
export const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-jakarta',
  display: 'swap',
});

// Nyte Book is no longer used. Kept only as a reference in case the owner supplies licensed .woff2 files.
// export const nyte = localFont({
//   src: [{ path: './fonts/NyteBook.woff2', weight: '400', style: 'normal' }],
//   variable: '--font-nyte',
//   display: 'swap',
// });
