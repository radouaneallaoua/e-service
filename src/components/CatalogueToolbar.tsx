import ServiceSearchBar from "./ServiceSearchBar";
import SortDropdown from "./SortDropdown";
import ViewControls from "./ViewControls";
import type { SortOption } from "../hooks/useEServicesCatalogue";

interface Props {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortOption: SortOption;
  onSortChange: (value: SortOption) => void;
}

const CatalogueToolbar = ({
  searchTerm,
  onSearchChange,
  sortOption,
  onSortChange,
}: Props) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-4 mt-4">
      <div className="flex-1 min-w-[200px]">
        <ServiceSearchBar value={searchTerm} onChange={onSearchChange} />
      </div>
      <div className="flex flex-wrap items-center ">
        <SortDropdown value={sortOption} onChange={onSortChange} />
        <ViewControls viewMode={"grid"} onChangeViewMode={() => {}} />
      </div>
    </div>
  );
};

export default CatalogueToolbar;
