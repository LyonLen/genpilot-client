<template>
<div class="add_box">
  <el-form :model="formData" ref="formRef"
           :rules="addDocLibRules"
           label-width="auto" style="max-width: 600px">
    <div class="info">
      <div class="form_content">
        <el-form-item :label="$t('library.my.Name')+'：'" prop="title">
          <el-input v-trim v-model="formData.title"  maxlength="50"/>
        </el-form-item>
        <el-form-item :label="$t('library.my.Description')+'：'" prop="desc">
          <el-input v-model="formData.desc" type="textarea" maxlength="500" show-word-limit style="min-height: 80px;"/>
        </el-form-item>
        <el-form-item :label="$t('library.my.Label')+'：'" prop="tag">
          <template #label><span style="color:red;display: inline-block;padding-right: 4px;">*</span>{{$t('library.my.Label')+'：'}}</template>
          <div class="card-tags-box">
            <div v-for="(tag,indexT) in formData.tag"
                 :key="indexT" class="input_item">
              <el-input
                  v-model="formData.tag[indexT]"
                  v-trim
                  class="tag_input"
                   maxlength="50"
              />
              <svg-icon :size="16" icon="copilot-delete-bg" @click="handleClose(tag)"></svg-icon>
            </div>

            <el-button class="button-new-tag ml-1" type="info" @click="handleInputConfirm">
              <svg-icon :size="16" icon="copilot-add"></svg-icon>
              {{$t("library.my.addLable")}}
            </el-button>
          </div>
        </el-form-item>
      </div>
    </div>
  </el-form>
  <div class="footer_div">
    <el-button  @click="cancelHandle" v-show="!props.isSelect">{{ $t("copilot.cancel")}}</el-button>
    <el-button type="primary" @click="submit" :disabled="saveDisabled">{{ $t("copilot.confirm") }}</el-button>
  </div>
</div>
</template>

<script setup lang="ts" name='addLibrary'>
import {computed, ref} from "vue";
import {ElInput, ElMessage} from "element-plus";
import type {FormRules} from "element-plus";
import {libraryServices} from "@/services";
import {requireMessage} from "@/utils";
import i18n from "@/locales";

const props = defineProps<{
  isSelect?: boolean;
}>();

interface CreateInfo {
  title: string;
  desc: string;
  tag: string[];
  upload_md5_list: any[];
  doc_hash_list: any[];
}

const saveDisabled = ref(false);
const formData = ref<CreateInfo>({
  title:"",
  desc:"",
  tag:[],
  upload_md5_list:[],
  doc_hash_list:[],
});

const addDocLibRules = computed<FormRules>(() => ({
  title: [
    {
      required: true,
      trigger: "change",
      message: requireMessage(i18n.global.t('library.my.Name')),
    },
  ],
  desc:[
    {
      required: true,
      trigger: "change",
      message: requireMessage(i18n.global.t('library.my.Description')),
    },
  ]
}));

const inputValue = ref('')
const handleClose = (tag: string) => {
  formData.value.tag.splice(formData.value.tag.indexOf(tag), 1)
}

const handleInputConfirm = () => {
  if(formData.value.tag.length === 10){
    ElMessage.error(i18n.global.t('library.my.maxTAGtIP'));
    return;
  }
  formData.value.tag.push(inputValue.value)
  inputValue.value = '';
}
const cancelHandle = () => {
  emit("update:visible", false);
}

const emit = defineEmits(["update:visible"]);
const formRef = ref();
const submit = async () =>{
  await formRef.value.validate(async (valid:boolean, fields:any) => {
    if (valid) {
      if(formData.value.tag.length === 0 || formData.value.tag.includes('')){
        ElMessage.error(requireMessage(i18n.global.t('library.my.Label')));
        return;
      }
      const res =  await libraryServices.create_db(formData.value);
      if(res.ret === 0) {
        ElMessage.success(res.msg)
        emit("update:visible", false);
      }else {
        ElMessage.error(res.msg);
      }
    } else {
      console.log('error submit!', fields)
    }
  })
}

</script>

<style scoped lang="less">
:deep(.el-form-item__content){
  div{
    width: 100%;
  }
}
:deep(.el-form){
  .el-form-item__label{
    font-weight: 400;
    font-size: 14px;
    color: #414855;
  }
}

.footer_div{
  display: flex;
  justify-content: right;
}
.info_title{
  padding: 0px 0px 24px 0;
  font-size: 18px;
  font-weight: bold;
}
.card-tags-box{
  display: flex;
  flex-direction: column;
  gap: 8px;
  .el-input{
    width: 400px;
    height: 32px;
  }
  .input_item{
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .button-new-tag{
    width: fit-content;
  }
}
:deep(.el-form-item__content){
  .el-textarea__inner{
    min-height: 80px!important;
  }
  .el-input__count{
    color: #BEC4CD!important;
  }
}
</style>

