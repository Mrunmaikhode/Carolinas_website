
import './globals.css';


export const metadata = {
  // title: "Carolinas.Dev",
  // description: 'Innovative Solutions for the Future',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
 
        {children}
      </body>
    </html>
  );
}
