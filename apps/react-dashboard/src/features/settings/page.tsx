import { Moon, RotateCcw, Save, Sun } from 'lucide-react';
import { Button } from '../../components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Select } from '../../components/ui/select';
import { useSettingsStore } from '../../stores/settings';
import { useUiStore } from '../../stores/ui';
import { cn } from '../../lib/utils';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

function Switch({ checked, onChange, label }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-6 w-11 shrink-0 rounded-full transition-colors',
        checked ? 'bg-brand' : 'bg-line',
      )}
    >
      <span
        className={cn(
          'absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform',
          checked ? 'translate-x-5' : 'translate-x-0',
        )}
      />
    </button>
  );
}

export function SettingsPage() {
  const settings = useSettingsStore();
  const notify = useUiStore((state) => state.notify);
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>个人资料</CardTitle>
          <CardDescription>这些信息会展示在工作台与协作记录中</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink" htmlFor="display-name">
              显示名称
            </label>
            <Input
              id="display-name"
              value={settings.displayName}
              onChange={(event) => settings.update({ displayName: event.target.value })}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink" htmlFor="email">
              邮箱
            </label>
            <Input
              id="email"
              type="email"
              value={settings.email}
              onChange={(event) => settings.update({ email: event.target.value })}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink" htmlFor="department">
              部门
            </label>
            <Select
              id="department"
              className="w-full"
              value={settings.department}
              onChange={(event) => settings.update({ department: event.target.value })}
            >
              <option value="平台组">平台组</option>
              <option value="产品部">产品部</option>
              <option value="市场部">市场部</option>
              <option value="运营部">运营部</option>
            </Select>
          </div>
          <Button onClick={() => notify('个人资料已保存（本地模拟）')}>
            <Save className="h-4 w-4" />
            保存修改
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>通知偏好</CardTitle>
            <CardDescription>选择接收哪些系统通知</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="flex items-center justify-between gap-4 border-b border-line py-3">
              <div>
                <p className="text-sm font-medium text-ink">邮件通知</p>
                <p className="mt-0.5 text-xs text-faint">重要告警与审批结果通过邮件发送</p>
              </div>
              <Switch
                label="邮件通知"
                checked={settings.notifyEmail}
                onChange={(checked) => settings.update({ notifyEmail: checked })}
              />
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="text-sm font-medium text-ink">每周摘要</p>
                <p className="mt-0.5 text-xs text-faint">每周一发送上周运营与资源摘要</p>
              </div>
              <Switch
                label="每周摘要"
                checked={settings.notifyWeekly}
                onChange={(checked) => settings.update({ notifyWeekly: checked })}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>界面外观</CardTitle>
            <CardDescription>主题与信息密度设置</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            <div className="flex items-center justify-between gap-4 border-b border-line py-3">
              <div>
                <p className="text-sm font-medium text-ink">主题</p>
                <p className="mt-0.5 text-xs text-faint">
                  当前为{theme === 'dark' ? '深色' : '浅色'}模式
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={toggleTheme}>
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                切换主题
              </Button>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="text-sm font-medium text-ink">紧凑模式</p>
                <p className="mt-0.5 text-xs text-faint">减小表格与卡片的间距</p>
              </div>
              <Switch
                label="紧凑模式"
                checked={settings.compactMode}
                onChange={(checked) => settings.update({ compactMode: checked })}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="text-sm font-medium text-ink">恢复默认设置</p>
              <p className="mt-0.5 text-xs text-faint">清除本地保存的偏好配置</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                settings.reset();
                notify('已恢复默认设置');
              }}
            >
              <RotateCcw className="h-4 w-4" />
              恢复默认
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
