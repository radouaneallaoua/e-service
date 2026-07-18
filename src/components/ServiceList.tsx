import { Empty } from "antd";
import ServiceCard from "./ServiceCard";
import type { EService } from "../types/eService";

interface Props {
  services: EService[];
  onToggleFavorite: (id: string) => void;
}

export const ServiceList = ({ services, onToggleFavorite }: Props) => {
  if (services.length === 0) {
    return (
      <div className="grid place-items-center rounded-xl border border-dashed border-gray-200 bg-white py-20">
        <Empty description="Aucun e-service ne correspond à votre recherche" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 px-6 pb-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default ServiceList;
