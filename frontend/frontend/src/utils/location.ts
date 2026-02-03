
// 高德地图 API Key
const AMAP_KEY = '4649240179899431490bda97d90d4a7f'

interface LocationResult {
  province: string  // 省份
  city: string      // 城市
  formatted: string // 格式化后的地址
}

/**
 * 获取用户当前位置并格式化为"省市"格式
 * @returns Promise<LocationResult>
 */
export async function getCurrentLocation(): Promise<LocationResult> {
  try {
    console.log('开始获取定位...')

    // 1. 获取浏览器地理位置（经纬度）
    const position = await getBrowserLocation()
    const { latitude, longitude } = position

    console.log('获取到经纬度:', { latitude, longitude })

    // 2. 调用高德逆地理编码 API
    const address = await reverseGeocode(longitude, latitude)

    console.log('地址解析成功:', address)
    return address
  } catch (error: any) {
    console.error('定位失败:', error)
    throw error
  }
}

/**
 * 使用浏览器 Geolocation API 获取经纬度
 */
function getBrowserLocation(): Promise<{ latitude: number; longitude: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('浏览器不支持定位功能'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        })
      },
      (error) => {
        let message = '定位失败'
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = '用户拒绝了定位请求'
            break
          case error.POSITION_UNAVAILABLE:
            message = '位置信息不可用'
            break
          case error.TIMEOUT:
            message = '定位请求超时'
            break
        }
        reject(new Error(message))
      },
      {
        enableHighAccuracy: true, // 高精度定位
        timeout: 10000,            // 10秒超时
        maximumAge: 300000         // 缓存5分钟
      }
    )
  })
}

/**
 * 高德逆地理编码：将经纬度转换为地址
 */
async function reverseGeocode(lng: number, lat: number): Promise<LocationResult> {
  const url = `https://restapi.amap.com/v3/geocode/regeo?key=${AMAP_KEY}&location=${lng},${lat}&extensions=base&output=json`

  console.log('调用高德API:', url)

  try {
    const response = await fetch(url)
    const data = await response.json()

    console.log('高德API返回数据:', data)

    if (data.status !== '1') {
      console.error('高德API返回错误:', data)
      throw new Error(data.info || '逆地理编码失败')
    }

    const addressComponent = data.regeocode.addressComponent
    console.log('地址组件:', addressComponent)

    const province = addressComponent.province.replace('省', '')
    const city = addressComponent.city || addressComponent.district

    // 处理直辖市（北京、上海、天津、重庆）
    const isDirectCity = ['北京', '上海', '天津', '重庆'].includes(province)
    const cityName = isDirectCity ? '' : city.replace('市', '')

    return {
      province: addressComponent.province,
      city: addressComponent.city || addressComponent.district,
      formatted: isDirectCity ? province : `${province}${cityName}`
    }
  } catch (error) {
    console.error('逆地理编码失败:', error)
    throw new Error('地址解析失败，请检查网络连接')
  }
}

/**
 * 手动输入地址时的辅助函数：验证地址格式
 */
export function validateAddress(address: string): boolean {
  // 简单验证：1-15个字符
  return address.length >= 1 && address.length <= 15
}
