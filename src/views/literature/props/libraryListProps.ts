export type LibraryListProps = {
    docdb_id: string | undefined;
    searchParams?: any;
    getLibraryList?: (params: any) => void;
    isShowFavorite?: boolean;
    isShowCheckboxes?: boolean;
    searchOptions?: any,
    isShowHoverClass?: boolean;
    loading?: boolean
}

