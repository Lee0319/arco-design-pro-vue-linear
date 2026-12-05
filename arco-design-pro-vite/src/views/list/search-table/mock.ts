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

const isEmpty = (value: unknown) =>
  value === undefined ||
  value === null ||
  value === '' ||
  (Array.isArray(value) && value.length === 0);

const includesKeyword = (source: unknown, keyword: string) =>
  String(source ?? '')
    .toLowerCase()
    .includes(keyword.trim().toLowerCase());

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
        if (
          !isEmpty(query.contentType) &&
          item.contentType !== query.contentType
        ) {
          return false;
        }
        if (
          !isEmpty(query.filterType) &&
          item.filterType !== query.filterType
        ) {
          return false;
        }
        if (!isEmpty(query.status) && item.status !== query.status) {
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

      return successResponseWrap({
        list: list.slice((current - 1) * pageSize, current * pageSize),
        total: list.length,
      });
    });
  },
});
