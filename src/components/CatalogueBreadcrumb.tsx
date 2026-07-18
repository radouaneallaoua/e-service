import { HomeOutlined, RightOutlined } from "@ant-design/icons";

export default function CatalogueBreadcrumb() {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-500">
      <HomeOutlined style={{ color: "#2563eb" }} />
      <RightOutlined className="text-[10px]" style={{ color: "#2563eb" }} />
      <span className="font-medium text-lg text-gray-700">Catalogue</span>
    </div>
  );
}
