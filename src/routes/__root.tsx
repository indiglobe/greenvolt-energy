import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { DevTool } from "@/integrations/tanstack/devtools";
import appCss from "@/styles.css?url";
import type { QueryClient } from "@tanstack/react-query";
import Header from "@/components/header/header";
import { Footer } from "@/components/footer/footer";
import { NotFound } from "@/components/main/not-found";
import { ThemeProvider } from "@/integrations/theme/theme-provider";

interface MyRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Green Volt Energy — Solar Solutions for a Brighter Future",
      },
      {
        name: "og:image",
        content: "/SEO-card.png",
      },
      {
        name: "twitter:image",
        content: "/SEO-card.png",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/favicon.ico",
      },
    ],
  }),

  shellComponent: RootDocument,

  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
        <DevTool />
        <Scripts />
      </body>
    </html>
  );
}
