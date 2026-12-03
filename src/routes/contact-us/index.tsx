import { ContactUs } from "@/components/main/contact-us/contact-us";
import Main from "@/components/main/main";
import { WEB_APP_HOST } from "@/data/const";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact-us/")({
  component: RouteComponent,

  head: () => {
    const title = "Contact Us | Green Volt Energy — Get in Touch";
    const description =
      "Get in touch with Green Volt Energy for reliable solar panel installation and renewable energy solutions for homes, businesses and industries. Contact our team today.";

    const url = `${WEB_APP_HOST}/contact-us/`;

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
      <ContactUs />
    </Main>
  );
}
