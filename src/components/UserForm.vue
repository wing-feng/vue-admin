<script setup>
import { ref } from "vue";
import { ElMessage } from "element-plus";

const emit = defineEmits(["success"]);

const dialogVisible = ref(false);
const editId = ref(null);
const formRef = ref(null);

const formData = ref({
  name: "",
  age: "",
  role: "普通用户",
  status: "正常",
});

const rules = {
  name: [
    { required: true, message: "请输入用户姓名", trigger: "blur" },
    { min: 2, max: 30, message: "姓名长度在2到30个字符", trigger: "blur" },
  ],
  age: [{ required: true, message: "请输入年龄", trigger: "blur" }],
};

// 暴露 open 方法给父组件
const open = (row = null) => {
  dialogVisible.value = true;
  if (row) {
    formData.value = { ...row };
    editId.value = row.id;
  } else {
    formData.value = { name: "", age: "", role: "普通用户", status: "正常" };
    editId.value = null;
  }
};
defineExpose({ open });

// 提交表单
const submitForm = () => {
  // 检查实例是否存在
  if (!formRef.value) {
    console.error("表单实例没拿到！");
    return;
  }

  formRef.value.validate((valid) => {
    if (valid) {
      emit("success", { ...formData.value, id: editId.value });
      dialogVisible.value = false;
      ElMessage.success("操作成功");
    } else {
      console.log("校验没通过");
      return false;
    }
  });
};
</script>

<template>
  <el-dialog
    v-model="dialogVisible"
    :title="editId ? '编辑用户' : '新增用户'"
    width="500px"
    @closed="formRef?.resetFields()"
  >
    <el-form :model="formData" :rules="rules" ref="formRef" label-width="80px">
      <el-form-item label="姓名" prop="name">
        <el-input v-model="formData.name" placeholder="请输入姓名"></el-input>
      </el-form-item>

      <el-form-item label="年龄" prop="age">
        <el-input v-model="formData.age" placeholder="请输入年龄"></el-input>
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

    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </span>
    </template>
  </el-dialog>
</template>
