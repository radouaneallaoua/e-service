import { useMemo, useState, useCallback } from "react";
import data from "../data/eservices.json";
import type { EService } from "../types/eService";

export type SortOption = "name-asc" | "name-desc" | "date-recent" | "date-oldest";

export function useEServicesCatalogue() {
  const [services, setServices] = useState<EService[]>(data as EService[]);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("date-recent");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const toggleFavorite = useCallback((id: string) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === id ? { ...service, isFavorite: !service.isFavorite } : service
      )
    );
  }, []);

  const visibleServices = useMemo(() => {
    let result = services;

    if (showFavoritesOnly) {
      result = result.filter((service) => service.isFavorite);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase();
      result = result.filter((service) => service.name.toLowerCase().includes(term));
    }

    const sorted = [...result].sort((a, b) => {
      switch (sortOption) {
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "date-oldest":
          return new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
        case "date-recent":
        default:
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      }
    });

    return sorted;
  }, [services, searchTerm, sortOption, showFavoritesOnly]);

  return {
    visibleServices,
    searchTerm,
    setSearchTerm,
    sortOption,
    setSortOption,
    showFavoritesOnly,
    setShowFavoritesOnly,
    toggleFavorite,
  };
}