import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { Card, FileUpload, type UploadFileItem } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function FileUploadDemo() {
  const [dropFiles, setDropFiles] = useState<UploadFileItem[]>([]);
  const [barFiles, setBarFiles] = useState<UploadFileItem[]>([]);
  return (
    <div className="space-y-6">
      <Card className="space-y-3">
        <h4 className="flex items-center gap-2 text-xs font-black text-slate-400 dark:text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          Dropzone (Tối đa 3 tệp, 5MB/tệp)
        </h4>
        <FileUpload
          value={dropFiles}
          onChange={setDropFiles}
          accept="image/*,.pdf"
          maxFiles={3}
          maxSizeMB={5}
        />
      </Card>

      <Card className="space-y-3">
        <span className="form-label">Horizontal Variant</span>
        <FileUpload
          variant="horizontal"
          value={barFiles}
          onChange={setBarFiles}
          accept="image/*,.json"
          maxFiles={2}
          maxSizeMB={2}
        />
      </Card>
    </div>
  );
}

export const fileUploadDemoEntry: ComponentDemoEntry = {
  fileName: 'FileUploadDemo.tsx',
  Demo: FileUploadDemo,
  code: `import { useState } from 'react';
import { FileUpload, type UploadFileItem } from '@/shared/components';

export function FileUploadDemo() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);

  return (
    <FileUpload
      value={files}
      onChange={setFiles}
      accept="image/*,.pdf"
      maxFiles={3}
      maxSizeMB={5}
    />
  );
}`,
};
