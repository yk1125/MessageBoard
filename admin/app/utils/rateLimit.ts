import { Application } from 'egg';

export type RateLimitResult = {
  success: boolean;
  count: number;
};

export default async function rateLimit(
  app: Application,
  key: string,
  limit: number = 3,
  expire: number = 60
): Promise<RateLimitResult> {
  if (!app.redis) {
    app.logger.warn('Redis 未配置，限流功能暂时失效');
    return { success: true, count: 0 };
  }

  try {
    const redis = app.redis;
    let count = await redis.get(key);
    count = count ? Number(count) : 0;

    if (count >= limit) {
      return { success: false, count };
    }

    count += 1;
    await redis.set(key, count, 'EX', expire);
    return { success: true, count };
  } catch (error) {
    app.logger.error('限流函数执行异常：', error);
    return { success: true, count: 0 };
  }
}
