import Mock from 'mockjs';
import qs from 'query-string';
import setupMock, { successResponseWrap } from '@/utils/setup-mock';
import { GetParams } from '@/types/global';

interface PolicyItem {
  id: string;
  number: number;
  name: string;
  contentType: 'img' | 'horizontalVideo' | 'verticalVideo';
  filterType: 'artificial' | 'rules';
  count: number;
  status: 'online' | 'offline';
  source: 'internal' | 'external' | 'partner';
  owner: string;
  createdTime: string;
  updatedTime: string;
}

const owners = ['张伟', '王芳', '李强', '刘洋', '陈静', '杨帆'];
// 覆盖「100 条以内 / 100-1000 / 1000 以上」三档，保证内容量筛选都有数据
const counts = [23, 45, 68, 92, 130, 240, 420, 680, 960, 1180, 1560, 2380];

const data = Mock.mock({
  'list|80': [
    {
      'id|8': /[A-Z][a-z][-][0-9]/,
      'number|1000-9999': 1,
      'name|4-8': /[A-Z]/,
      'contentType|1': ['img', 'horizontalVideo', 'verticalVideo'],
      'filterType|1': ['artificial', 'rules'],
      'count|1': counts,
      'status|1': ['online', 'offline'],
      'source|1': ['internal', 'external', 'partner'],
      'owner|1': owners,
      // 用占位符而不是 Random.xxx()，否则整份数据会共用同一个时间
      'createdTime': '@datetime',
      'updatedTime': '@datetime',
    },
  ],
}) as { list: PolicyItem[] };

// 创建时间留一部分落在最近 120 天内，让「今天 / 近 7 天 / 近 30 天」等表头快捷筛选有数据
const pad = (value: number) => String(value).padStart(2, '0');
const formatDateTime = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
    date.getSeconds()
  )}`;
const recentDaysAgo = [
  0, 0, 1, 2, 3, 5, 6, 10, 12, 18, 20, 26, 30, 45, 60, 75, 90, 110,
];

data.list.forEach((item, index) => {
  if (index % 4 !== 0) return;
  const daysAgo = recentDaysAgo[(index / 4) % recentDaysAgo.length];
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(8 + Math.floor(Math.random() * 10));
  date.setMinutes(Math.floor(Math.random() * 60));
  date.setSeconds(Math.floor(Math.random() * 60));
  item.createdTime = formatDateTime(date);
});

const isEmpty = (value: unknown) =>
  value === undefined ||
  value === null ||
  value === '' ||
  (Array.isArray(value) && value.length === 0);

const includesKeyword = (source: unknown, keyword: string) =>
  String(source ?? '')
    .toLowerCase()
    .includes(keyword.trim().toLowerCase());

// 表头多选传数组、工具栏单选传字符串，两种都按「命中其一」处理
const matchOneOf = (value: string, filter: unknown) => {
  if (isEmpty(filter)) return true;
  if (Array.isArray(filter)) return filter.map(String).includes(value);
  return value === String(filter);
};

const inDateRange = (value: string, range: unknown) => {
  if (!Array.isArray(range) || range.length < 2) return true;
  const [start, end] = range as string[];
  const date = value.slice(0, 10);
  if (start && date < start) return false;
  if (end && date > end) return false;
  return true;
};

const inCountRange = (count: number, range: unknown) => {
  const value = String(range);
  if (value === 'small') return count < 100;
  if (value === 'medium') return count >= 100 && count <= 1000;
  if (value === 'large') return count > 1000;
  return true;
};

// 数字按大小比，其余（时间、状态等字符串）按字典序比
const compareValue = (a: unknown, b: unknown) => {
  if (a === b) return 0;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a) > String(b) ? 1 : -1;
};

setupMock({
  setup() {
    Mock.mock(new RegExp('/api/list/policy'), (params: GetParams) => {
      const { query } = qs.parseUrl(params.url);
      const current = Number(query.current) || 1;
      const pageSize = Number(query.pageSize) || 10;

      const list = data.list.filter((item) => {
        if (
          !isEmpty(query.number) &&
          !includesKeyword(item.number, String(query.number))
        ) {
          return false;
        }
        if (
          !isEmpty(query.name) &&
          !includesKeyword(item.name, String(query.name))
        ) {
          return false;
        }
        if (
          !isEmpty(query.owner) &&
          !includesKeyword(item.owner, String(query.owner))
        ) {
          return false;
        }
        if (!matchOneOf(item.contentType, query.contentType)) {
          return false;
        }
        if (
          !isEmpty(query.filterType) &&
          item.filterType !== query.filterType
        ) {
          return false;
        }
        if (!matchOneOf(item.status, query.status)) {
          return false;
        }
        if (!isEmpty(query.source) && item.source !== query.source) {
          return false;
        }
        if (
          !isEmpty(query.countRange) &&
          !inCountRange(item.count, query.countRange)
        ) {
          return false;
        }
        if (!inDateRange(item.createdTime, query.createdTime)) return false;
        if (!inDateRange(item.updatedTime, query.updatedTime)) return false;
        return true;
      });

      // 表头排序：先排序再分页，跨页顺序才对
      const sortField = String(query.sortField || '');
      const sortDirection = String(query.sortDirection || '');
      if (
        sortField &&
        ['number', 'name', 'count', 'createdTime', 'status'].includes(
          sortField
        ) &&
        (sortDirection === 'ascend' || sortDirection === 'descend')
      ) {
        list.sort((a, b) => {
          const result = compareValue(
            a[sortField as keyof PolicyItem],
            b[sortField as keyof PolicyItem]
          );
          return sortDirection === 'descend' ? -result : result;
        });
      }

      return successResponseWrap({
        list: list.slice((current - 1) * pageSize, current * pageSize),
        total: list.length,
      });
    });
  },
});
