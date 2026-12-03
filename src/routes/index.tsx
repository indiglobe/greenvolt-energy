import { Home } from "@/components/main/home/home";
import Main from "@/components/main/main";
import { WEB_APP_HOST } from "@/data/const";
import { cn } from "@/lib/utils/cn";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,

  head: () => {
    const title = "Green Volt Energy — Solar Solutions for a Brighter Future";
    const description =
      "Green Volt Energy provides reliable solar panel installations for homes, businesses and industries, powering a cleaner, greener future.";

    const url = `${WEB_APP_HOST}`;

    return {
      meta: [
        { title: title },
        {
          name: "description",
          content: description,
        },
        {
          name: "og:title",
          content: title,
        },
        {
          name: "og:description",
          content: description,
        },
        {
          name: "og:url",
          content: url,
        },
        {
          name: "twitter:title",
          content: title,
        },
        {
          name: "twitter:description",
          content: description,
        },
        {
          name: "twitter:url",
          content: url,
        },
      ],
    };
  },
});

function RouteComponent() {
  return (
    <Main className={cn(``)}>
      <Home />
    </Main>
  );
}
