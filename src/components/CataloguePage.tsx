import TopNavbar from "./TopNavbar";
import CatalogueBreadcrumb from "./CatalogueBreadcrumb";
import CatalogueTitleRow from "./CatalogueTitleRow";
import CatalogueToolbar from "./CatalogueToolbar";
import ServiceList from "./ServiceList";
import { useEServicesCatalogue } from "../hooks/useEServicesCatalogue";

const CataloguePage = () => {
  const {
    visibleServices,
    searchTerm,
    setSearchTerm,
    sortOption,
    setSortOption,
    showFavoritesOnly,
    setShowFavoritesOnly,
    toggleFavorite,
  } = useEServicesCatalogue();

  return (
    <div className="flex h-screen flex-col bg-[#f5f6f8]">
      <TopNavbar />

      <main className="relative z-10 mx-auto -mt-50 flex md:min-h-0 min-w-full flex-1 flex-col px-4 pb-6 md:px-8">
        <div className="flex min-h-0 flex-1 flex-col rounded-xl bg-white p-6 shadow-lg">
          <CatalogueBreadcrumb />

          <div className="mt-8 flex flex-shrink-0 flex-col gap-5">
            <CatalogueTitleRow
              totalCount={visibleServices.length}
              showFavoritesOnly={showFavoritesOnly}
              onToggleFavoritesOnly={() =>
                setShowFavoritesOnly((prev) => !prev)
              }
            />
            <CatalogueToolbar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              sortOption={sortOption}
              onSortChange={setSortOption}
            />
          </div>

          <div className="mt-8 min-h-0 flex-1 overflow-y-auto">
            <ServiceList
              services={visibleServices}
              onToggleFavorite={toggleFavorite}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default CataloguePage;
