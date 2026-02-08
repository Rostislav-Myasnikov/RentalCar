import { getCarById } from "@/lib/Api/api";
import CarByIdPage from "./CarByIdPage.client";

type Prop = {
  params: Promise<{ id: string }>;
};

export default async function PageServer({ params }: Prop) {
  const { id } = await params;
  const car = await getCarById(id);

  return (
    <>
      <CarByIdPage car={car} />
    </>
  );
}
