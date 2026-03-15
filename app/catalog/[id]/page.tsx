import CarDetails from "@/componenets/CarDetails/CarDetails";
import { getCarById } from "@/lib/services";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CarDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const car = await getCarById(id);

  return <CarDetails car={car} />;
}