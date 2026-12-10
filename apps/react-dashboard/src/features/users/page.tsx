import { Mail, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge } from '../../components/ui/badge';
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
import { users, type Role, type User, type UserStatus } from '../../data/mock';
import { useUiStore } from '../../stores/ui';

const PAGE_SIZE = 8;

const statusVariant: Record<UserStatus, 'success' | 'warning' | 'secondary'> = {
  正常: 'success',
  待邀请: 'warning',
  已停用: 'secondary',
};

const roleVariant: Record<Role, 'default' | 'secondary' | 'outline'> = {
  管理员: 'default',
  编辑: 'secondary',
  访客: 'outline',
};

export function UsersPage() {
  const notify = useUiStore((state) => state.notify);
  const [keyword, setKeyword] = useState('');
  const [role, setRole] = useState<'全部' | Role>('全部');
  const [status, setStatus] = useState<'全部' | UserStatus>('全部');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<User | null>(null);

  const filtered = useMemo(() => {
    const normalized = keyword.trim().toLowerCase();
    return users.filter((user) => {
      const matchesKeyword =
        normalized.length === 0 ||
        user.name.toLowerCase().includes(normalized) ||
        user.email.toLowerCase().includes(normalized) ||
        user.department.toLowerCase().includes(normalized);
      const matchesRole = role === '全部' || user.role === role;
      const matchesStatus = status === '全部' || user.status === status;
      return matchesKeyword && matchesRole && matchesStatus;
    });
  }, [keyword, role, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const resetFilters = () => {
    setKeyword('');
    setRole('全部');
    setStatus('全部');
    setPage(1);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <CardTitle>团队成员</CardTitle>
            <CardDescription>管理账号角色、状态与访问权限</CardDescription>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              className="sm:w-56"
              placeholder="搜索姓名 / 邮箱 / 部门"
              value={keyword}
              onChange={(event) => {
                setKeyword(event.target.value);
                setPage(1);
              }}
              aria-label="搜索用户"
            />
            <Select
              value={role}
              onChange={(event) => {
                setRole(event.target.value as '全部' | Role);
                setPage(1);
              }}
              aria-label="按角色筛选"
            >
              <option value="全部">全部角色</option>
              <option value="管理员">管理员</option>
              <option value="编辑">编辑</option>
              <option value="访客">访客</option>
            </Select>
            <Select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as '全部' | UserStatus);
                setPage(1);
              }}
              aria-label="按状态筛选"
            >
              <option value="全部">全部状态</option>
              <option value="正常">正常</option>
              <option value="待邀请">待邀请</option>
              <option value="已停用">已停用</option>
            </Select>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-y border-line bg-muted/50 text-xs text-faint">
                <tr>
                  <th className="px-5 py-2.5 font-medium">成员</th>
                  <th className="px-5 py-2.5 font-medium">角色</th>
                  <th className="px-5 py-2.5 font-medium">状态</th>
                  <th className="px-5 py-2.5 font-medium">部门</th>
                  <th className="px-5 py-2.5 font-medium">最近活跃</th>
                  <th className="px-5 py-2.5 text-right font-medium">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {paged.map((user) => (
                  <tr key={user.id} className="hover:bg-muted/40">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                          {user.name.slice(0, 1)}
                        </span>
                        <div>
                          <p className="font-medium text-ink">{user.name}</p>
                          <p className="text-xs text-faint">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant={roleVariant[user.role]}>{user.role}</Badge>
                    </td>
                    <td className="px-5 py-3">
                      <Badge variant={statusVariant[user.status]}>{user.status}</Badge>
                    </td>
                    <td className="px-5 py-3 text-subtle">{user.department}</td>
                    <td className="px-5 py-3 text-xs text-faint">{user.lastActive}</td>
                    <td className="px-5 py-3 text-right">
                      <Button variant="ghost" size="sm" onClick={() => setSelected(user)}>
                        查看
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <p className="text-sm text-subtle">没有匹配的成员</p>
              <Button variant="outline" size="sm" onClick={resetFilters}>
                重置筛选
              </Button>
            </div>
          )}

          <div className="flex flex-col items-center justify-between gap-3 border-t border-line px-5 py-3 sm:flex-row">
            <p className="text-xs text-faint">
              第 {currentPage} / {totalPages} 页 · 共 {filtered.length} 条
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage <= 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
              >
                上一页
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
              >
                下一页
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {selected && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="关闭详情"
            onClick={() => setSelected(null)}
          />
          <aside
            className="absolute top-0 right-0 flex h-full w-full max-w-sm flex-col border-l border-line bg-surface shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-label="成员详情"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="text-base font-semibold text-ink">成员详情</h2>
              <Button
                variant="ghost"
                size="icon"
                aria-label="关闭"
                onClick={() => setSelected(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 space-y-6 p-5">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-lg font-semibold text-brand">
                  {selected.name.slice(0, 1)}
                </span>
                <div>
                  <p className="text-lg font-semibold text-ink">{selected.name}</p>
                  <p className="text-sm text-faint">{selected.email}</p>
                </div>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <dt className="text-faint">角色</dt>
                  <dd>
                    <Badge variant={roleVariant[selected.role]}>{selected.role}</Badge>
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <dt className="text-faint">状态</dt>
                  <dd>
                    <Badge variant={statusVariant[selected.status]}>{selected.status}</Badge>
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <dt className="text-faint">部门</dt>
                  <dd className="text-ink">{selected.department}</dd>
                </div>
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <dt className="text-faint">加入时间</dt>
                  <dd className="text-ink">{selected.joinedAt}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-faint">最近活跃</dt>
                  <dd className="text-ink">{selected.lastActive}</dd>
                </div>
              </dl>
            </div>

            <div className="border-t border-line p-5">
              <Button
                className="w-full"
                onClick={() => {
                  notify(`已向 ${selected.name} 发送提醒（演示）`);
                  setSelected(null);
                }}
              >
                <Mail className="h-4 w-4" />
                发送提醒
              </Button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
