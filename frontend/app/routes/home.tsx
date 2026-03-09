import type { Route } from "./+types/home";
import { HomeFeature } from "../../features/home/HomeFeature";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Lumath" },
    { name: "description", content: "Welcome to Lumath!" },
  ];
}

export default function Home() {
  return <HomeFeature />;
}
