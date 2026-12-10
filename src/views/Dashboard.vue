<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";

// 模拟的统计数据
const stats = ref([
  { title: "总用户数", value: "1,284", icon: "User", color: "#409EFF" },
  { title: "今日新增", value: "36", icon: "Plus", color: "#67C23A" },
  { title: "系统消息", value: "12", icon: "Message", color: "#E6A23C" },
  { title: "异常警告", value: "0", icon: "Warning", color: "#F56C6C" },
]);

// 图表容器
const chartDom = ref(null);

onMounted(() => {
  // 初始化图表
  const myChart = echarts.init(chartDom.value);

  const option = {
    title: { text: "近一周系统访问量", left: "center" },
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      data: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
    },
    yAxis: { type: "value" },
    series: [
      {
        data: [120, 200, 150, 80, 70, 110, 130],
        type: "line",
        smooth: true, // 让折线变得平滑
        itemStyle: { color: "#409EFF" },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: "rgba(64, 158, 255, 0.5)" },
            { offset: 1, color: "rgba(64, 158, 255, 0.05)" },
          ]),
        },
      },
    ],
  };

  myChart.setOption(option);
});
</script>

<template>
  <div>
    <!-- 顶部 4 个数据卡片 -->
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :span="6" v-for="(item, index) in stats" :key="index">
        <el-card shadow="hover" style="border-radius: 8px">
          <div
            style="
              display: flex;
              align-items: center;
              justify-content: space-between;
            "
          >
            <div>
              <div style="color: #999; font-size: 14px; margin-bottom: 10px">
                {{ item.title }}
              </div>
              <div style="font-size: 24px; font-weight: bold; color: #333">
                {{ item.value }}
              </div>
            </div>
            <!-- 动态渲染图标 -->
            <el-icon :size="40" :color="item.color">
              <component :is="item.icon"></component>
            </el-icon>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 下方折线图 -->
    <el-card shadow="hover" style="border-radius: 8px">
      <div ref="chartDom" style="width: 100%; height: 400px"></div>
    </el-card>
  </div>
</template>
