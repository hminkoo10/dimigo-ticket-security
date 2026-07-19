import DeckClient from "./DeckClient";

export const dynamic = "force-static";
export const revalidate = false;

export default function HomePage() {
  return <DeckClient />;
}
