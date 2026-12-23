# Stack Overflow Question 79519717

- Question ID: 79519717
- Title: Daisy ui dynamic(come from api) theme color not working
- URL: https://stackoverflow.com/questions/79519717/daisy-ui-dynamiccome-from-api-theme-color-not-working
- Question author: Md Rasel Mahmud
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

i have a project which is build by nextjs, tailwindcss + daisyui now I want to make the theme color dynamic like my theme colors is come from the ***API***. but its not working I do some configure in my tailwind CSS config then only background color and text color is working others like opacity `bg-primary/10 btn-primary badge-primary` etc not working.

my tailwind.config.js file code

```/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary-color)",
        secondary: "var(--secondary-color)",
        accent: "var(--accent-color)",
        success: "var(--success-color)",
        error: "var(--error-color)",
        light: "var(--light-color)",
        base100: "var(--base-100)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("daisyui")],
};
 ```


my nextjs layout.js without imports

```

// Fetch site data
async function fetchSiteInfo(storeUserName) {
  if (!storeUserName) return {};
  const response = await apiClient.get(
    `${API_ROUTES.getSiteInfo}?storeUserName=${storeUserName}`,
    { ssr: true, session: null }
  );

  return response?.data || {};
}

export async function generateMetadata() {
  const cookiesInstance = await cookies();
  const storeUserName = cookiesInstance.get("store")?.value;
  const { setting } = await fetchSiteInfo(storeUserName);

  return {
    title: setting?.applicationName || "E-com Management",
    description: setting?.metaDescription || "Information not available",
    icons: {
      icon: setting?.favicon
        ? `${process.env.NEXT_PUBLIC_STORAGE_BASE_URL}${setting?.favicon}`
        : "/path-to-default-favicon.ico", // Default favicon path
    },
  };
}

// RootLayout Component
export default async function RootLayout({ children }) {
  const cookiesInstance = await cookies();
  const storeUserName = cookiesInstance.get("store")?.value;
  // Fetch data and session info
  const session = await auth();
  const locale = (await getLocale()) || "en";
  const messages = (await getMessages()) || {};
  const { setting } = await fetchSiteInfo(storeUserName);

  // Define theme with fallback values
  const theme = {
    primaryColor: setting?.primaryColor || "#f04d7e",
    secondaryColor: setting?.secondaryColor || "#ef4444",
    accentColor: setting?.accentColor || "#10b981",
    successColor: setting?.successColor || "#22c55e",
    errorColor: setting?.errorColor || "#f87171",
    lightColor: setting?.lightColor || "#f3f4f6",
    loadingColor: setting?.loadingColor || "#f3f4f6",
    backgroundColor: setting?.backgroundColor || "#ffffff",
  };

  return (
    <html lang={locale}>
      <head>
        <meta
          name="description"
          content={setting?.metaTitle || "Information not available"}
        />
        <meta
          name="description"
          content={setting?.metaDescription || "Information not available"}
        />
        <meta
          name="keywords"
          content={setting?.keywords || "e-commerce, online store, shop"}
        />
        <meta name="robots" content="index, follow" />
        <style>
          {`:root {
            --primary-color: ${theme.primaryColor};
            --secondary-color: ${theme.secondaryColor};
            --accent-color: ${theme.accentColor};
            --success-color: ${theme.successColor};
            --error-color: ${theme.errorColor};
            --light-color: ${theme.lightColor};
            --base-100: ${theme.backgroundColor};
            --loading-color: ${theme.loadingColor};
          }`}
        </style>
      </head>
      <body
        className={cn(
          geistSans.variable,
          geistMono.variable,
          "antialiased",
          "bg-base-100"
        )}
      >
      <main className="bg-[#EBF0F4] pb-10 px-3 lg:px-0">
      {children}
     </main>
      </body>
    </html>
  );
}

 ```

 
