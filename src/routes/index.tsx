import { Home } from "@/components/main/home/home";
import Main from "@/components/main/main";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: RouteComponent,

  head: () => {
    const title = "Ubique — Doctors, Orders & Field Force, One Platform";
    const description =
      "Ubique is an all-in-one platform that connects doctors, streamlines orders, and empowers field forces to manage healthcare operations efficiently from one place.";

    const url = `/`;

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
    <Main>
      <Home />
    </Main>
  );
}
