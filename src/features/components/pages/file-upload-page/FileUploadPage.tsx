import { useState } from 'react';
import { Card, FileUpload, Switch, type UploadFileItem } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function FileUploadDemo() {
  const [singleBarFiles, setSingleBarFiles] = useState<UploadFileItem[]>([]);
  const [multiBarFiles, setMultiBarFiles] = useState<UploadFileItem[]>([]);
  const [showFileList, setShowFileList] = useState(true);
  const [dropFiles, setDropFiles] = useState<UploadFileItem[]>([]);
  const [avatarFiles, setAvatarFiles] = useState<UploadFileItem[]>([]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Horizontal Single File
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Tải một tệp duy nhất (multiple=&#123;false&#125;) với title, subtitle và buttonText tùy biến.
          </p>
        </div>

        <FileUpload
          variant="horizontal"
          multiple={false}
          value={singleBarFiles}
          onChange={setSingleBarFiles}
          accept=".pdf,.json,.csv"
          maxSizeMB={5}
          title="Tệp cấu hình ABI / Tài liệu"
          subtitle="Chỉ chấp nhận 1 tệp (.pdf, .json, .csv) tối đa 5MB."
          buttonText="Chọn tệp"
        />
      </Card>

      <Card className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Horizontal Multi File
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Chọn nhiều tệp (maxFiles=&#123;5&#125;, maxSizeMB=&#123;5&#125;) và bật/tắt showFileList.
            </p>
          </div>
          <Switch
            type="inline"
            checked={showFileList}
            onChange={setShowFileList}
            label="showFileList"
          />
        </div>

        <FileUpload
          variant="horizontal"
          multiple
          showFileList={showFileList}
          value={multiBarFiles}
          onChange={setMultiBarFiles}
          accept="image/*,.json,.pdf"
          maxFiles={5}
          maxSizeMB={5}
        />
      </Card>

      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Image Dropzone
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Kéo thả nhiều hình ảnh (accept=&quot;image/*&quot;) kèm xem trước lightbox và xóa nhanh.
          </p>
        </div>

        <FileUpload
          variant="dropzone"
          multiple
          value={dropFiles}
          onChange={setDropFiles}
          accept="image/*"
          maxFiles={4}
          maxSizeMB={5}
        />
      </Card>

      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Avatar Upload &amp; Disabled
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Biến thể tròn tải ảnh đại diện (variant=&quot;avatar&quot;) và trạng thái vô hiệu hóa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-8">
          <div className="space-y-2">
            <span className="form-label">Active</span>
            <FileUpload
              variant="avatar"
              multiple={false}
              accept="image/*"
              value={avatarFiles}
              onChange={setAvatarFiles}
              maxSizeMB={2}
            />
          </div>
          <div className="space-y-2">
            <span className="form-label">Disabled</span>
            <FileUpload
              variant="avatar"
              multiple={false}
              disabled
              accept="image/*"
              value={[]}
              onChange={() => {}}
            />
          </div>
        </div>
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
  const [avatar, setAvatar] = useState<UploadFileItem[]>([]);

  return (
    <div className="space-y-4">
      <FileUpload
        variant="dropzone"
        value={files}
        onChange={setFiles}
        accept="image/*"
        maxFiles={4}
        maxSizeMB={5}
      />
      <FileUpload
        variant="avatar"
        multiple={false}
        value={avatar}
        onChange={setAvatar}
        accept="image/*"
        maxSizeMB={2}
      />
    </div>
  );
}`,
};
