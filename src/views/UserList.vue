<script setup>
import { ref, computed } from "vue";

// 模拟一些假数据
const allData = ref([
  { id: 1, name: "张三", age: 20, role: "超级管理员", status: "正常" },
  { id: 2, name: "李四", age: 22, role: "普通用户", status: "禁用" },
  { id: 3, name: "王五", age: 19, role: "普通用户", status: "正常" },
]);

const searchKetword = ref("");
const dialogVisible = ref(false);
const formData = ref({
  name: "",
  age: "",
  role: "普通用户",
  status: "正常",
});
const editId = ref(null);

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
  if (!formData.value.name) {
    alert("请输入用户姓名！");
    return;
  }
  if (editId.value !== null) {
    const index = allData.value.findIndex((item) => item.id === editId.value);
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
};

//删除用户
const handleDelete = (index, row) => {
  if (confirm(`确定要删除用户【${row.name}】吗？`)) {
    const realIndex = allData.value.findIndex((item) => item.id === row.id);
    if (realIndex !== -1) {
      allData.value.splice(realIndex, 1);
    }
  }
};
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
    <el-table :data="tableData" border style="width: 100%" stripe>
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
      <el-pagination background layout="prev, pager, next" :total="100" />
    </div>
    <!-- 新增用户的弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="editId ? '编辑用户' : '新增用户'"
      width="500px"
    >
      <el-form :model="formData" label-width="80px">
        <el-form-item label="姓名">
          <el-input v-model="formData.name" placeholder="请输入姓名"></el-input>
        </el-form-item>
        <el-form-item label="年龄">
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
