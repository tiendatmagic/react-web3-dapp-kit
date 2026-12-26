import { Badge, Card, CopyToClipboard, KeyValueList } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function KeyValueListDemo() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Thông tin giao dịch
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Kết hợp text thuần, CopyToClipboard và Badge ngay trong từng dòng dữ liệu.
          </p>
        </div>
        <KeyValueList
          items={[
            { label: 'Mạng', value: 'BNB Smart Chain (56)' },
            {
              label: 'Tx Hash',
              value: (
                <CopyToClipboard
                  text="0x9f86d081884c7d659a2feaa0c55ad015"
                  label="0x9f86...d015"
                  size="sm"
                />
              ),
            },
            { label: 'Trạng thái', value: <Badge variant="success" size="sm">Confirmed</Badge> },
            { label: 'Phí Gas', value: '0.00042 BNB (~$0.26)' },
          ]}
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Cấu hình RPC Node
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tóm tắt thông số kết nối, độ trễ và trạng thái hoạt động của endpoint.
          </p>
        </div>
        <KeyValueList
          items={[
            { label: 'Endpoint chính', value: 'bsc-dataseed.binance.org' },
            { label: 'Fallback Pool', value: '4 nodes active' },
            { label: 'Độ trễ', value: '48 ms' },
            { label: 'Trạng thái', value: <Badge variant="primary" size="sm" pulse>Healthy</Badge> },
          ]}
        />
      </Card>
    </div>
  );
}

export const keyValueListDemoEntry: ComponentDemoEntry = {
  fileName: 'KeyValueListDemo.tsx',
  Demo: KeyValueListDemo,
  code: `import { Badge, CopyToClipboard, KeyValueList } from '@/shared/components';

export function KeyValueListDemo() {
  return (
    <KeyValueList
      items={[
        { label: 'Mạng', value: 'BNB Smart Chain (56)' },
        { label: 'Tx Hash', value: <CopyToClipboard text="0x9f86...d015" label="0x9f86...d015" size="sm" /> },
        { label: 'Trạng thái', value: <Badge variant="success" size="sm">Confirmed</Badge> },
      ]}
    />
  );
}`,
};
