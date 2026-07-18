import {
  AppstoreOutlined,
  BarsOutlined,
} from "@ant-design/icons";
import filterIcon from "../assets/filter-icon.png";
export type ViewMode = "grid" | "list";

interface Props {
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
}

export default function ViewControls({ viewMode, onChangeViewMode }: Props) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-black/80 hover:bg-gray-100">
        Filtres
        <img src={filterIcon} className="h-5 w-5" />
      </span>

      <div className="flex overflow-hidden  border-l border-gray-200 px-4">
        <button
          type="button"
          aria-label="Vue grille"
          onClick={() => onChangeViewMode("grid")}
          className={`grid h-8 w-9 place-items-center transition-colors ${
            viewMode === "grid"
              ? "bg-blue-50 text-blue-400 rounded-[6px]"
              : "bg-white text-gray-400 hover:text-gray-600"
          }`}
        >
          <AppstoreOutlined style={{ fontSize: 20 }} />
        </button>
        <button
          type="button"
          aria-label="Vue liste"
          onClick={() => onChangeViewMode("list")}
          className={`grid h-8 w-9 place-items-center ms-2  transition-colors ${
            viewMode === "list"
              ? "bg-blue-50 text-blue-500"
              : "bg-white text-gray-400 hover:text-gray-600"
          }`}
        >
          <BarsOutlined />
        </button>
      </div>
    </div>
  );
}
