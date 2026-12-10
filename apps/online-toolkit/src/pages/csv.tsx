import { Download, FileSpreadsheet, Upload } from 'lucide-react';
import Papa from 'papaparse';
import { useState } from 'react';
import { Button } from '../components/ui';
import { downloadText } from '../lib/tools';

type Row = Record<string, string>;

const SAMPLE_ROWS: Row[] = [
  { 城市: '上海', 门店: '静安店', 销售额: '128400', 环比: '+12.4%' },
  { 城市: '北京', 门店: '朝阳店', 销售额: '97300', 环比: '+8.1%' },
  { 城市: '深圳', 门店: '南山店', 销售额: '86450', 环比: '-2.3%' },
  { 城市: '杭州', 门店: '西湖店', 销售额: '62100', 环比: '+5.6%' },
  { 城市: '成都', 门店: '高新店', 销售额: '58900', 环比: '+3.2%' },
];

export function CsvPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const firstRow = rows[0];
  const columns = firstRow ? Object.keys(firstRow) : [];

  const handleFile = (file: File) => {
    setMessage('');
    Papa.parse<Row>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        if (result.errors.length > 0) {
          setError(`解析发现 ${result.errors.length} 个问题：${result.errors[0]?.message ?? ''}`);
        } else {
          setError('');
        }
        setRows(result.data);
        setFileName(file.name);
      },
      error: () => {
        setError('文件读取失败，请确认是否为 CSV 文件。');
      },
    });
  };

  const exportJson = () => {
    downloadText('data.json', JSON.stringify(rows, null, 2), 'application/json');
    setMessage('已导出 JSON 文件。');
  };

  const exportCsv = () => {
    downloadText('data.csv', Papa.unparse(rows), 'text/csv;charset=utf-8');
    setMessage('已导出 CSV 文件。');
  };

  return (
    <div>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-ink">CSV 转换</h1>
        <p className="text-sm text-subtle">导入 CSV 文件，预览数据并转换为 JSON 或重新导出。</p>
      </div>

      <div
        className="mt-6 rounded-lg border-2 border-dashed border-line bg-surface p-8 text-center transition-colors hover:border-brand"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          const file = event.dataTransfer.files[0];
          if (file) handleFile(file);
        }}
      >
        <FileSpreadsheet className="mx-auto h-8 w-8 text-brand" />
        <p className="mt-3 text-sm font-medium text-ink">拖拽 CSV 文件到这里</p>
        <p className="mt-1 text-xs text-faint">或选择本地文件，数据不会上传</p>
        <label className="mt-4 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md bg-brand px-4 text-sm font-medium text-white hover:bg-brand-hover">
          <Upload className="h-4 w-4" />
          选择文件
          <input
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleFile(file);
              event.target.value = '';
            }}
          />
        </label>
      </div>

      {error && (
        <p className="mt-4 rounded-md bg-danger/10 px-4 py-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="mt-4 rounded-md bg-success/10 px-4 py-3 text-sm text-success" role="status">
          {message}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button
          onClick={() => {
            setRows(SAMPLE_ROWS);
            setFileName('示例数据.csv');
            setError('');
            setMessage('已载入示例数据。');
          }}
        >
          <FileSpreadsheet className="h-4 w-4" />
          载入示例
        </Button>
        <Button variant="primary" disabled={rows.length === 0} onClick={exportJson}>
          <Download className="h-4 w-4" />
          导出 JSON
        </Button>
        <Button disabled={rows.length === 0} onClick={exportCsv}>
          <Download className="h-4 w-4" />
          导出 CSV
        </Button>
        <span className="text-xs text-faint">
          {fileName ? `${fileName} · ` : ''}
          {rows.length} 行 · {columns.length} 列
        </span>
      </div>

      {rows.length > 0 && (
        <div className="card mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-muted/50 text-xs text-faint">
                <tr>
                  {columns.map((column) => (
                    <th key={column} className="px-4 py-2.5 font-medium whitespace-nowrap">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.slice(0, 15).map((row, index) => (
                  <tr key={index} className="hover:bg-muted/40">
                    {columns.map((column) => (
                      <td key={column} className="px-4 py-2.5 whitespace-nowrap text-subtle">
                        {row[column]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {rows.length > 15 && (
            <p className="border-t border-line px-4 py-2.5 text-xs text-faint">
              仅预览前 15 行，导出时包含全部 {rows.length} 行。
            </p>
          )}
        </div>
      )}
    </div>
  );
}
