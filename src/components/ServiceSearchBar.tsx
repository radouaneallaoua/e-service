import { Input } from "antd";
import { CloseOutlined, SearchOutlined } from "@ant-design/icons";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const ServiceSearchBar = ({ value, onChange }: Props) => {
  return (
    <Input
      placeholder="Rechercher"
      suffix={
        <div>
          <CloseOutlined
            className="me-4"
            style={{ color: "gray" }}
            onClick={() => onChange("")}
          />
          <SearchOutlined style={{ color: "gray" }} />
        </div>
      }
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="flex-1 search-bar-input"
      style={{ borderRadius: 4, padding: 10 }}
      size="large"
    />
  );
};

export default ServiceSearchBar;
