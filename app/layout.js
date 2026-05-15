export const metadata = {
  title: 'Transport & Oldtimer Service',
  description: 'Transporte und Oldtimerfahrten in der Schweiz',
}

import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
