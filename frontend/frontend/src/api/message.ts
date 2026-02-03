import request from '@/utils/request'

export interface Message {
  id: number
  username: string
  content: string
  address: string
  like_count: number
  created_at: string
  updated_at: string
  User: {
    username: string
    AvatarUrl: string
  }
}

export interface MessageListResponse {
  total: number
  messages: Message[]
}

export interface CreateMessageData {
  username: string
  content: string
  address: string
  avatar?: File
}

// 获取留言列表
export function getMessageList(page: number = 1, pageSize: number = 10) {
  return request.get<any, MessageListResponse>('/messages/list', {
    params: { page, pageSize }
  })
}

// 创建留言
export function createMessage(data: CreateMessageData) {
  const formData = new FormData()
  formData.append('username', data.username)
  formData.append('content', data.content)
  formData.append('address', data.address)
  if (data.avatar) {
    formData.append('avatar', data.avatar)
  }

  return request.post('/messages/create', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

// 点赞
export function addLike(messageId: number) {
  return request.put(`/messages/${messageId}/like`)
}

// 取消点赞
export function deleteLike(messageId: number) {
  return request.delete(`/messages/${messageId}/like`)
}
