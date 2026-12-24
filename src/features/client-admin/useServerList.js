/**
 * Loads one page of a server-paged list and reloads when filters change.
 *
 * WHY: clients have 1,000+ vessels and hundreds of users, so the server pages
 * and filters; the browser never downloads the whole table. Every admin list
 * uses this hook so loading, errors and "back to page 1 when a filter changes"
 * behave the same everywhere.
 *
 * Usage:
 *   const list = useServerList(listUsers, { search, status });
 *   list.rows, list.total, list.page, list.setPage, list.pageSize, list.setPageSize,
 *   list.loading, list.error, list.reload()
 */
import { useCallback, useEffect, useState } from 'react';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';

export default function useServerList(fetchPage, filters = {}, initialPageSize = 25) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [state, setState] = useState({ rows: [], total: 0, extra: null, loading: true, error: '' });
  const [version, setVersion] = useState(0);
  const filterKey = JSON.stringify(filters);

  // A new filter starts again from page 1.
  useEffect(() => {
    setPage(1);
  }, [filterKey]);

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: '' }));
    const params = { ...JSON.parse(filterKey), page, pageSize };
    Object.keys(params).forEach((k) => (params[k] === '' || params[k] === undefined) && delete params[k]);
    fetchPage(params)
      .then((res) => {
        if (cancelled) return;
        const { items = [], total = 0, ...extra } = res || {};
        setState({ rows: items, total, extra, loading: false, error: '' });
      })
      .catch((e) => {
        if (!cancelled) setState({ rows: [], total: 0, extra: null, loading: false, error: v2ErrorMessage(e, 'Could not load the list') });
      });
    return () => {
      cancelled = true;
    };
  }, [fetchPage, filterKey, page, pageSize, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const changePageSize = useCallback((size) => {
    setPageSize(Number(size));
    setPage(1);
  }, []);

  return { ...state, page, setPage, pageSize, setPageSize: changePageSize, reload };
}
