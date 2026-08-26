export const siteConfig = {
  name: "Dog API Playground",
  description:
    "A modular API playground for the Dog API, themed with Matsu and animated with Motion.",
  apiBaseUrl: "https://dog.ceo/api",
  defaultEndpoints: [
    { id: "random", label: "Random Image", path: "/breeds/image/random" },
    { id: "list", label: "List Breeds", path: "/breeds/list/all" },
    { id: "by-breed", label: "By Breed", path: "/breed/{breed}/images" },
  ],
};
