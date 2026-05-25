// utils/random.js - 确定性伪随机数生成器

/**
 * 对日期字符串做哈希，返回非负整数
 * 同一输入始终返回相同结果
 */
function hashDate(dateStr) {
  var hash = 0
  for (var i = 0; i < dateStr.length; i++) {
    hash = ((hash << 5) - hash) + dateStr.charCodeAt(i)
    hash |= 0 // 转为32位整数
  }
  return Math.abs(hash)
}

/**
 * 通用字符串哈希
 */
function hashString(str) {
  var hash = 0
  for (var i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

/**
 * 以种子生成 0-1 之间的确定性伪随机浮点数
 * 使用线性同余生成器 (LCG)
 */
function seededRandom(seed) {
  seed = (seed * 1664525 + 1013904223) & 0xFFFFFFFF
  return (seed >>> 0) / 0xFFFFFFFF
}

/**
 * 基于种子的随机整数 [min, max]
 */
function seededRandomInt(seed, min, max) {
  var r = seededRandom(seed)
  return Math.floor(r * (max - min + 1)) + min
}

/**
 * 基于种子从数组中抽取 n 个不重复元素
 */
function pickNFromArray(arr, seed, n) {
  if (n >= arr.length) return arr.slice()
  var result = []
  var pool = arr.slice()
  var currentSeed = seed
  for (var i = 0; i < n; i++) {
    currentSeed = (currentSeed * 1664525 + 1013904223) & 0xFFFFFFFF
    var index = (currentSeed >>> 0) % pool.length
    result.push(pool[index])
    pool.splice(index, 1)
  }
  return result
}

/**
 * 按 weight 加权随机选择
 */
function weightedRandomPick(items, seed) {
  var totalWeight = 0
  for (var i = 0; i < items.length; i++) {
    totalWeight += items[i].weight || 1
  }
  var currentSeed = seed || Date.now()
  currentSeed = (currentSeed * 1664525 + 1013904223) & 0xFFFFFFFF
  var random = (currentSeed >>> 0) / 0xFFFFFFFF * totalWeight

  var cumulative = 0
  for (var i = 0; i < items.length; i++) {
    cumulative += items[i].weight || 1
    if (random < cumulative) {
      return items[i]
    }
  }
  return items[items.length - 1]
}

/**
 * 格式化日期为 YYYY-MM-DD
 */
function formatDate(date) {
  var d = date || new Date()
  var year = d.getFullYear()
  var month = (d.getMonth() + 1).toString().padStart(2, '0')
  var day = d.getDate().toString().padStart(2, '0')
  return year + '-' + month + '-' + day
}

module.exports = {
  hashDate: hashDate,
  hashString: hashString,
  seededRandom: seededRandom,
  seededRandomInt: seededRandomInt,
  pickNFromArray: pickNFromArray,
  weightedRandomPick: weightedRandomPick,
  formatDate: formatDate
}