const Redis = require('ioredis'); // Dùng ioredis thay vì redis
const { RateLimiterRedis } = require('rate-limiter-flexible');

// Khởi tạo ioredis (Nó tự động kết nối, không cần .connect())
const redisClient = new Redis(process.env.REDIS_URL || 'redis://127.0.0.1:6379');

const loginLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: 'login_fail_ip',
  points: 5,
  duration: 60,
  blockDuration: 60,
});

const loginRateLimiter = async (req, res, next) => {
  let ipAddr = req.ip;
  if (ipAddr.startsWith('::ffff:')) ipAddr = ipAddr.split(':').pop();

  try {
    const resConsume = await loginLimiter.consume(ipAddr);
    next();
  } catch (rateLimiterRes) {
    if (rateLimiterRes instanceof Error) return next();

    const secs = Math.round(rateLimiterRes.msBeforeNext / 1000) || 1;
    return res.status(429).json({
      status: 'error',
      message: `Thử lại sau ${secs} giây.`
    });
  }
};

module.exports = { loginRateLimiter, loginLimiter };