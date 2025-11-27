import { createContext } from "react";
import type { SortOption, ViewMode } from "./types";
import type { Board } from "@/shared/lib/types";

export type WorkspaceContextType = {
    sortBy: SortOption;
    viewMode: ViewMode;
    boards: Board[]
};

export type WorkspaceDisplayContextType = {
    setSortBy: (option: SortOption) => void;
    setViewMode: (mode: ViewMode) => void;
};

export const WorkspaceContext = createContext<WorkspaceContextType>({
    sortBy: 'az',
    viewMode: 'grid',
    boards: [],
})

export const WorkspaceDisplayContext = createContext<WorkspaceDisplayContextType>({
    setSortBy: () => {},
    setViewMode: () => {},
})