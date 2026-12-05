import Mock from 'mockjs';
import setupMock, { successResponseWrap } from '@/utils/setup-mock';
import { PostData } from '@/types/global';

setupMock({
  setup() {
    Mock.mock(
      new RegExp('/api/public-opinion-analysis'),
      (params: PostData) => {
        const { quota = 'visitors' } = JSON.parse(params.body);
        if (['visitors', 'comment'].includes(quota)) {
          const year = new Date().getFullYear();
          // 两个指标用不同的基线/步长范围，保证两张卡片的曲线明显不同
          const quotaConfig = {
            visitors: {
              base: [40, 70] as [number, number],
              step: [5, 12] as [number, number],
            },
            comment: {
              base: [20, 45] as [number, number],
              step: [8, 16] as [number, number],
            },
          }[quota as 'visitors' | 'comment'] ?? {
            base: [30, 70] as [number, number],
            step: [5, 12] as [number, number],
          };
          // 波峰波谷固定 4 个：11 步中随机挑 4 步反向，其余步保持原方向，
          // 配合折线 smooth 样条插值，过渡平滑且起伏数可控；
          // 数值限制在宽 30（量程 0-100 的 30%）的区间内随机游走，
          // 保证波峰波谷数值差不超过 30%
          const getLineData = (name: number) => {
            const flipAt = new Set<number>();
            while (flipAt.size < 4) {
              flipAt.add(Mock.Random.integer(0, 10));
            }
            const low = Mock.Random.natural(...quotaConfig.base);
            const high = low + 30;
            let cur = Mock.Random.natural(low, high);
            let dir = Mock.Random.boolean() ? 1 : -1;
            return new Array(12).fill(0).map((_item, index) => {
              if (index > 0 && flipAt.has(index - 1)) {
                dir = -dir;
              }
              const stepLen = Mock.Random.integer(...quotaConfig.step);
              let next = cur + dir * stepLen;
              // 越界反射而不是截断，避免边界平台抹掉波峰
              if (next > high) next = high - (next - high);
              if (next < low) next = low + (low - next);
              cur = next;
              return {
                x: `${index + 1}月`,
                y: Math.round(cur),
                name: String(name),
              };
            });
          };
          return successResponseWrap({
            count: 5670,
            growth: 206.32,
            chartData: [...getLineData(year), ...getLineData(year - 1)],
          });
        }
        if (['published'].includes(quota)) {
          const year = new Date().getFullYear();
          const getLineData = (name: number) => {
            return new Array(12).fill(0).map((_item, index) => ({
              x: `${index + 1}日`,
              y: Mock.Random.natural(20, 100),
              name: String(name),
            }));
          };
          return successResponseWrap({
            count: 5670,
            growth: 206.32,
            chartData: [...getLineData(year)],
          });
        }
        return successResponseWrap({
          count: 5670,
          growth: 206.32,
          chartData: [
            // itemStyle for demo
            { name: '文本类', value: 25, itemStyle: { color: '#8D4EDA' } },
            { name: '图文类', value: 35, itemStyle: { color: '#165DFF' } },
            { name: '视频类', value: 40, itemStyle: { color: '#00B2FF' } },
          ],
        });
      }
    );

    Mock.mock(new RegExp('/api/content-period-analysis'), () => {
      const getLineData = (name: string) => {
        return {
          name,
          value: new Array(12).fill(0).map(() => Mock.Random.natural(30, 90)),
        };
      };
      return successResponseWrap({
        xAxis: new Array(12).fill(0).map((_item, index) => `${index * 2}:00`),
        data: [
          getLineData('纯文本'),
          getLineData('图文类'),
          getLineData('视频类'),
        ],
      });
    });

    Mock.mock(new RegExp('/api/content-publish'), () => {
      const generateLineData = (name: string) => {
        const result = {
          name,
          x: [] as string[],
          y: [] as number[],
        };
        new Array(12).fill(0).forEach((_item, index) => {
          result.x.push(`${index * 2}:00`);
          result.y.push(Mock.Random.natural(1000, 3000));
        });
        return result;
      };
      return successResponseWrap([
        generateLineData('纯文本'),
        generateLineData('图文类'),
        generateLineData('视频类'),
      ]);
    });

    Mock.mock(new RegExp('/api/popular-author/list'), () => {
      const generateData = () => {
        const list = new Array(7).fill(0).map((_item, index) => ({
          ranking: index + 1,
          author: Mock.mock('@ctitle(5)'),
          contentCount: Mock.mock(/[0-9]{4}/),
          clickCount: Mock.mock(/[0-9]{4}/),
        }));
        return {
          list,
        };
      };
      return successResponseWrap({
        ...generateData(),
      });
    });
  },
});
