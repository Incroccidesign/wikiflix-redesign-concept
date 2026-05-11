import { Catalogue } from "@/components/Catalogue";
import { getFilms } from "@/lib/films";

export default async function Home() {
  const films = await getFilms();

  return <Catalogue films={films} />;
}
