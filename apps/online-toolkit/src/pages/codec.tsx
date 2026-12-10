import { Copy, Eraser, LockKeyhole, UnlockKeyhole } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui';
import { copyText, decodeBase64, encodeBase64 } from '../lib/tools';
import { cn } from '../lib/utils';

type Mode = 'base64' | 'url';

const modes: { key: Mode; label: string; hint: string }[] = [
  { key: 'base64', label: 'Base64', hint: '支持中文等多字节字符' },
  { key: 'url', label: 'URL', hint: '使用 encodeURIComponent 规则' },
];

export function CodecPage() {
  const [mode, setMode] = useState<Mode>('base64');
  const [input, setInput] = useState('星澜科技');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const reset = () => {
    setError('');
    setMessage('');
  };

  const handleEncode = () => {
    reset();
    setOutput(mode === 'base64' ? encodeBase64(input) : encodeURIComponent(input));
  };

  const handleDecode = () => {
    reset();
    try {
      setOutput(mode === 'base64' ? decodeBase64(input) : decodeURIComponent(input));
    } catch {
      setOutput('');
      setError(
        mode === 'base64' ? 'Base64 内容无效，请检查输入。' : 'URL 编码内容无效，请检查输入。',
      );
    }
  };

  const handleCopy = async () => {
    const ok = await copyText(output);
    setMessage(ok ? '已复制到剪贴板。' : '复制失败，请手动选择文本。');
  };

  return (
    <div>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-ink">编解码</h1>
        <p className="text-sm text-subtle">Base64 与 URL 编解码，全部在浏览器本地完成。</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {modes.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => {
              setMode(item.key);
              setOutput('');
              reset();
            }}
            className={cn(
              'rounded-md border px-3.5 py-1.5 text-sm transition-colors',
              mode === item.key
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-line bg-surface text-subtle hover:bg-muted',
            )}
            aria-pressed={mode === item.key}
          >
            {item.label}
          </button>
        ))}
        <span className="text-xs text-faint">{modes.find((item) => item.key === mode)?.hint}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="primary" onClick={handleEncode}>
          <LockKeyhole className="h-4 w-4" />
          编码
        </Button>
        <Button onClick={handleDecode}>
          <UnlockKeyhole className="h-4 w-4" />
          解码
        </Button>
        <Button
          onClick={() => {
            setInput('');
            setOutput('');
            reset();
          }}
        >
          <Eraser className="h-4 w-4" />
          清空
        </Button>
      </div>

      {error && (
        <p className="mt-4 rounded-md bg-danger/10 px-4 py-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      {message && !error && (
        <p className="mt-4 rounded-md bg-success/10 px-4 py-3 text-sm text-success" role="status">
          {message}
        </p>
      )}

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="card p-4">
          <label className="mb-2 block text-sm font-medium text-ink" htmlFor="codec-input">
            输入
          </label>
          <textarea
            id="codec-input"
            className="field h-64 w-full"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            spellCheck={false}
            placeholder="输入需要编码或解码的内容…"
          />
        </div>

        <div className="card p-4">
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-medium text-ink" htmlFor="codec-output">
              结果
            </label>
            <Button
              variant="ghost"
              className="h-8 px-2 text-xs"
              disabled={!output}
              onClick={handleCopy}
            >
              <Copy className="h-3.5 w-3.5" />
              复制
            </Button>
          </div>
          <textarea
            id="codec-output"
            className="field h-64 w-full"
            value={output}
            readOnly
            spellCheck={false}
            placeholder="结果会显示在这里…"
          />
        </div>
      </div>
    </div>
  );
}
