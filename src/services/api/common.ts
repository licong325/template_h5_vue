import request from '../request'

/**
 * 上传文件
 */
export function uploadFile(file: File) {
  const formData = new FormData()
  formData.append('file', file)

  return request.post<{ url: string }>('/upload', formData, {
    showLoading: true,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  } as unknown as Parameters<typeof request.post>[2])
}

/**
 * 获取字典数据
 */
export function getDictionary(type: string) {
  return request.get<Array<{ label: string; value: string | number }>>('/dict', { type })
}
