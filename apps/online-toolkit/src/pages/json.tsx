import { Check, Copy, Download, Eraser, Minimize2, ShieldCheck, Wand2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui';
import { copyText, downloadText } from '../lib/tools';

const SAMPLE = `{
  "name": "星澜科技",
  "version": 3,
  "features": ["数据中台", "智能客服", "云原生运维"],
  "active": true,
  "owner": { "team": "平台组", "contact": "platform@example.com" }
}`;

export function JsonPage() {
  const [input, setInput] = useState(SAMPLE);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const run = (transform: (value: unknown) => string) => {
    setMessage('');
    try {
      const parsed: unknown = JSON.parse(input);
      setOutput(transform(parsed));
      setError('');
    } catch (cause) {
      setOutput('');
      setError(
        cause instanceof Error ? `解析失败：${cause.message}` : '解析失败：输入不是合法 JSON',
      );
    }
  };

  const validate = () => {
    setMessage('');
    try {
      JSON.parse(input);
      setError('');
      setMessage('格式正确，可以安全解析。');
    } catch (cause) {
      setOutput('');
      setError(
        cause instanceof Error ? `解析失败：${cause.message}` : '解析失败：输入不是合法 JSON',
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
        <h1 className="text-2xl font-semibold text-ink">JSON 工具</h1>
        <p className="text-sm text-subtle">格式化、压缩与校验 JSON，所有处理均在本地完成。</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Button variant="primary" onClick={() => run((value) => JSON.stringify(value, null, 2))}>
          <Wand2 className="h-4 w-4" />
          格式化
        </Button>
        <Button onClick={() => run((value) => JSON.stringify(value))}>
          <Minimize2 className="h-4 w-4" />
          压缩
        </Button>
        <Button onClick={validate}>
          <ShieldCheck className="h-4 w-4" />
          校验
        </Button>
        <Button
          onClick={() => {
            setInput('');
            setOutput('');
            setError('');
            setMessage('');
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
        <p
          className="mt-4 flex items-center gap-2 rounded-md bg-success/10 px-4 py-3 text-sm text-success"
          role="status"
        >
          <Check className="h-4 w-4" />
          {message}
        </p>
      )}

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="card p-4">
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-medium text-ink" htmlFor="json-input">
              输入
            </label>
            <span className="text-xs text-faint">{input.length} 字符</span>
          </div>
          <textarea
            id="json-input"
            className="field h-80 w-full"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            spellCheck={false}
            placeholder="在此粘贴 JSON…"
          />
        </div>

        <div className="card p-4">
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-medium text-ink" htmlFor="json-output">
              结果
            </label>
            <div className="flex gap-1.5">
              <Button
                variant="ghost"
                className="h-8 px-2 text-xs"
                disabled={!output}
                onClick={handleCopy}
              >
                <Copy className="h-3.5 w-3.5" />
                复制
              </Button>
              <Button
                variant="ghost"
                className="h-8 px-2 text-xs"
                disabled={!output}
                onClick={() => downloadText('data.json', output, 'application/json')}
              >
                <Download className="h-3.5 w-3.5" />
                下载
              </Button>
            </div>
          </div>
          <textarea
            id="json-output"
            className="field h-80 w-full"
            value={output}
            readOnly
            spellCheck={false}
            placeholder="格式化结果会显示在这里…"
          />
        </div>
      </div>
    </div>
  );
}
