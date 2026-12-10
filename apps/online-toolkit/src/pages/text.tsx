import { ArrowDownAZ, ArrowUpAZ, Copy, Eraser, ListFilter, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui';
import { copyText } from '../lib/tools';

const SAMPLE = `第一行：这是一段示例文本
第二行：可以试试去重与排序
第二行：可以试试去重与排序

第四行：包含一些 空格 与标点。`;

export function TextPage() {
  const [text, setText] = useState(SAMPLE);
  const [message, setMessage] = useState('');

  const lines = text.split('\n');
  const nonEmptyLines = lines.filter((line) => line.trim().length > 0);
  const stats = [
    { label: '字符数', value: text.length },
    { label: '不含空格', value: text.replace(/\s/g, '').length },
    { label: '总行数', value: lines.length },
    { label: '非空行', value: nonEmptyLines.length },
  ];

  const apply = (transform: (current: string) => string) => {
    setText((current) => transform(current));
    setMessage('');
  };

  const handleCopy = async () => {
    const ok = await copyText(text);
    setMessage(ok ? '已复制到剪贴板。' : '复制失败，请手动选择文本。');
  };

  return (
    <div>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-ink">文本处理</h1>
        <p className="text-sm text-subtle">统计字符与行数，批量完成大小写、去重与排序。</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-4">
            <p className="text-xs text-faint">{stat.label}</p>
            <p className="mt-1 text-xl font-semibold text-ink">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={() => apply((value) => value.toUpperCase())}>转大写</Button>
        <Button onClick={() => apply((value) => value.toLowerCase())}>转小写</Button>
        <Button
          onClick={() =>
            apply((value) =>
              value
                .split('\n')
                .filter((line) => line.trim())
                .join('\n'),
            )
          }
        >
          <Trash2 className="h-4 w-4" />
          去空行
        </Button>
        <Button onClick={() => apply((value) => Array.from(new Set(value.split('\n'))).join('\n'))}>
          <ListFilter className="h-4 w-4" />
          去重行
        </Button>
        <Button
          onClick={() =>
            apply((value) =>
              [...value.split('\n')].sort((a, b) => a.localeCompare(b, 'zh-CN')).join('\n'),
            )
          }
        >
          <ArrowUpAZ className="h-4 w-4" />
          升序
        </Button>
        <Button onClick={() => apply((value) => [...value.split('\n')].reverse().join('\n'))}>
          <ArrowDownAZ className="h-4 w-4" />
          反转顺序
        </Button>
        <Button onClick={handleCopy}>
          <Copy className="h-4 w-4" />
          复制
        </Button>
        <Button onClick={() => apply(() => '')}>
          <Eraser className="h-4 w-4" />
          清空
        </Button>
      </div>

      {message && (
        <p className="mt-4 rounded-md bg-success/10 px-4 py-3 text-sm text-success" role="status">
          {message}
        </p>
      )}

      <div className="card mt-4 p-4">
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium text-ink" htmlFor="text-input">
            文本内容
          </label>
          <span className="text-xs text-faint">实时统计</span>
        </div>
        <textarea
          id="text-input"
          className="field h-96 w-full"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setMessage('');
          }}
          spellCheck={false}
          placeholder="在此输入或粘贴文本…"
        />
      </div>
    </div>
  );
}
