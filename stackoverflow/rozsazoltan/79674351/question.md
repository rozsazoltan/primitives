# Stack Overflow Question 79674351

- Question ID: 79674351
- Title: Footer not at bottom of the page
- URL: https://stackoverflow.com/questions/79674351/footer-not-at-bottom-of-the-page
- Question author: El Pandario
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to have a footer at the bottom of my page but for some reason this one is sitting just under the first section of my Home Component

home component:
```
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <section>
      <div className="relative w-full h-screen">
        <div className="absolute inset-0 bg-cover bg-center z-0 filter brightness-60">
          <Image
            src="/images/ggh.jpg"
            alt="Background"
            layout="fill"
            objectFit="cover"
            priority
          />
        </div>
        <div className="relative z-20 flex flex-col items-center justify-center h-full px-4">
          <div className="max-w-3xl text-center mb-8">
            <h1 className="text-5xl font-bold mb-4 text-white">
              The exchange site for vacations between trusted individuals
            </h1>
          </div>
          <button
            className="px-6 py-3 bg-[#6aa086] hover:bg-blue-700 rounded-md text-lg text-white"
          >
            Get Started
          </button>
        </div>
        </section>
/* footer sitting here */

        <section className="bg-white py-16 px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 text-black">Get in Touch</h2>
            <button>
              Explore Listings
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
```

My footer.tsx file:
```
const Footer: FC = () => {
    return (
        <footer className="bg-gray-200 py-8 text-center text-sm text-gray-600">
            © {new Date().getFullYear()} Company name. All rights reserved.
        </footer>
    );
};

export default Footer;
```

Finally the layout.tsx file:
```
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar isLoggedIn={false} />
        {children}
        <Footer />
      </body>
    </html >
  );
}
```

I'm not sure what's the issue. It's like its considering that the first section is also the height of the whole component and it puts the footer right below even though there are more stuff after the first section.
