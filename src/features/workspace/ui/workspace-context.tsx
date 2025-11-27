import { useMemo, useState, useSyncExternalStore } from "react";
import type { SortOption, ViewMode } from "@/features/workspace/shared/types";
import { WorkspaceContext, WorkspaceDisplayContext } from "@/features/workspace/shared/context";
import { useParams } from "react-router";
import { searchStore } from "../shared/store";

const boards = [
    {
        id: 'board-1',
        title: 'Project Alpha',
        description: 'Main project board',
        workspaceId: 'workspace-1',
        createdAt: new Date(),
        members: ['user-1', 'user-2'],
        listIds: ['list-1', 'list-2', 'list-3']
    },
    {
        id: 'board-2',
        title: 'Marketing Campaign',
        description: 'Q4 Marketing initiatives',
        workspaceId: 'workspace-1',
        createdAt: new Date(),
        members: ['user-2', 'user-3'],
        listIds: ['list-4']
    },
    {
        id: 'board-3',
        title: 'Personal Todo',
        description: 'Personal tasks and goals',
        workspaceId: 'workspace-2',
        createdAt: new Date(),
        members: ['user-1'],
        listIds: ['list-5']
    }
]

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
    console.log("%cWorkspaceContextProvider rendered", "color: green");

    const searchQuery = useSyncExternalStore(searchStore.subscribe, searchStore.getSnapshot);

    const [sortBy, setSortBy] = useState<SortOption>("recent");
    const [viewMode, setViewMode] = useState<ViewMode>("grid");

    const { workspaceId } = useParams<{ workspaceId: string }>();
    
    // Filter and sort boards
    const filteredAndSortedBoards = useMemo(() => {
        const workspaceBoards = boards.filter(
            (board) => board.workspaceId === workspaceId
        );
        const filtered = workspaceBoards.filter(
            (board) =>
                board.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                board.description
                    ?.toLowerCase()
                    .includes(searchQuery.toLowerCase())
        );

        switch (sortBy) {
            case "az":
                return filtered.sort((a, b) => a.title.localeCompare(b.title));
            case "za":
                return filtered.sort((a, b) => b.title.localeCompare(a.title));
            case "recent":
                return filtered.sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                );
            case "oldest":
                return filtered.sort(
                    (a, b) =>
                        new Date(a.createdAt).getTime() -
                        new Date(b.createdAt).getTime()
                );
            default:
                return filtered;
        }
    }, [workspaceId, searchQuery, sortBy]);

    const state = useMemo(() => ({
        sortBy,
        viewMode,
        boards: filteredAndSortedBoards,
    }), [sortBy, viewMode, filteredAndSortedBoards]);

    const dispatch = useMemo(() => ({
        setSortBy,
        setViewMode,
    }), []);


    return (
        <WorkspaceContext value={state}>
            <WorkspaceDisplayContext value={dispatch}>
                {children}
            </WorkspaceDisplayContext>
        </WorkspaceContext>
    );
}
