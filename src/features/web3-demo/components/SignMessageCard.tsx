import { useState, type FormEvent } from 'react';
import { PenLine } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { useExecuteContractTx } from '@/core/hooks/useExecuteContractTx';
import { Alert, Button, Card, CopyToClipboard, Input } from '@/shared/components';

export function SignMessageCard() {
  const { t } = useI18n();
  const { executeSign, isPending } = useExecuteContractTx();
  const [message, setMessage] = useState(t('web3_demo.sign_default_message'));
  const [signature, setSignature] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!message.trim()) {
      setError(t('web3_demo.sign_empty_error'));
      return;
    }

    try {
      const result = await executeSign(message.trim());
      if (result) {
        setSignature(result);
      }
    } catch {

    }
  }

  return (
    <Card className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/15">
          <PenLine className="h-5 w-5" strokeWidth={2} />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            {t('web3_demo.sign_title')}
          </h3>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('web3_demo.sign_subtitle')}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          multiline
          rows={3}
          label={t('web3_demo.sign_input_label')}
          placeholder={t('web3_demo.sign_placeholder')}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        {error && (
          <Alert type="error" variant="accent" size="sm">
            {error}
          </Alert>
        )}

        <Button type="submit" variant="primary" loading={isPending} className="w-full">
          <PenLine className="h-4 w-4" strokeWidth={2} />
          {isPending ? t('web3_demo.signing_btn') : t('web3_demo.sign_btn')}
        </Button>
      </form>

      {signature && (
        <div className="space-y-2 rounded-xl border border-primary/20 bg-primary/[0.06] p-3.5">
          <span className="text-xs font-extrabold text-primary">
            {t('web3_demo.signature_result')}
          </span>
          <div className="flex items-start gap-2 rounded-xl border border-slate-200/60 bg-white/80 p-2.5 dark:border-slate-800/60 dark:bg-slate-950/40">
            <span className="min-w-0 flex-1 break-all font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-200">
              {signature}
            </span>
            <CopyToClipboard text={signature} size="sm" className="shrink-0" />
          </div>
        </div>
      )}
    </Card>
  );
}
