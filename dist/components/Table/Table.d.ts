import { TableProps } from '../../types';

export declare function Table<T extends Record<string, unknown>>({ columns, data, keyExtractor, loading, emptyMessage, className, ...rest }: TableProps<T>): import("react/jsx-runtime").JSX.Element;
