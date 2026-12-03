import { AboutUs } from "@/components/main/about-us/about-us";
import Main from "@/components/main/main";
import { WEB_APP_HOST } from "@/data/const";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about-us/")({
  component: RouteComponent,

  head: () => {
    const title = "About Us | Green Volt Energy — Our Mission & Vision";
    const description =
      "Learn about Green Volt Energy, our mission, vision and commitment to providing reliable solar energy solutions for homes, businesses and industries.";

    const url = `${WEB_APP_HOST}/about-us/`;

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
      <AboutUs />
    </Main>
  );
}
