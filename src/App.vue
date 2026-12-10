<script setup>
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();
const isCollapse = ref(false); // 控制左侧菜单折叠

//退出登录
const handleLogout = () => {
  localStorage.removeItem("token");
  router.push("/login");
};

const handleSelect = (key) => {
  router.push(key);
};
</script>

<template>
  <router-view v-if="$route.path === '/login'"></router-view>
  <el-container v-else style="height: 100vh">
    <!-- 左侧菜单栏 -->
    <el-aside
      :width="isCollapse ? '64px' : '220px'"
      style="background-color: #304156; transition: width 0.3s"
    >
      <!-- 系统名称 -->
      <div
        style="
          height: 60px;
          color: white;
          line-height: 60px;
          text-align: center;
          font-weight: bold;
          font-size: 18px;
          background-color: #2b3643;
        "
      >
        {{ isCollapse ? "⚙️" : "🚀 管理控制后台" }}
      </div>

      <!-- 菜单 -->
      <el-menu
        active-text-color="#409EFF"
        background-color="#304156"
        text-color="#bfcbd9"
        :collapse="isCollapse"
        :default-active="route.path"
        @select="handleSelect"
        style="border-right: none"
      >
        <el-menu-item index="/">
          <el-icon><House /></el-icon>
          <template #title>首页看板</template>
        </el-menu-item>
        <el-menu-item index="/user">
          <el-icon><User /></el-icon>
          <template #title>用户列表</template>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 右侧内容区 -->
    <el-container>
      <!-- 顶部 Header -->
      <el-header
        style="
          background-color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
          z-index: 10;
        "
      >
        <!-- 折叠按钮 -->
        <div
          style="cursor: pointer; font-size: 20px"
          @click="isCollapse = !isCollapse"
        >
          <el-icon><Fold v-if="!isCollapse" /><Expand v-else /></el-icon>
        </div>
        <!-- 右侧头像区域 -->
        <div style="display: flex; align-items: center; gap: 10px">
          <el-avatar
            size="small"
            src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png"
          />
          <span style="font-size: 14px; color: #333">管理员 Admin</span>
          <el-button type="danger" link @click="handleLogout"
            >退出登录</el-button
          >
        </div>
      </el-header>

      <!-- 核心内容区（路由出口） -->
      <el-main
        style="
          background-color: #f0f2f5;
          padding: 20px;
          display: flex;
          flex-direction: column;
        "
      >
        <!-- 面包屑导航（假装很高级） -->
        <el-breadcrumb separator="/" style="margin-bottom: 20px">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item>{{
            route.path === "/" ? "看板" : "用户列表"
          }}</el-breadcrumb-item>
        </el-breadcrumb>

        <!-- 路由渲染的地方 -->
        <div
          style="
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow: hidden;
          "
        >
          <router-view></router-view>
        </div>
      </el-main>
    </el-container>
  </el-container>
</template>

<style>
/* 清除浏览器默认边距，防止出现滚动条 */
body {
  margin: 0;
  padding: 0;
  font-family:
    "Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", "微软雅黑", Arial, sans-serif;
}
</style>
