<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";

const router = useRouter();

// 表单数据
const loginForm = ref({
  username: "",
  password: "",
});

// 加载状态
const isLoading = ref(false);

// 登录逻辑
const handleLogin = () => {
  if (!loginForm.value.username || !loginForm.value.password) {
    ElMessage.warning("请输入账号和密码！");
    return;
  }

  isLoading.value = true;

  // 模拟网络请求延迟
  setTimeout(() => {
    // 假装验证通过（真实项目这里会发 axios 请求给后端）
    // 随便输入什么账号密码都能进
    localStorage.setItem("token", "fake-token-123456"); // 存入一个假令牌
    ElMessage.success("登录成功，欢迎回来！");

    // 跳转到后台首页
    router.push("/");
    isLoading.value = false;
  }, 800);
};
</script>

<template>
  <div class="login-container">
    <div class="login-box">
      <h2 class="title">🚀 管理系统登录</h2>

      <el-form label-position="top">
        <el-form-item label="账号">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入 admin"
            size="large"
          />
        </el-form-item>

        <el-form-item label="密码">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入 123456"
            size="large"
            show-password
            @keyup.enter="handleLogin"
          />
        </el-form-item>

        <el-button
          type="primary"
          size="large"
          style="width: 100%; margin-top: 10px"
          :loading="isLoading"
          @click="handleLogin"
        >
          登 录
        </el-button>
      </el-form>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.login-box {
  width: 400px;
  padding: 40px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.title {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
  font-size: 24px;
}
</style>
