<template>
  <van-popup
    v-model:show="visible"
    position="bottom"
    :style="{ height: '60%' }"
    round
    closeable
    @close="handleClose"
  >
    <div class="message-form">
      <div class="form-header">请留言</div>

      <div class="form-content">
        <!-- 头像上传 -->
        <div class="avatar-upload">
          <div class="label">头像</div>
          <van-uploader
            v-model="fileList"
            :max-count="1"
            :max-size="10 * 1024 * 1024"
            accept="image/png,image/jpeg,image/jpg"
            @oversize="onOversize"
          >
            <div class="upload-btn">
              <van-icon name="photograph" size="24" />
            </div>
          </van-uploader>
          <div class="upload-tip">最多仅可传1张，最大不得超过10M。</div>
        </div>
        <div class="avatar-description">建议尺寸200*200，最多1张，单个图片不超过10M。</div>
        <!-- 昵称 -->
        <div class="form-item">
          <div class="label required">昵称*</div>
          <van-field
            v-model="formData.username"
            show-word-limit
          />
        </div>

        <!-- 留言内容 -->
        <div class="form-item">
          <div class="label required">留言内容*</div>
          <van-field
            v-model="formData.content"
            type="textarea"
            rows="6"
            show-word-limit
          />
        </div>
      </div>

      <!-- 提交按钮 -->
      <div class="form-footer">
        <van-button
          type="primary"
          block
          round
          :loading="loading"
          @click="handleSubmit"
        >
          发送
        </van-button>
      </div>
    </div>
  </van-popup>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { showToast } from 'vant'
import type { UploaderFileListItem } from 'vant'
import { createMessage } from '@/api/message'
import { getCurrentLocation } from '@/utils/location'

const visible = defineModel<boolean>({ required: true })
const emit = defineEmits<{
  success: []
}>()

const loading = ref(false)
const locating = ref(false)
const fileList = ref<UploaderFileListItem[]>([])
const formData = ref({
  username: '',
  content: '',
  address: ''
})

// 监听弹窗打开，自动获取定位
watch(visible, async (newVal) => {
  if (newVal && !formData.value.address) {
    // 弹窗打开且地址为空时，自动定位
    await autoGetLocation()
  }
})

// 自动获取定位（静默，不显示成功提示）
const autoGetLocation = async () => {
  locating.value = true
  try {
    const location = await getCurrentLocation()
    formData.value.address = location.formatted
    console.log('自动定位成功:', location.formatted)
  } catch (error: any) {
    console.log('自动定位失败:', error.message)
    // 自动定位失败不提示，用户可以手动输入或点击定位按钮
  } finally {
    locating.value = false
  }
}

// 文件超出大小
const onOversize = () => {
  showToast('文件大小不能超过 10MB')
}

// 关闭弹窗
const handleClose = () => {
  formData.value = {
    username: '',
    content: '',
    address: ''
  }
  fileList.value = []
}

// 提交表单
const handleSubmit = async () => {
  // 验证
  if (!formData.value.username.trim()) {
    showToast('请输入昵称')
    return
  }
  if (!formData.value.content.trim()) {
    showToast('请输入留言内容')
    return
  }

  // 如果自动定位失败，使用默认地址
  if (!formData.value.address.trim()) {
    formData.value.address = '未知地区'
  }

  try {
    loading.value = true

    const data: any = {
      username: formData.value.username.trim(),
      content: formData.value.content.trim(),
      address: formData.value.address.trim()
    }

    // 如果有上传头像
    if (fileList.value.length > 0) {
      const uploadItem = fileList.value[0]
      // Vant uploader 中文件对象在 file 属性中
      if (uploadItem && uploadItem.file) {
        data.avatar = uploadItem.file
      }
    }

    await createMessage(data)
    showToast('留言成功')
    visible.value = false
    handleClose()
    emit('success')
  } catch (error) {
    console.error('留言失败:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.message-form {
  height: 100%;
  display: flex;
  flex-direction: column;

  .form-header {
    text-align: center;
    padding: 16px;
    font-size: 16px;
    font-weight: 500;
    background: #fff;
    border-bottom: 1px solid #eee;
  }

  .form-content {
    flex: 1;
    overflow-y: auto;
    padding: 12px 0px;

    .avatar-upload {
      background: #fff;
      padding: 12px 16px 5px 16px;
      border-radius: 8px;
      display: flex;
      gap: 20px;
      align-items: center;

      .label {
        font-size: 14px;
        color: rgba(0, 0, 0, 1);
        width: 70px;
        text-align: right;
        flex-shrink: 0;
      }

      .van-uploader {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .upload-btn {
        width: 60px;
        height: 60px;
        background: #f7f8fa;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px dashed rgba(247, 248, 250, 1);

        .van-icon {
          color: rgba(220, 222, 224, 1);
        }
      }

      .upload-tip {
        font-size: 12px;
        color: #999;
        margin-top: 8px;
        display: none;
      }
    }
    .avatar-description {
      margin-left: 105px;
      font-size: 9px;
      color: rgba(150, 151, 153, 1);
      margin-bottom: 12px;
    }
    .form-item {
      display: flex;
      gap: 20px;
      background: #fff;
      padding: 5px 16px;
      border-radius: 8px;

      .label {
        font-size: 14px;
        color: rgba(0, 0, 0, 1);
        width: 70px;
        text-align: right;
        flex-shrink: 0;
      }

      :deep(.van-field) {
        flex: 0.9;
        padding: 10px 12px;
        background: rgba(255, 255, 255, 1);
        border-radius: 4px;
        border: 1px solid #e5e5e5;
      }

      :deep(.van-field__control) {
        padding: 0;
        background: transparent;
      }
    }
  }

  .form-footer {
    padding: 12px 16px;
    background: #fff;
    border-top: 1px solid #eee;

    .van-button {
      height: 44px;
      font-size: 16px;
    }
  }
}
</style>
