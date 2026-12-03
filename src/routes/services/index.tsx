import Main from "@/components/main/main";
import { Services } from "@/components/main/services/services";
import { WEB_APP_HOST } from "@/data/const";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/services/")({
  component: RouteComponent,

  head: () => {
    const title = "Our Services | Green Volt Energy — Solar Energy Solutions";
    const description =
      "Explore Green Volt Energy services, including solar panel installation and customized renewable energy solutions for residential, commercial and industrial properties.";

    const url = `${WEB_APP_HOST}/services/`;

    return {
      meta: [
        { title },
        {
          name: "description",
          content: description,
        },
        {
          property: "og:title",
          content: title,
        },
        {
          property: "og:description",
          content: description,
        },
        {
          property: "og:url",
          content: url,
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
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
    <Main>
      <Services />
    </Main>
  );
}
