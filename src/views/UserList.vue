<script setup>
import { ref, computed, onMounted } from "vue";
import axios, { all } from "axios";
import { ElMessage, ElMessageBox } from "element-plus";

// 模拟一些假数据
const allData = ref([]);

const searchKetword = ref("");
const dialogVisible = ref(false);
const formData = ref({
  name: "",
  age: "",
  role: "普通用户",
  status: "正常",
});
const editId = ref(null);
const isLoading = ref(false);
const formRef = ref(null);

//使用computed实现实时过滤,查找用户
const tableData = computed(() => {
  if (!searchKetword.value) return allData.value;
  return allData.value.filter((item) =>
    item.name.includes(searchKetword.value),
  );
});

//新增用户按钮，打开弹窗
const handleAdd = () => {
  formData.value = { name: "", age: "", role: "普通用户", status: "正常" };
  editId.value = null;
  dialogVisible.value = true;
};

//编辑按钮逻辑
const handleEdit = (row) => {
  formData.value = { ...row };
  editId.value = row.id;
  dialogVisible.value = true;
};

//点击确定，提交数据
const submitForm = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      if (editId.value !== null) {
        const index = allData.value.findIndex(
          (item) => item.id === editId.value,
        );
        if (index !== -1) {
          allData.value[index] = { ...formData.value, id: editId.value };
        }
      } else {
        const newId =
          allData.value.length > 0
            ? allData.value[allData.value.length - 1].id + 1
            : 1;
        allData.value.push({ ...formData.value, id: newId });
      }
      dialogVisible.value = false;
      //判断是新增还是编辑
      if (editId.value !== null) {
        ElMessage.success("修改用户信息成功！");
      } else {
        ElMessage.success("新增用户成功！");
      }
    } else {
      console.log("表单校验失败");
      return false;
    }
  });
};

//删除用户
const handleDelete = (index, row) => {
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
    allData.value = res.data.map((user) => {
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

//定义校验规则
const rules = {
  name: [
    { required: true, message: "请输入用户姓名", trigger: "blur" },
    { min: 2, max: 30, message: "姓名长度在2到30个字符", trigger: "blur" },
  ],
  age: [
    { required: true, message: "请输入年龄", trigger: "blur" },
    {
      type: "number",
      message: "年龄必须是数字",
      trigger: "blur",
      transform: (value) => Number(value),
    },
    {
      type: "number",
      min: 1,
      max: 120,
      message: "年龄必须在1到120之间",
      trigger: "blur",
    },
  ],
};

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
  <div>
    <!-- 顶部操作栏 -->
    <div
      style="margin-bottom: 20px; display: flex; justify-content: space-between"
    >
      <el-input
        v-model="searchKetword"
        placeholder="请输入用户名搜索"
        style="width: 250px"
      ></el-input>
      <el-button type="primary" @click="handleAdd">➕ 新增用户</el-button>
    </div>

    <!-- 核心表格 -->
    <el-table
      :data="pagedData"
      v-loading="isLoading"
      border
      style="width: 100%"
      stripe
    >
      <el-table-column prop="id" label="ID" width="80" align="center" />
      <el-table-column prop="name" label="姓名" align="center" />
      <el-table-column prop="age" label="年龄" align="center" />
      <el-table-column prop="role" label="角色" align="center" />

      <el-table-column label="状态" align="center">
        <template #default="scope">
          <!-- 根据状态显示不同的标签颜色 -->
          <el-tag :type="scope.row.status === '正常' ? 'success' : 'danger'">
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

    <!-- 底部分页 -->
    <div style="margin-top: 20px; display: flex; justify-content: flex-end">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        background
        layout="total,prev, pager, next"
        :total="tableData.length"
      />
    </div>
    <!-- 新增用户的弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="editId ? '编辑用户' : '新增用户'"
      width="500px"
    >
      <el-form
        :model="formData"
        :rules="rules"
        ref="formRef"
        label-width="80px"
      >
        <el-form-item label="姓名" prop="name">
          <el-input v-model="formData.name" placeholder="请输入姓名"></el-input>
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input
            v-model="formData.age"
            type="number"
            placeholder="请输入年龄"
          ></el-input>
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="formData.role" placeholder="请选择角色">
            <el-option label="超级管理员" value="超级管理员" />
            <el-option label="普通用户" value="普通用户" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="formData.status">
            <el-radio label="正常">正常</el-radio>
            <el-radio label="禁用">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>

      <!-- 弹窗底部的按钮 -->
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitForm">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
