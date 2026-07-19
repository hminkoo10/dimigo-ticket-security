import InventoryClient from "./InventoryClient";

export const dynamic = "force-static";
export const revalidate = false;

export default function InventoryPage() {
  return <InventoryClient />;
}
