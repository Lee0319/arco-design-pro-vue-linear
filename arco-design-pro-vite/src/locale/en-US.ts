import localeMessageBox from '@/components/message-box/locale/en-US';
import localeTableToolbar from '@/components/business/locale/en-US';
import localeLogin from '@/views/base/login/locale/en-US';

import localeWorkplace from '@/views/base/dashboard/workplace/locale/en-US';
/** simple */
import localeMonitor from '@/views/base/dashboard/monitor/locale/en-US';

import localeListTable from '@/views/base/list/table/locale/en-US';
import localeSearchTable from '@/views/base/list/search-table/locale/en-US';
import localeCardList from '@/views/base/list/card/locale/en-US';

import localeStepForm from '@/views/base/form/step/locale/en-US';
import localeGroupForm from '@/views/base/form/group/locale/en-US';

import localeBasicProfile from '@/views/base/profile/basic/locale/en-US';
import localeModelOverview from '@/views/model/overview/locale/en-US';
import localeModelMonitorCenter from '@/views/model/monitor-center/locale/en-US';
import localeModelPlaza from '@/views/model/plaza/locale/en-US';
import localeModelInference from '@/views/model/inference/locale/en-US';
import localeModelPlaceholder from '@/views/model/placeholder/locale/en-US';
import localeNetworkPlaceholder from '@/views/network/placeholder/locale/en-US';
import localeNetworkTopology from '@/views/network/topology/locale/en-US';
import localeNetworkDevices from '@/views/network/devices/locale/en-US';
import localeNetworkAlarms from '@/views/network/alarms/locale/en-US';
import localeNetworkTraffic from '@/views/network/traffic/locale/en-US';
import localeNetworkConfigPush from '@/views/network/config-push/locale/en-US';
import localeNetworkAssets from '@/views/network/assets/locale/en-US';
import localeNetworkCollection from '@/views/network/collection/locale/en-US';
import localeNetworkPolicy from '@/views/network/policy/locale/en-US';
import localeNetworkTemplates from '@/views/network/templates/locale/en-US';
import localeNetworkControllers from '@/views/network/controllers/locale/en-US';
import localeNetworkVirtualNetwork from '@/views/network/virtual-network/locale/en-US';
import localeNetworkProbe from '@/views/network/probe/locale/en-US';
import localeNetworkAuditLog from '@/views/network/audit-log/locale/en-US';

import localeDataAnalysis from '@/views/base/visualization/data-analysis/locale/en-US';
import localeMultiDAnalysis from '@/views/base/visualization/multi-dimension-data-analysis/locale/en-US';

import localeSuccess from '@/views/base/result/success/locale/en-US';
import localeError from '@/views/base/result/error/locale/en-US';

import locale403 from '@/views/base/exception/403/locale/en-US';
import locale404 from '@/views/base/exception/404/locale/en-US';
import locale500 from '@/views/base/exception/500/locale/en-US';

import localeUserInfo from '@/views/base/user/info/locale/en-US';
import localeUserSetting from '@/views/base/user/setting/locale/en-US';
/** simple end */
import localeSettings from './en-US/settings';

export default {
  'subsystem.base': 'Base Page Template',
  'subsystem.model': 'Model Development Platform',
  'subsystem.network': 'Network Operations Platform',
  'menu.dashboard': 'Dashboard',
  'menu.server.dashboard': 'Dashboard-Server',
  'menu.server.workplace': 'Workplace-Server',
  'menu.server.monitor': 'Monitor-Server',
  'menu.list': 'List',
  'menu.result': 'Result',
  'menu.exception': 'Exception',
  'menu.form': 'Form',
  'menu.profile': 'Profile',
  'menu.visualization': 'Data Visualization',
  'menu.user': 'User Center',
  'navbar.docs': 'Docs',
  'navbar.action.locale': 'Switch to English',
  ...localeSettings,
  ...localeMessageBox,
  ...localeTableToolbar,
  ...localeLogin,
  ...localeWorkplace,
  /** simple */
  ...localeMonitor,
  ...localeListTable,
  ...localeSearchTable,
  ...localeCardList,
  ...localeStepForm,
  ...localeGroupForm,
  ...localeBasicProfile,
  ...localeModelOverview,
  ...localeModelMonitorCenter,
  ...localeModelPlaza,
  ...localeModelInference,
  ...localeModelPlaceholder,
  ...localeNetworkPlaceholder,
  ...localeNetworkTopology,
  ...localeNetworkDevices,
  ...localeNetworkAlarms,
  ...localeNetworkTraffic,
  ...localeNetworkConfigPush,
  ...localeNetworkAssets,
  ...localeNetworkCollection,
  ...localeNetworkPolicy,
  ...localeNetworkTemplates,
  ...localeNetworkControllers,
  ...localeNetworkVirtualNetwork,
  ...localeNetworkProbe,
  ...localeNetworkAuditLog,
  ...localeDataAnalysis,
  ...localeMultiDAnalysis,
  ...localeSuccess,
  ...localeError,
  ...locale403,
  ...locale404,
  ...locale500,
  ...localeUserInfo,
  ...localeUserSetting,
  /** simple end */
};
