import { cn } from '../../utils';
import type { TableProps } from '../../types';

export function Table<T extends Record<string, unknown>>({
  columns,
  data,
  keyExtractor,
  loading,
  emptyMessage = 'No data available',
  className,
  ...rest
}: TableProps<T>) {
  const getKey = (row: T, index: number): string =>
    keyExtractor ? keyExtractor(row, index) : `${index}`;

  return (
    <div className={cn('rdk-table-wrapper', className)} {...rest}>
      <table className="rdk-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={{ width: col.width }}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length}>
                <div className="rdk-table__loading">
                  <div className="rdk-btn__spinner" />
                  Loading...
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>
                <div className="rdk-table__empty">{emptyMessage}</div>
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={getKey(row, i)}>
                {columns.map((col) => (
                  <td key={col.key}>
                    {col.render ? col.render(row, i) : (row[col.key] as string)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
