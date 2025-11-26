export const getAssetsSrc = (url: string) => {
  return new URL(`../assets/${url}`, import.meta.url).pathname;
};

// export const getSrc = (url: string) => {
//   return new URL(`/${url}`, import.meta.url).href;
// };

export const redirectUrl = (url: string) => {
  if (url.startsWith("http")) {
    return url;
  }
  return `${window.location.origin}${url}`;
};

