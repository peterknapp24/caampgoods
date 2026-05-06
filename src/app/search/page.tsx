import { Suspense } from "react";
import { SearchClient } from "./search-client";

export const metadata = {
  title: "Search — Caamp Goods",
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SearchClient />
    </Suspense>
  );
}
