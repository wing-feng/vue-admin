<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import axios from "axios";
import { ElMessage, ElMessageBox } from "element-plus";
import UserForm from "../components/UserForm.vue";

// 模拟一些假数据
const allData = ref<User[]>([]);
const formRef = ref<any>(null);
const searchKetword = ref<string>("");
const isLoading = ref(false);

//定义接口
interface User {
  id: number;
  name: string;
  age: number;
  role: string;
  status: string;
}

//使用computed实现实时过滤,查找用户
const tableData = computed(() => {
  if (!searchKetword.value) return allData.value;
  return allData.value.filter((item) =>
    item.name.includes(searchKetword.value),
  );
});

//新增用户按钮，打开弹窗
const handleAdd = () => {
  formRef.value.open();
};

//编辑按钮逻辑
const handleEdit = (row: User) => {
  formRef.value.open(row);
};

const handleSaveSuccess = (newDate: any) => {
  if (newDate.id) {
    const index = allData.value.findIndex((item) => item.id === newDate.id);
    if (index !== -1) allData.value[index] = newDate;
  } else {
    const newId =
      allData.value.length > 0
        ? allData.value[allData.value.length - 1].id + 1
        : 1;
    allData.value.push({ ...newDate, id: newId });
  }
};

//删除用户
const handleDelete = (index: number, row: User) => {
  ElMessageBox.confirm(
    `确定要删除用户【${row.name}】吗？此操作不可恢复。`,
    "系统警告",
    {
      confirmButtonText: "确定删除",
      cancelButtonText: "取消",
      type: "warning", //弹出黄色警告图标
    },
  )
    .then(() => {
      const realIndex = allData.value.findIndex((item) => item.id === row.id);
      if (realIndex !== -1) {
        allData.value.splice(realIndex, 1);
        ElMessage.success("删除成功！");
      }
    })
    .catch(() => {
      ElMessage.info("已取消删除");
    });
};

//模拟获取数据函数
const fetchData = async () => {
  isLoading.value = true;
  try {
    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
    allData.value = res.data.map((user: any) => {
      return {
        id: user.id,
        name: user.name,
        age: Math.floor(Math.random() * 40) + 18,
        role: user.id === 1 ? "超级管理员" : "普通用户",
        status: user.id % 3 === 0 ? "禁用" : "正常",
      };
    });
  } catch (error) {
    console.error("获取数据失败", error);
    alert("网络请求失败，请稍后再试！");
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchData();
});

//分页器
const currentPage = ref(1);
const pageSize = ref(5);
const pagedData = computed(() => {
  const list = tableData.value;
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return list.slice(start, end);
});
</script>

<template>
  <!-- 最外层套个 div，让它撑满高度，不管 el-card 怎么限制 -->
  <div
    style="height: calc(100vh - 120px); display: flex; flex-direction: column"
  >
    <el-card
      shadow="hover"
      style="flex: 1; display: flex; flex-direction: column; border-radius: 8px"
      :body-style="{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }"
    >
      <!-- 顶部搜索栏 -->
      <div
        style="
          margin-bottom: 20px;
          display: flex;
          justify-content: space-between;
        "
      >
        <el-input
          v-model="searchKetword"
          placeholder="请输入用户名搜索"
          style="width: 250px"
        />
        <el-button type="primary" @click="handleAdd">➕ 新增用户</el-button>
      </div>

      <!-- 表格区域：暴力撑开核心 1 -->
      <div
        style="flex: 1; overflow: hidden; display: flex; flex-direction: column"
      >
        <!-- 表格：暴力撑开核心 2 -->
        <el-table
          :data="pagedData"
          v-loading="isLoading"
          border
          stripe
          height="100%"
          style="width: 100%; flex: 1"
        >
          <!-- 你的那些 el-table-column 保持原样 -->
          <el-table-column prop="id" label="ID" width="80" align="center" />
          <el-table-column prop="name" label="姓名" align="center" />
          <el-table-column prop="age" label="年龄" align="center" />
          <el-table-column prop="role" label="角色" align="center" />
          <el-table-column label="状态" align="center">
            <template #default="scope">
              <el-tag
                :type="scope.row.status === '正常' ? 'success' : 'danger'"
              >
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="180">
            <template #default="scope">
              <el-button
                size="small"
                type="primary"
                link
                @click="handleEdit(scope.row)"
                >编辑</el-button
              >
              <el-button
                size="small"
                type="danger"
                link
                @click="handleDelete(scope.$index, scope.row)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 底部页码 -->
      <div style="margin-top: 20px; display: flex; justify-content: flex-end">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          background
          layout="total, prev, pager, next"
          :total="tableData.length"
        />
      </div>
    </el-card>
  </div>

  <UserForm ref="formRef" @success="handleSaveSuccess" />
</template>
