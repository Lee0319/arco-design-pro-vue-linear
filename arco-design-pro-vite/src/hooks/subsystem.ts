import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  getSubsystems,
  matchSubsystem,
  type SubsystemConfig,
} from '@/config/subsystems';

/**
 * 子系统相关能力：当前子系统、子系统列表、切换。
 * 当前子系统完全由路由推导，不额外存状态，刷新后依然正确。
 */
export default function useSubsystem() {
  const route = useRoute();
  const router = useRouter();

  const subsystems = computed<SubsystemConfig[]>(() => getSubsystems());

  const currentSubsystem = computed<SubsystemConfig>(() =>
    matchSubsystem(route.path)
  );

  /**
   * 切换子系统：跳转到目标子系统首页。
   * 后续如需支持「切回上次停留页面」，在这里改成读取各子系统记忆的路径即可。
   */
  const switchSubsystem = (id: string) => {
    const target = subsystems.value.find((item) => item.id === id);
    if (!target || target.id === currentSubsystem.value.id) return;
    router.push(target.home);
  };

  return {
    subsystems,
    currentSubsystem,
    switchSubsystem,
  };
}
