import { useState } from 'react';
import { Card, Pagination } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function PaginationDemo() {
  const [page, setPage] = useState(2);
  const [perPage, setPerPage] = useState(10);
  return (
    <div className="space-y-6">
      <Card className="space-y-3">
        <span className="form-label">Default Variant</span>
        <Pagination
          currentPage={page}
          itemsPerPage={perPage}
          totalItems={76}
          onPageChange={setPage}
        />
      </Card>

      <Card className="space-y-3">
        <span className="form-label">Table Footer Variant</span>
        <Pagination
          variant="table"
          currentPage={page}
          itemsPerPage={perPage}
          totalItems={76}
          selectedCount={3}
          onPageChange={setPage}
          onItemsPerPageChange={(next) => {
            setPerPage(next);
            setPage(1);
          }}
        />
      </Card>
    </div>
  );
}

export const paginationDemoEntry: ComponentDemoEntry = {
  fileName: 'PaginationDemo.tsx',
  Demo: PaginationDemo,
  code: `import { useState } from 'react';
import { Pagination } from '@/shared/components';

export function PaginationDemo() {
  const [page, setPage] = useState(1);

  return (
    <Pagination
      currentPage={page}
      itemsPerPage={10}
      totalItems={80}
      onPageChange={setPage}
    />
  );
}`,
};
