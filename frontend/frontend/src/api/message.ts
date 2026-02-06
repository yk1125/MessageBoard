import request from '@/utils/request'

export interface Message {
  id: number
  nickname: string
  content: string
  location: string
  like_count: number
  avatar: string
  created_at: string
  updated_at: string
}

export interface MessageListResponse {
  totalCount: number
  list: any[]
}

export interface CreateMessageData {
  nickname: string
  content: string
  location: string
  avatar?: string
}

export interface avatarFile {
  avatar: File
}

// 获取留言列表
export function getMessageList(page: number = 1, pageSize: number = 10) {
  return request.get<any, MessageListResponse>('/message/list', {
    params: { currentPage: page, pageSize }
  })
}

//头像上传
export function uploadAvatar(file: File) {
  const formData = new FormData()
  formData.append('avatar', file)
  return request.post('/upload/avatar', formData, {
    headers: {  'Content-Type': 'multipart/form-data' }
  })
}

// 创建留言
export function createMessage(data: CreateMessageData) {
  return request.post('/message/publish',data)
}

// 点赞
export function addLike(messageId: number) {
  return request.put(`/messages/${messageId}/like`)
}

// 取消点赞
export function deleteLike(messageId: number) {
  return request.delete(`/messages/${messageId}/like`)
}
