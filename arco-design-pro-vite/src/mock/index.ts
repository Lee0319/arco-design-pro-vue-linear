import Mock from 'mockjs';

import './user';
import './message-box';

import '@/views/base/dashboard/workplace/mock';
/** simple */
import '@/views/base/dashboard/monitor/mock';

import '@/views/base/list/card/mock';
import '@/views/base/list/search-table/mock';

import '@/views/base/form/step/mock';

import '@/views/base/profile/basic/mock';

import '@/views/base/visualization/data-analysis/mock';
import '@/views/base/visualization/multi-dimension-data-analysis/mock';

import '@/views/base/user/info/mock';
import '@/views/base/user/setting/mock';
/** simple end */

Mock.setup({
  timeout: '600-1000',
});
