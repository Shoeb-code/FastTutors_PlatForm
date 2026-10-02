import { createClient } from 'redis';
import { env } from './env.js';

const rawRedisClient = createClient({
  url: env.REDIS_URL || 'redis://localhost:6379',
  socket: {
    reconnectStrategy: (retries) => {
      if (retries > 1) {
        return false;
      }
      return 500;
    },
  },
});

rawRedisClient.on("error", (err) => {
  if (err?.code === 'ECONNREFUSED' || err?.name === 'ConnectionTimeoutError' || err?.name === 'ClientClosedError') {
    return;
  }
  console.warn("⚠️ Redis Error:", err?.message || err);
});

rawRedisClient.on("connect", () => {
  console.log("✅ Redis Connected");
});

try {
  await rawRedisClient.connect();
} catch (err) {
  console.warn("⚠️ Redis not available on", env.REDIS_URL || "redis://localhost:6379", "- using in-memory store for cache & rate limiting.");
}

// In-memory store fallback when Redis is not available
const memoryStore = new Map();

const isExpired = (item) => {
  return item && item.expiresAt && Date.now() > item.expiresAt;
};

const redisClient = {
  get isOpen() {
    return rawRedisClient.isOpen;
  },

  async get(key) {
    if (rawRedisClient.isOpen) {
      try {
        return await rawRedisClient.get(key);
      } catch (err) {
        // Fallback to memory on failure
      }
    }
    const item = memoryStore.get(key);
    if (!item) return null;
    if (isExpired(item)) {
      memoryStore.delete(key);
      return null;
    }
    return item.value;
  },

  async set(key, value, options) {
    if (rawRedisClient.isOpen) {
      try {
        return await rawRedisClient.set(key, value, options);
      } catch (err) {
        // Fallback to memory on failure
      }
    }
    let expiresAt = null;
    if (options?.EX) {
      expiresAt = Date.now() + Number(options.EX) * 1000;
    }
    memoryStore.set(key, { value: String(value), expiresAt });
    return "OK";
  },

  async setEx(key, seconds, value) {
    if (rawRedisClient.isOpen) {
      try {
        return await rawRedisClient.setEx(key, seconds, value);
      } catch (err) {
        // Fallback to memory on failure
      }
    }
    const expiresAt = Date.now() + Number(seconds) * 1000;
    memoryStore.set(key, { value: String(value), expiresAt });
    return "OK";
  },

  async del(...keys) {
    if (rawRedisClient.isOpen) {
      try {
        return await rawRedisClient.del(...keys);
      } catch (err) {
        // Fallback to memory on failure
      }
    }
    let count = 0;
    for (const key of keys.flat()) {
      if (memoryStore.delete(key)) count++;
    }
    return count;
  },

  async incr(key) {
    if (rawRedisClient.isOpen) {
      try {
        return await rawRedisClient.incr(key);
      } catch (err) {
        // Fallback to memory on failure
      }
    }
    const item = memoryStore.get(key);
    let val = 0;
    let expiresAt = null;
    if (item && !isExpired(item)) {
      val = parseInt(item.value, 10) || 0;
      expiresAt = item.expiresAt;
    }
    val += 1;
    memoryStore.set(key, { value: String(val), expiresAt });
    return val;
  },

  async expire(key, seconds) {
    if (rawRedisClient.isOpen) {
      try {
        return await rawRedisClient.expire(key, seconds);
      } catch (err) {
        // Fallback to memory on failure
      }
    }
    const item = memoryStore.get(key);
    if (!item || isExpired(item)) {
      memoryStore.delete(key);
      return 0;
    }
    item.expiresAt = Date.now() + Number(seconds) * 1000;
    memoryStore.set(key, item);
    return 1;
  },

  on(...args) {
    return rawRedisClient.on(...args);
  },

  rawClient: rawRedisClient,
};

export default redisClient;