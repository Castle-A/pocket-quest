export const KEY = "platform";

/** Runs before the first paint, so that visitors on Android see their own kind of phone straight away. */
export const PLATFORM_SCRIPT = `try{var p=sessionStorage.getItem("${KEY}")}catch(e){}document.documentElement.dataset.platform=p||(/Android/.test(navigator.userAgent)?"android":"ios")`;
