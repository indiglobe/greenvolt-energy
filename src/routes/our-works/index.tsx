import Main from "@/components/main/main";
import { OurWorks } from "@/components/main/our-works/our-works";
import { WEB_APP_HOST } from "@/data/const";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/our-works/")({
  component: RouteComponent,

  head: () => {
    const title =
      "Our Works | Green Volt Energy — Solar Projects & Installations";
    const description =
      "Explore Green Volt Energy’s completed solar projects and installations. Discover how we deliver reliable and sustainable solar energy solutions for homes, businesses and industries.";

    const url = `${WEB_APP_HOST}/our-works/`;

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
      <OurWorks />
    </Main>
  );
}
