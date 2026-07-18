import { Select } from "antd";
import type { SortOption } from "../hooks/useEServicesCatalogue";
import { DownOutlined } from "@ant-design/icons";

interface Props {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: "date-recent", label: "Récent" },
  { value: "date-oldest", label: "Plus ancien" },
  { value: "name-asc", label: "Nom (A → Z)" },
  { value: "name-desc", label: "Nom (Z → A)" },
];

export default function SortDropdown({ value, onChange }: Props) {
  return (
    <div className="flex items-center ">
      <span className="text-gray-500 whitespace-nowrap">Trier par :</span>
      <Select
        value={value}
        onChange={onChange}
        options={OPTIONS}
        variant="borderless"
        suffixIcon={<DownOutlined style={{ color: "#363636" }} />}
        popupMatchSelectWidth={false}
        className="min-w-[60px]"
        labelRender={(props) => (
          <span style={{ color: "#363636", fontWeight: 400 }}>
            {props.label}
          </span>
        )}
      />
    </div>
  );
}
