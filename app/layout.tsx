import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {

  title: "Hassan & Safa Wedding Invitation",

  description:
    "Join us for Hassan Eltaher and Safa Ehab wedding celebration on 06 September 2026 at 7:00 PM.",


  keywords: [
    "Wedding",
    "Hassan Eltaher",
    "Safa Ehab",
    "Wedding Invitation",
    "06 September 2026"
  ],


  openGraph: {

    title:
      "Hassan & Safa Wedding Invitation",

    description:
      "06 September 2026 | 7:00 PM | Dar Al-Mosha Hotel",

    type:
      "website",

    locale:
      "en_US",

    images: [
      {
        url:
          "/wedding-cover.jpg",

        width:
          1200,

        height:
          630,

        alt:
          "Hassan & Safa Wedding Invitation"
      }
    ]

  },


  twitter: {

    card:
      "summary_large_image",

    title:
      "Hassan & Safa Wedding Invitation",

    description:
      "06 September 2026 | 7:00 PM",

    images:
      [
        "/wedding-cover.jpg"
      ]

  },


  icons: {

    icon:
      "/favicon.ico"

  }

};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  return (

    <html
      lang="en"
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
        h-full
        antialiased
      `}
    >

      <body
        className="
          min-h-full
          flex
          flex-col
          bg-black
        "
      >

        {children}

      </body>


    </html>

  );

}