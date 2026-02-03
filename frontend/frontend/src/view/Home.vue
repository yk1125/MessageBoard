<template>
  <div class="message-board">
    <!-- 头部 -->
    <div class="header">
      <h1 class="title">逸锴的留言板</h1>
      <p class="desc">
        这里是逸锴的留言板,认识逸锴的宝贝们都<br />可以在这里留下你们的留言哦
      </p>
      <div class="search-bar" @click="showForm = true">逸锴寄语</div>
    </div>

    <!-- 评论列表 -->
    <div class="message-list">
      <div class="list-header">全部评论({{ total }})</div>

      <div class="list-content">
        <div
          v-for="item in messages"
          :key="item.id"
          class="message-item"
        >
          <img :src="item.User.AvatarUrl" class="avatar" />
          <div class="content">
            <div class="username">{{ item.username }}</div>
            <div class="text">{{ item.content }}</div>
            <div class="meta">
              <span>{{ item.address }}</span>
              <span class="dot">·</span>
              <span>{{ formatTime(item.created_at) }}</span>
            </div>
          </div>
          <div class="like-btn" @click="handleLike(item)">
            <span class="count">{{ item.like_count }}</span>
            <van-icon
              :name="isLiked(item.id) ? 'good-job' : 'good-job-o'"
              :color="isLiked(item.id) ? '#ee0a24' : '#999'"
            />
          </div>
        </div>
      </div>

      <!-- 分页器 -->
      <div class="pagination-wrapper" v-if="total > 0">
        <van-pagination v-model="currentPage" :total-items="total" :show-page-size="7" @change="onPageChange">
            <template #prev-text>
                <van-icon name="arrow-left" />
            </template>
            <template #next-text>
                <van-icon name="arrow" />
            </template>
            </van-pagination>
      </div>
    </div>

    <!-- 底部输入框 -->
    <div class="footer">
      <div class="input-wrapper" @click="showForm = true">
        <van-icon name="edit" />
        <span>我来踩踩哦...</span>
      </div>
    </div>

    <!-- 留言表单弹窗 -->
    <MessageForm v-model="showForm" @success="onPublishSuccess" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { showToast } from 'vant'
import { getMessageList, addLike, deleteLike, type Message } from '@/api/message'
import { formatTime } from '@/utils/time'
import MessageForm from '@/components/MessageForm.vue'

const messages = ref<Message[]>([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = 10
const showForm = ref(false)

// 已点赞的留言ID集合（存储在localStorage）
const likedIds = ref<Set<number>>(new Set())

// 初始化已点赞列表
const initLikedIds = () => {
  const stored = localStorage.getItem('likedMessageIds')
  if (stored) {
    likedIds.value = new Set(JSON.parse(stored))
  }
}

// 保存已点赞列表
const saveLikedIds = () => {
  localStorage.setItem('likedMessageIds', JSON.stringify([...likedIds.value]))
}

// 判断是否已点赞
const isLiked = (messageId: number) => {
  return likedIds.value.has(messageId)
}

// 加载指定页的数据
const loadMessages = async (page: number) => {
  try {
    const res = await getMessageList(page, pageSize)
    console.log('获取留言列表:', res)
    messages.value = res.messages
    total.value = res.total
  } catch (error) {
    console.error('加载失败:', error)
    showToast('加载失败')
  }
}

// 页码变化
const onPageChange = (page: number) => {
  console.log('切换到第', page, '页')
  loadMessages(page)
  // 滚动到顶部
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// 点赞/取消点赞
const handleLike = async (item: Message) => {
  const liked = isLiked(item.id)

  try {
    if (liked) {
      // 取消点赞
      await deleteLike(item.id)
      likedIds.value.delete(item.id)
      item.like_count--
    } else {
      // 点赞
      await addLike(item.id)
      likedIds.value.add(item.id)
      item.like_count++
    }
    saveLikedIds()
  } catch (error) {
    console.error('点赞操作失败:', error)
  }
}

// 发布成功
const onPublishSuccess = () => {
  currentPage.value = 1
  loadMessages(1)
}

// 初始化
initLikedIds()

// 组件挂载后加载第一页数据
onMounted(() => {
  console.log('组件已挂载，加载第一页数据')
  loadMessages(1)
})
</script>

<style scoped lang="scss">
.message-board {
  min-height: 100vh;
  background: #fff;
  padding-bottom: 60px;

  .header {
    background: #fff;
    padding: 13px 16px;
    text-align: center;

    .title {
      color: rgba(51, 51, 51, 1);
      font-size: 20px;
      font-weight: 500;
      margin: 0 0 8px 0;
    }

    .desc {
      font-size: 19.5px;
      color: rgba(51, 51, 51, 1);
      line-height: 1.6;
      margin: 32px 0 16px 0;
      text-align: left;
    }

    .search-bar {
    text-align: left;
      color: #999;
      font-size: 12px;
    }
  }

  .message-list {
    background: #fff;

    .list-header {
      padding: 12px 16px;
      font-size: 16px;
      color: #333;
    }

    .list-content {
      min-height: 200px;
      padding: 0 4px;
    }

    .message-item {
      display: flex;
      padding: 16px;
      border-bottom: 1px solid rgba(153, 153, 153, 1);

      .avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        margin-right: 12px;
        flex-shrink: 0;
      }

      .content {
        flex: 1;
        min-width: 0;

        .username {
          font-size: 14px;
          color: #333;
          font-weight: 500;
          margin-bottom: 6px;
        }

        .text {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
          margin-bottom: 8px;
          word-break: break-all;
        }

        .meta {
          font-size: 12px;
          color: #999;

          .dot {
            margin: 0 4px;
          }
        }
      }

      .like-btn {
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-left: 12px;
        gap: 5px;
        cursor: pointer;

        .count {
          font-size: 12px;
          color: #999;
          line-height: 20px;
        }

        .van-icon {
          font-size: 20px;
        }
      }
    }

    .pagination-wrapper {
      padding: 20px 0;
      display: flex;
      justify-content: center;

      :deep(.van-pagination) {
        .van-pagination__item {
          min-width: 32px;
          height: 32px;
          font-size: 14px;
        }

        .van-pagination__page-desc {
          display: none; // 隐藏页码描述（如 1/20）
        }
      }
    }
  }

  .footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: #fff;
    padding: 8px 16px;
    border-top: 1px solid #eee;
    z-index: 100;

    .input-wrapper {
      background: #f7f8fa;
      height: 40px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      padding: 0 16px;
      color: rgba(51, 51, 51, 1);
      font-size: 14px;
      cursor: pointer;

      .van-icon {
        margin-right: 8px;
        font-size: 18px;
      }
    }
  }
}
</style>
