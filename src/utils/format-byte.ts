export const formatByte = (val: number) => {
  if (isNaN(val)) return "";
  const list = ["bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  let temp = Math.floor(Math.log(val) / Math.log(2));
  if (temp < 1) temp = 0;
  const num = Math.floor(temp / 10);
  val = val / Math.pow(2, 10 * num);
  if (val.toString().length > val.toFixed(2).toString().length)
    val = Number(val.toFixed(2));
  return val + " " + list[num]
}


export const timestampToDate = (timestamp: string|number) => {
  const date = new Date(Number(timestamp) * 1000);
  return date.toLocaleDateString().split("/").join("-");
}

export const timestampToDateTime = (timestamp: string|number) => {
  const date = new Date(Number(timestamp) * 1000);
  //转成2024-03-21 11:24这种
  // 提取年月日时分
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); // 月份补零
  const day = date.getDate().toString().padStart(2, '0');         // 日期补零
  const hours = date.getHours().toString().padStart(2, '0');      // 小时补零
  const minutes = date.getMinutes().toString().padStart(2, '0');  // 分钟补零

// 格式化为字符串
  return `${year}-${month}-${day} ${hours}:${minutes}`;
  // return  date.toISOString()
  //     .replace(/T/, ' ')
  //     .replace(/\..+/, '')
  //     .slice(0, -3); // 输出 "2024-03-21 03:24"（UTC时间）

}

