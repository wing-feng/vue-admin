<script setup>
import { el } from "element-plus/es/locales.mjs";
import { ref, reactive } from "vue";

const emit = defineEmits(["success"]);

const dialogVisible = ref(false);
const editId = ref(null);
const formRef = ref(null);

//表单数据
const formData = ref({
  name: "",
  age: "",
  role: "普通用户",
  status: "正常",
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

//用open方法暴露给父组件
const open = (row = null) => {
  dialogVisible.value = true;
  if (row) {
    //编辑模式
    formData.value = { ...row };
    editId.value = row.id;
  } else {
    //新增模式
    formData.value = { name: "", age: "", role: "普通用户", status: "正常" };
    editId.value = null;
  }
};

defineExpose({ open });

//提交表单
const submitForm = () => {
  formData.value.validdate((valid) => {
    if (valid) {
      emit("success", { ...formData.value, id: editId.value });
      dialogVisible.value = false;
    }
  });
};
</script>

<template>
  <Teleport to="body">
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
  </Teleport>
</template>
