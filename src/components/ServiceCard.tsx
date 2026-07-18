import {
  StarFilled,
  StarOutlined,
  ClockCircleOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";
import { Tooltip } from "antd";
import type { EService } from "../types/eService";

interface Props {
  service: EService;
  onToggleFavorite: (id: string) => void;
}

export default function ServiceCard({ service, onToggleFavorite }: Props) {
  return (
    <div className={`group relative bg-white  ${"flex flex-col"}`}>
      <button
        type="button"
        onClick={() => onToggleFavorite(service.id)}
      
        className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-lg text-gray-400 shadow-sm transition-colors hover:text-yellow-500"
      >
        {service.isFavorite ? (
          <StarFilled  style={{ color: "#f59e0b" }} />
        ) : (
          <StarOutlined />
        )}
      </button>

      <div
        className={
          "flex h-44 items-center justify-center overflow-hidden rounded-t-xl bg-gray-50 rounded-xl border border-gray-200"
        }
      >
        <img
          src={service.logoUrl}
          alt={`Logo ${service.name}`}
          className={" object-contain"}
        />
      </div>

      <div className={"pt-2"}>
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-800">{service.name}</span>
          <Tooltip
            title={`Ajouté le ${new Date(service.dateAdded).toLocaleDateString("fr-FR")}`}
          >
            <ClockCircleOutlined
              className="text-xs"
              style={{ color: "#67cc5e" }}
            />
          </Tooltip>
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
          <span>Propriété de {service.owner}</span>

          <CheckCircleFilled style={{ color: "#67cc5e" }} />
        </div>
      </div>
    </div>
  );
}
