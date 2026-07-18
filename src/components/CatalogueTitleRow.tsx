import { StarOutlined, StarFilled, TeamOutlined, ProfileFilled } from "@ant-design/icons";

interface Props {
  totalCount: number;
  showFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
}

export default function CatalogueTitleRow({
  totalCount,
  showFavoritesOnly,
  onToggleFavoritesOnly,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2">
        <h1 className=" text-gray-800 text-lg">Catalogue</h1>
        <span
          
          className="border border-1 border-blue-400   px-2 py-0.5"
          style={{
            backgroundColor: "#eef2ff",
            color: "#3b5bdb",
            fontWeight: 400,
            borderRadius:4,
            
          }}
        >{totalCount}</span>
      </div>

      <button
        type="button"
        onClick={onToggleFavoritesOnly}
        className={`flex items-center ms-1 gap-2 rounded-full border px-4 py-1.5   transition-colors ${
          showFavoritesOnly
            ? "border-green-800 bg-green-50 text-green-800"
            : "border-green-800 text-green-800 hover:bg-green-50"
        }`}
      >
         <StarFilled /> 
        Mes favoris
      </button>

      <button
        type="button"
        className="flex items-center ms-2 gap-2 rounded-full border border-green-800 px-4 py-1.5  text-green-800 transition-colors hover:bg-green-50"
      >
        <TeamOutlined />
        Où je participe
      </button>
    </div>
  );
}
